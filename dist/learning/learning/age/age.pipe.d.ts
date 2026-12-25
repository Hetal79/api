import { ArgumentMetadata, PipeTransform } from '@nestjs/common';
export declare class AgePipe implements PipeTransform {
    transform(value: string, metadata: ArgumentMetadata): number;
}
