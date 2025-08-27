import User from "../models/Users.js";

// Getting All Users
const getAllUsers = async (req, res) => {
  try {
    const users = await User.findAll(); // Get All Users
    res.status(200).json({
        status: 'success',
        message: 'Users fetched successfully',
        users: users
    });
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Get a User by ID
const getUser = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);   //Get A User by ID
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.status(200).json({
      status: 'success',
      message: 'User fetched successfully',
      user: user
    });
  } catch (error) {
    console.error('Error fetching user:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Create a New User
const createNewUser = async (req, res) => {
  try {
    const { name, email, password } = req.body; // Destructure the request body
    const newUser = await User.create({     //Create A New User
        name, email, password 
    });
    res.status(201).json({
        status: 'success',
        message: 'User created successfully',
        user: newUser
    });
  } catch (error) {
    console.error('Error creating user:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Update a User
const updateNewUserById = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const user = await User.findByPk(req.params.id);    // Get A User by ID
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    await user.update({ name, email, password });
    res.status(200).json({
      status: 'success',
      message: 'User updated successfully',
      user: user
    });
  } catch (error) {
    console.error('Error updating user:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Delete a User
const deleteNewUserById = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    await user.destroy();
    res.status(202).json({
      status: 'success',
      message: 'User deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting user:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};


export { getAllUsers, getUser, createNewUser, updateNewUserById, deleteNewUserById };

