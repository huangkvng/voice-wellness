import { useEffect, useRef } from 'react';
import { io } from 'socket.io-client';

const useSocket = (onUpdate, onAlert) => {
    const socketRef = useRef();

    useEffect(() => {
        // Connect to the proxy or window location
        socketRef.current = io();

        socketRef.current.on('dashboard_update', (data) => {
            console.log('Real-time data update received:', data);
            if (onUpdate) onUpdate(data);
        });

        socketRef.current.on('new_alert', (data) => {
            console.log('Real-time alert received:', data);
            if (onAlert) onAlert(data);
        });

        return () => {
            if (socketRef.current) {
                socketRef.current.disconnect();
            }
        };
    }, [onUpdate, onAlert]);

    return socketRef.current;
};

export default useSocket;
