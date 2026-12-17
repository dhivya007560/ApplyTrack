
import mongoose from 'mongoose';

const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;

  // Validate MongoDB connection string
  if (
    !mongoUri ||
    mongoUri.includes('<db_username>') ||
    mongoUri.includes('<db_password>') ||
    mongoUri.includes('<username>') ||
    mongoUri.includes('<password>')
  ) {
    console.error(
      'Database configuration error: Please check MONGO_URI in server/.env'
    );
    process.exit(1);
  }

  try {
    console.log('Connecting to MongoDB Atlas...');

    const conn = await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 15000,
      connectTimeoutMS: 15000,
      socketTimeoutMS: 45000,
    });

    console.log('\nMongoDB Atlas connected successfully!');
    console.log(`Connected Host: ${conn.connection.host}`);
    console.log(`Database Name: ${conn.connection.name}`);

    mongoose.connection.on('error', (error) => {
      console.error('MongoDB runtime error:', error.message);
    });

    mongoose.connection.on('disconnected', () => {
      console.log('MongoDB disconnected.');
    });

  } catch (error) {
    console.error('\n================================');
    console.error('MONGODB CONNECTION FAILED');
    console.error('================================');

    console.error('Error Name:', error.name);
    console.error('Error Message:', error.message);

    // Display individual server errors
    if (error.reason?.servers) {
      for (const [address, server] of error.reason.servers) {
        console.error('\n--------------------------------');
        console.error('Server:', address);
        console.error('Server Type:', server.type);
        console.error(
          'Server Error:',
          server.error?.message || server.error || 'No detailed error'
        );
      }
    }

    // Display underlying cause
    if (error.cause) {
      console.error('\nUnderlying Cause:', error.cause);
    }

    console.error('\n================================');

    process.exit(1);
  }
};

export default connectDB;
