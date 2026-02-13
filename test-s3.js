// Test S3 connection
const { S3 } = require('aws-sdk');

const endpoint = 'https://is3.cloudhost.id';
const bucketName = 'calcyon';

const s3 = new S3({
  accessKeyId: 'CQBKUXNL52LK9IUQIUYK',
  secretAccessKey: 'SBnC5MFC4CcWvfKvPzHBUmuXFYC5TXL7dNtBO445',
  endpoint,
  s3ForcePathStyle: true,
  signatureVersion: 'v4',
});

async function testS3() {
  try {
    console.log('Testing S3 connection...');
    console.log('Endpoint:', endpoint);
    console.log('Bucket:', bucketName);

    // Test 1: List buckets
    console.log('\n1. Testing listBuckets...');
    const buckets = await s3.listBuckets().promise();
    console.log('✓ Buckets:', buckets.Buckets?.map(b => b.Name));

    // Test 2: List objects in bucket
    console.log('\n2. Testing listObjects...');
    const objects = await s3.listObjectsV2({
      Bucket: bucketName,
      MaxKeys: 5
    }).promise();
    console.log('✓ Objects in bucket:', objects.Contents?.length || 0);

    // Test 3: Upload a test file
    console.log('\n3. Testing upload...');
    const testData = Buffer.from('test-image-data', 'utf-8');
    const testKey = `uploads/test-${Date.now()}.txt`;

    const uploadResult = await s3.upload({
      Bucket: bucketName,
      Key: testKey,
      Body: testData,
      ContentType: 'text/plain',
      ACL: 'public-read',
    }).promise();

    console.log('✓ Upload successful!');
    console.log('  Location:', uploadResult.Location);
    console.log('  Key:', uploadResult.Key);
    console.log('  Bucket:', uploadResult.Bucket);

    // Test 4: Delete test file
    console.log('\n4. Cleaning up...');
    await s3.deleteObject({
      Bucket: bucketName,
      Key: testKey,
    }).promise();
    console.log('✓ Cleanup successful!');

    console.log('\n✅ All tests passed! S3 is working correctly.');

  } catch (error) {
    console.error('\n❌ S3 Error:', {
      message: error.message,
      code: error.code,
      statusCode: error.statusCode,
      region: error.region,
      hostname: error.hostname,
      retryable: error.retryable,
      stack: error.stack
    });
  }
}

testS3();
