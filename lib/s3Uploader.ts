// lib/s3Uploader.ts
import { S3 } from 'aws-sdk';
import { v4 as uuidv4 } from 'uuid';

const endpoint = 'https://is3.cloudhost.id';
const bucketName = 'calcyon';

const s3 = new S3({
  accessKeyId: 'CQBKUXNL52LK9IUQIUYK',
  secretAccessKey: 'SBnC5MFC4CcWvfKvPzHBUmuXFYC5TXL7dNtBO445',
  endpoint,
  s3ForcePathStyle: true,
  signatureVersion: 'v4',
});

export async function uploadToS3(imageBase64: string, contentType: string): Promise<string> {
  const buffer = Buffer.from(imageBase64, 'base64');
  const extension = contentType.split('/')[1];
  const key = `uploads/${uuidv4()}.${extension}`;

  const params = {
    Bucket: bucketName,
    Key: key,
    Body: buffer,
    ContentType: contentType,
    ACL: 'public-read',
  };

  await s3.upload(params).promise();

  return `${endpoint}/${bucketName}/${key}`;
}
