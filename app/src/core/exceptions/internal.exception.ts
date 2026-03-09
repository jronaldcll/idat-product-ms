import { HttpException, HttpStatus } from '@nestjs/common';

export class InternalErrorException extends HttpException {
  constructor(message: string = 'Error interno del servidor.', code?: string) {
    super(
      {
        message: 'Error interno.',
        exception: {
          code: code || 'INTERNAL_SERVER_ERROR',
          message
        }
      },
      HttpStatus.INTERNAL_SERVER_ERROR
    );
  }
}
