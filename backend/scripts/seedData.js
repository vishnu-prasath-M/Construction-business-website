import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import Service from '../models/Service.js';
import Project from '../models/Project.js';
import Team from '../models/Team.js';

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/construction');
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Service.deleteMany({});
    await Project.deleteMany({});
    await Team.deleteMany({});

    // Create admin user
    const hashedPassword = await bcrypt.hash('admin123', 10);
    const admin = await User.create({
      username: 'admin',
      password: hashedPassword
    });
    console.log('✅ Admin user created (username: admin, password: admin123)');

    // Create services
    const services = await Service.insertMany([
      {
        title: 'General Construction',
        description: 'Complete construction services for residential and commercial projects',
        icon: 'hammer'
      },
      {
        title: 'Consultation',
        description: 'Expert consultation for your construction needs',
        icon: 'users'
      },
      {
        title: 'Project Planning & Management',
        description: 'Comprehensive project planning and management services',
        icon: 'clipboard-list'
      },
      {
        title: 'Architectural Design',
        description: 'Professional architectural design and drafting services',
        icon: 'drafting-compass'
      },
      {
        title: 'Electrical Engineering',
        description: 'Expert electrical engineering and installation services',
        icon: 'zap'
      }
    ]);
    console.log('✅ Services created');

    // Create projects
    const projects = await Project.insertMany([
      {
        title: 'Modern Office Complex',
        description: 'A state-of-the-art office building with sustainable design',
        images: [
          'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200',
          'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200'
        ],
        category: 'Commercial'
      },
      {
        title: 'Luxury Residential Villa',
        description: 'Elegant villa with modern amenities and premium finishes',
        images: [
          'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1200',
          'https://images.unsplash.com/photo-1600585154154-1e206fc80d83?w=1200'
        ],
        category: 'Residential'
      },
      {
        title: 'Shopping Mall Renovation',
        description: 'Complete renovation of a major shopping center',
        images: [
          'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200',
          'https://images.unsplash.com/photo-1456086272160-b28b0645b729?w=1200'
        ],
        category: 'Commercial'
      },
      {
        title: 'Eco-Friendly Housing Project',
        description: 'Sustainable housing development with green technology',
        images: [
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200',
          'https://images.unsplash.com/photo-1565182999561-18d7f0b62a5a?w=1200'
        ],
        category: 'Residential'
      },
      {
        title: 'Industrial Warehouse',
        description: 'Large-scale warehouse facility with modern logistics',
        images: [
          'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200',
          'https://images.unsplash.com/photo-1541976844346-f18aeac57bbe?w=1200'
        ],
        category: 'Industrial'
      },
      {
        title: 'Hospital Extension',
        description: 'Medical facility expansion with advanced infrastructure',
        images: [
          'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1200',
          'https://images.unsplash.com/photo-1576765608610-c5f3e9f79d5f?w=1200'
        ],
        category: 'Healthcare'
      }
    ]);
    console.log('✅ Projects created');

    // Create team members
    const team = await Team.insertMany([
      {
        name: 'John Smith',
        role: 'CEO & Founder',
        bio: 'With over 20 years of experience in construction, John leads our team with vision and expertise.',
        imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400'
      },
      {
        name: 'Sarah Johnson',
        role: 'Chief Architect',
        bio: 'Sarah brings innovative design solutions and sustainable architecture expertise to every project.',
        imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400'
      },
      {
        name: 'Michael Chen',
        role: 'Project Manager',
        bio: 'Michael ensures projects are delivered on time and within budget with exceptional quality.',
        imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400'
      },
      {
        name: 'Emily Davis',
        role: 'Lead Engineer',
        bio: 'Emily specializes in structural engineering and ensures all projects meet the highest safety standards.',
        imageUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400'
      }
    ]);
    console.log('✅ Team members created');

    console.log('\n🎉 Seed data created successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding data:', error);
    process.exit(1);
  }
};

seedData();


