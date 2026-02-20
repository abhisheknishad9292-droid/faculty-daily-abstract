const express = require('express');
const DailyAbstract = require('../models/DailyAbstract');
const { isAuthenticated } = require('../middleware/auth');
const router = express.Router();

// Daily abstract form
router.get('/new', isAuthenticated, (req, res) => {
  res.render('daily-abstract', { user: req.session.user });
});

// Create daily abstract
router.post('/new', isAuthenticated, async (req, res) => {
  try {
    const {
      date, day, semester, section, roomNo, totalStudents,
      period1, period2, period3, period4, period5, period6, period7,
      faculty1, faculty2, faculty3, faculty4, faculty5, faculty6, faculty7,
      conducted1, conducted2, conducted3, conducted4, conducted5, conducted6, conducted7,
      conductedFaculty1, conductedFaculty2, conductedFaculty3, conductedFaculty4, 
      conductedFaculty5, conductedFaculty6, conductedFaculty7,
      students1, students2, students3, students4, students5, students6, students7,
      deviation1, deviation2
    } = req.body;
    
    const schedule = [period1, period2, period3, period4, period5, period6, period7];
    const scheduleFaculty = [faculty1, faculty2, faculty3, faculty4, faculty5, faculty6, faculty7];
    const conducted = [conducted1, conducted2, conducted3, conducted4, conducted5, conducted6, conducted7];
    const conductedFaculty = [
      conductedFaculty1, conductedFaculty2, conductedFaculty3, conductedFaculty4,
      conductedFaculty5, conductedFaculty6, conductedFaculty7
    ];
    const studentCount = [
      students1, students2, students3, students4, students5, students6, students7
    ].map(num => parseInt(num));
    
    const deviations = [];
    if (deviation1) deviations.push({ reason: deviation1 });
    if (deviation2) deviations.push({ reason: deviation2 });
    
    const dailyAbstract = new DailyAbstract({
      date,
      day,
      semester,
      section,
      roomNo,
      totalStudents: parseInt(totalStudents),
      schedule,
      scheduleFaculty,
      conducted,
      conductedFaculty,
      studentCount,
      deviations,
      createdBy: req.session.user.id
    });
    
    await dailyAbstract.save();
    
    res.redirect('/abstract/view');
  } catch (error) {
    console.error(error);
    res.render('daily-abstract', { 
      user: req.session.user, 
      error: 'Error saving daily abstract. Please try again.' 
    });
  }
});

// View all abstracts
router.get('/view', isAuthenticated, async (req, res) => {
  try {
    const abstracts = await DailyAbstract.find({ createdBy: req.session.user.id })
      .sort({ date: -1 });
    
    res.render('view-abstracts', { 
      user: req.session.user, 
      abstracts 
    });
  } catch (error) {
    console.error(error);
    res.render('view-abstracts', { 
      user: req.session.user, 
      abstracts: [],
      error: 'Error retrieving abstracts.' 
    });
  }
});

module.exports = router;