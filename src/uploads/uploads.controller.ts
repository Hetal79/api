import { BadRequestException, Body, Controller, MaxFileSizeValidator, ParseFilePipe, Post, UploadedFile, UploadedFiles, UseInterceptors, } from '@nestjs/common';
import { FileInterceptor, FilesInterceptor } from '@nestjs/platform-express';
import { randomUUID } from 'crypto';
import { extname } from 'path';
import { diskStorage } from 'multer'

@Controller('uploads')
export class UploadsController {
    @UseInterceptors(
        FileInterceptor('file', {
            storage: diskStorage({
                destination: "./uploads",
                filename: (req: any, file: any, callback: any) => {
                    const uniqueName = `${randomUUID()}${extname(file.originalname).toLocaleLowerCase()}`
                    return callback(null, uniqueName);
                }
            }),
            limits: {
                fileSize: 2 * 1014 * 1024,
                files: 5
            },
            fileFilter: (req, file, callback) => {
                const allowedTypes = ['images/jpeg', 'image/png', 'images/jpg']
                console.log("file.mimetype)", file.mimetype)
                if (!allowedTypes.includes(file.mimetype)) {
                    return callback(new BadRequestException('only jpeg and png images are allowed'), false)
                }
                return callback(null, true)

            }

        })
    )

    @Post('/singleFile')
    // @UseInterceptors(FileInterceptor('file'))
    async uploadSingleFile(
        @UploadedFile(new ParseFilePipe({
            fileIsRequired: true,
            validators: [new MaxFileSizeValidator({ maxSize: 2 * 1024 * 1024 })],
        })) file: Express.Multer.File,
    ) {
        return {
            message: 'File uploaded successfuly',
            file: {
                fileName: file.fieldname,
                type: file.mimetype,
                originalName: file.originalname,
                size: file.size,
                mimeType: file.mimetype,
                path: file.path
            }


        }
    }


    @Post('/multiple')
        @UseInterceptors(
        FilesInterceptor('files', 5,{
            storage: diskStorage({
                destination: "./uploads",
                filename: (req: any, file: any, callback: any) => {
                    const uniqueName = `${randomUUID()}${extname(file.originalname).toLocaleLowerCase()}`
                    return callback(null, uniqueName);
                }
            }),
            limits: {
                fileSize: 2 * 1014 * 1024,
                files: 5
            },
            fileFilter: (req, file, callback) => {
                const allowedTypes = ['images/jpeg', 'image/png', 'images/jpg']
                console.log("file.mimetype)", file.mimetype)
                if (!allowedTypes.includes(file.mimetype)) {
                    return callback(new BadRequestException('only jpeg and png images are allowed'), false)
                }
                return callback(null, true)

            }

        })
    )
    async uploadMultipleFiles(@UploadedFiles() files: Express.Multer.File[]) {
        console.log("files",files)
        if (!files || files.length === 0) {
            throw new BadRequestException('Please upload atleast one file')
        }
        return {
            message: 'Files uploaded successfully',
            totalFiles: files.length,
            files: files.map((file) => ({
                fileName: file.fieldname,
                type: file.mimetype,
                originalName: file.originalname,
                size: file.size,
                mimeType: file.mimetype,
                path: file.path
            })
            )
        }
    }
}
