import {
    SubscribeMessage,
    WebSocketGateway,
    WebSocketServer,
    MessageBody,
    ConnectedSocket,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';

@WebSocketGateway({
    cors: {
        origin: '*',
    },
    namespace: '/chat',
})
export class SocketGateway {
    @WebSocketServer()
    server: Server;

    @SubscribeMessage('send:message')
    handleMessage(
        @MessageBody() payload: { user: string; message: string },
        @ConnectedSocket() client: Socket,
    ) {
        this.server.emit('receive:message', payload);
    }
}
