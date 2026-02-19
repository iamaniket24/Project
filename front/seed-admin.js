// Script to seed the admin user into the database
// Run this script once to create the admin user

const adminUser = {
  firstName: 'admin',
  lastName: 'admin',
  email: 'admin@gmail.com',
  password: '00000000',
  confirmPassword: '00000000',
  role: 'admin'
};

async function seedAdmin() {
  try {
    const response = await fetch('http://localhost:8080/api/auth/signup', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(adminUser)
    });

    if (response.ok) {
      const result = await response.json();
      console.log('✅ Admin user created successfully:', result);
      console.log('Admin login credentials:');
      console.log('Email: admin@gmail.com');
      console.log('Password: 00000000');
    } else {
      const error = await response.text();
      console.error('❌ Failed to create admin user:', error);
    }
  } catch (error) {
    console.error('❌ Error seeding admin user:', error);
  }
}

// Run the seeding function
seedAdmin();
