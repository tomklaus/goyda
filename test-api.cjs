const testAPI = async () => {
  try {
    // Test getting all users
    console.log('Testing GET /api/users');
    const getUsersResponse = await fetch('http://localhost:3001/api/users');
    const users = await getUsersResponse.json();
    console.log('Users:', users);

    // Test saving a user
    console.log('\nTesting POST /api/users');
    const newUser = {
      id: 1,
      name: 'John Doe',
      age: 30,
      distance: 5.5,
      avatarUrl: 'https://example.com/avatar.jpg',
      isOnline: true,
      photos: ['photo1.jpg', 'photo2.jpg'],
      bio: 'This is a bio',
      about: 'About me',
      lookingFor: 'Looking for friends',
      height: 180,
      weight: 75,
      role: 'Актив',
      bodyType: 'Спортивний',
      relationshipStatus: 'Холостий',
      interests: ['sports', 'music'],
      goals: ['friendship'],
      hivStatus: 'Негативний',
      alcohol: 'Соціально',
      smoking: 'Не курю',
      languages: ['Українська', 'Англійська'],
      socials: { instagram: 'johndoe' }
    };

    const saveUserResponse = await fetch('http://localhost:3001/api/users', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newUser),
    });

    const savedUser = await saveUserResponse.json();
    console.log('Saved user:', savedUser);

    // Test getting the user by ID
    console.log('\nTesting GET /api/users/1');
    const getUserResponse = await fetch('http://localhost:3001/api/users/1');
    const user = await getUserResponse.json();
    console.log('Retrieved user:', user);

    console.log('\nAll tests completed successfully!');
  } catch (error) {
    console.error('Error testing API:', error);
  }
};

testAPI();