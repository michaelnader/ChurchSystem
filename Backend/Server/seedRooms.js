// Script to seed predefined rooms into the database
// Run this once to populate your rooms: node seedRooms.js

const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Room = require('./models/Room');

// Load environment variables
dotenv.config();

// Helper to format description consistently
const formatDesc = (details) => details.join(', ');

// Predefined rooms data with merged descriptions and dynamic image paths
const rooms = [
  { 
    name: '302', 
    description: 'Max 20, 1 AC', 
    images: ['/images/302.jpeg'] 
  },
  { 
    name: '309-310-311', 
    description: 'Max 60, 2 AC, Smart TV', 
    images: ['/images/309-310-311.jpeg','/images/309-310-311(2).jpeg'] 
  },
  { 
    name: '312', 
    description: 'Max 30, 2 AC, 1 Board', 
    images: ['/images/312.jpeg','/images/312(2).jpeg'] 
  },
  { 
    name: '403-404', 
    description: 'Max 30, 1 AC, TV', 
    images: ['/images/403-404.jpeg','/images/403-404(2).jpeg'] 
  },
  { 
    name: '405', 
    description: 'Max 20, 1 Board, 1 TV, 1 AC', 
    images: ['/images/405.jpeg'] 
  },
  { 
    name: '406', 
    description: 'Max 30, 1 TV, 1 AC', 
    images: ['/images/406.jpeg'] 
  },
  { 
    name: '407', 
    description: 'Max 10 , 1 AC', 
    images: ['/images/407.jpeg'] 
  },
  { 
    name: '409-410-411', 
    description: 'Max 45, 2 AC, مسرح العرائس', 
    images: ['/images/410-411.jpeg','/images/410-411(2).jpeg'] 
  },
  { 
    name: '412', 
    description: 'Max 30, 2 AC, TV', 
    images: ['/images/412.jpeg','/images/412(2).jpeg'] 
  },
  { 
    name: '502-503-504', 
    description: 'Max 45, 3 AC, 1 TV', 
    images: ['/images/502-503-504.jpeg','/images/502-503-504(2).jpeg'] 
  },
  { 
    name: '505', 
    description: 'Max 15, 1 AC, 1 Board, 1 TV', 
    images: ['/images/505.jpeg'] 
  },
  { 
    name: '506', 
    description: 'Max 30, 1 AC, 1 TV', 
    images: ['/images/506.jpeg'] 
  },
  { 
    name: '507', 
    description: 'Max 30, 1 Board, 1 TV, 2 AC', 
    images: ['/images/507.jpeg'] 
  },
  { 
    name: '510-511', 
    description: '2 AC, 1 TV, 2 Boards', 
    images: ['/images/510-511.jpeg'] 
  },
  { 
    name: '512', 
    description: 'غرفة خدمة فكرة, 1 , Board, 2 AC', 
    images: ['/images/512.jpeg'] 
  },
  { 
    name: '602', 
    description: 'Max 20, 1 AC, 1 Board', 
    images: ['/images/602.jpeg'] 
  },
  { 
    name: '603-604', 
    description: 'Max 30, 1 TV, 1 AC, 1 Board', 
    images: ['/images/603-604.jpeg','/images/603-604(2).jpeg'] 
  },
  { 
    name: '605', 
    description: 'Max 20, 1 Board, 1 AC', 
    images: ['/images/605.jpeg'] 
  },
  { 
    name: '607-608', 
    description: 'Max 35, 1 Board, 1 TV, 1 AC', 
    images: ['/images/607-608.jpeg'] 
  },
  { 
    name: '609-610', 
    description: 'Max 25, 2 AC, 1 Board, 1 TV', 
    images: ['/images/609-610.jpeg'] 
  },
  { 
    name: '611', 
    description: 'Max 25, 1 Board, 1 TV', 
    images: ['/images/611.jpeg'] 
  },
  { 
    name: '612', 
    description: 'Max 25, 1 TV, 2 AC', 
    images: ['/images/612.jpeg'] 
  },
  // Named rooms (Descriptions not provided in text snippet, left empty)
  { name: 'Ping Pong', description: '', images: [''] },
  { name: 'قاعة البابا كيرلس ', description: '', images: ['/images/pope-kirollos.jpeg','/images/pope-kirollos(2).jpeg'] },
  { name: 'قاعة ام النور', description: '', images: ['/images/omelnoor.jpg','/images/omelnoor2.jpg','/images/omelnoor3.jpg'] },
  { name: 'الارض', description: '', images: [''] },
  { name: 'قاعة البتول', description: '', images: ['/images/batool.jpg','/images/batool2.jpg'] },
  { name: 'قاعة يوسف النجار', description: '', images: [''] }
];

// Function to seed rooms
const seedRooms = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB Connected');

    // Delete existing rooms
    await Room.deleteMany();
    console.log('🗑️  Existing rooms deleted');

    // Insert predefined rooms
    await Room.insertMany(rooms);
    console.log('✅ Predefined rooms inserted successfully');

    // Close connection
    mongoose.connection.close();
    console.log('👋 Database connection closed');
  } catch (error) {
    console.error('❌ Error seeding rooms:', error.message);
    process.exit(1);
  }
};

// Run the seed function
seedRooms();