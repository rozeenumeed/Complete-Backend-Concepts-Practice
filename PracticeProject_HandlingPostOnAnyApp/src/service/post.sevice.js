
import ImageKit, { toFile } from '@imagekit/nodejs/index.js';
import dotenv from 'dotenv';

dotenv.config();

const client = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
});

export async function uploadFile(buffer) {

    const response = await client.files.upload({
        file: await toFile(buffer, 'image.jpg'),
        fileName: 'image.jpg',
    });

    return response;
}
