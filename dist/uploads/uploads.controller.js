var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { BadRequestException, Controller, MaxFileSizeValidator, ParseFilePipe, Post, UploadedFile, UploadedFiles, UseInterceptors, } from '@nestjs/common';
import { FileInterceptor, FilesInterceptor } from '@nestjs/platform-express';
import { randomUUID } from 'crypto';
import { extname } from 'path';
import { diskStorage } from 'multer';
let UploadsController = class UploadsController {
    async uploadSingleFile(file) {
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
        };
    }
    async uploadMultipleFiles(files) {
        console.log("files", files);
        if (!files || files.length === 0) {
            throw new BadRequestException('Please upload atleast one file');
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
            }))
        };
    }
};
__decorate([
    UseInterceptors(FileInterceptor('file', {
        storage: diskStorage({
            destination: "./uploads",
            filename: (req, file, callback) => {
                const uniqueName = `${randomUUID()}${extname(file.originalname).toLocaleLowerCase()}`;
                return callback(null, uniqueName);
            }
        }),
        limits: {
            fileSize: 2 * 1014 * 1024,
            files: 5
        },
        fileFilter: (req, file, callback) => {
            const allowedTypes = ['images/jpeg', 'image/png', 'images/jpg'];
            console.log("file.mimetype)", file.mimetype);
            if (!allowedTypes.includes(file.mimetype)) {
                return callback(new BadRequestException('only jpeg and png images are allowed'), false);
            }
            return callback(null, true);
        }
    })),
    Post('/singleFile'),
    __param(0, UploadedFile(new ParseFilePipe({
        fileIsRequired: true,
        validators: [new MaxFileSizeValidator({ maxSize: 2 * 1024 * 1024 })],
    }))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], UploadsController.prototype, "uploadSingleFile", null);
__decorate([
    Post('/multiple'),
    UseInterceptors(FilesInterceptor('files', 5, {
        storage: diskStorage({
            destination: "./uploads",
            filename: (req, file, callback) => {
                const uniqueName = `${randomUUID()}${extname(file.originalname).toLocaleLowerCase()}`;
                return callback(null, uniqueName);
            }
        }),
        limits: {
            fileSize: 2 * 1014 * 1024,
            files: 5
        },
        fileFilter: (req, file, callback) => {
            const allowedTypes = ['images/jpeg', 'image/png', 'images/jpg'];
            console.log("file.mimetype)", file.mimetype);
            if (!allowedTypes.includes(file.mimetype)) {
                return callback(new BadRequestException('only jpeg and png images are allowed'), false);
            }
            return callback(null, true);
        }
    })),
    __param(0, UploadedFiles()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Array]),
    __metadata("design:returntype", Promise)
], UploadsController.prototype, "uploadMultipleFiles", null);
UploadsController = __decorate([
    Controller('uploads')
], UploadsController);
export { UploadsController };
//# sourceMappingURL=uploads.controller.js.map