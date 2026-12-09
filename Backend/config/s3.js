const { S3Client } = require("@aws-sdk/client-s3");

const credentials = process.env.AWS_ACCESS_KEY_ID && process.env.AWS_SECRET_KEY
    ? {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID,
        secretAccessKey: process.env.AWS_SECRET_KEY
    }
    : undefined;

const s3 = new S3Client({
    region: process.env.AWS_REGION,
    ...(credentials ? { credentials } : {})
});

module.exports = s3;