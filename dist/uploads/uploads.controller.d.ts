export declare class UploadsController {
    uploadSingleFile(file: Express.Multer.File): Promise<{
        message: string;
        file: {
            fileName: string;
            type: string;
            originalName: string;
            size: number;
            mimeType: string;
            path: string;
        };
    }>;
    uploadMultipleFiles(files: Express.Multer.File[]): Promise<{
        message: string;
        totalFiles: number;
        files: {
            fileName: string;
            type: string;
            originalName: string;
            size: number;
            mimeType: string;
            path: string;
        }[];
    }>;
}
