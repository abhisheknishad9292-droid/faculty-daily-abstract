const express = require('express');
const User = require('../models/User');
const router = express.Router();

// Login page
router.get('/login', (req, res) => {
  if (req.session.user) {
    return res.redirect('/dashboard');
  }
  res.render('login', { error: null });
});

// Login handler
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  
  try {
    const user = await User.findOne({ email });
    
    if (user && (await user.matchPassword(password))) {
      req.session.user = {
        id: user._id,
        name: user.name,
        email: user.email,
        facultyId: user.facultyId,
        department: user.department,
        role: user.role
      };
      
      return res.redirect('/dashboard');
    } else {
      res.render('login', { error: 'Invalid email or password' });
    }
  } catch (error) {
    console.error(error);
    res.render('login', { error: 'Server error. Please try again.' });
  }
});

// Signup page
router.get('/signup', (req, res) => {
  if (req.session.user) {
    return res.redirect('/dashboard');
  }
  res.render('signup', { error: null });
});

// Signup handler
router.post('/signup', async (req, res) => {
  const { name, email, password, facultyId, confirmPassword } = req.body;
  
  if (password !== confirmPassword) {
    return res.render('signup', { error: 'Passwords do not match' });
  }
  
  try {
    const userExists = await User.findOne({ 
      $or: [{ email }, { facultyId }] 
    });
    
    if (userExists) {
      return res.render('signup', { error: 'User with this email or faculty ID already exists' });
    }
    
    const user = await User.create({
      name,
      email,
      password,
      facultyId
    });
    
    req.session.user = {
      id: user._id,
      name: user.name,
      email: user.email,
      facultyId: user.facultyId,
      department: user.department,
      role: user.role
    };
    
    res.redirect('/dashboard');
  } catch (error) {
    console.error(error);
    res.render('signup', { error: 'Server error. Please try again.' });
  }
});

// Logout
router.get('/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      console.error(err);
    }
    res.redirect('/login');
  });
});

module.exports = router;