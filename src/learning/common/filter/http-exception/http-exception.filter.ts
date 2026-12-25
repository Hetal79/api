import { ArgumentsHost, Catch, ExceptionFilter, HttpException } from '@nestjs/common';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse()
    const request = ctx.getRequest()

    const status = exception?.getStatus();
    const exceptions:any = exception?.getResponse()
    // const message = typeof exceptions === 'string' ? exceptions :exceptions?.message
    const message = typeof exceptions === 'string' ? exceptions: exceptions instanceof HttpException
          ? exceptions.message
          : exceptions?.message;

    response.status(status).json({
      success: false,
      status: status,
      message: message,
      timeStamp: new Date().toISOString(),
      path: request.url
    })
  }
}
