// Form validation and dynamic functionality
document.addEventListener('DOMContentLoaded', function() {
  // Auto-fill day based on date
  const dateInput = document.getElementById('date');
  const dayInput = document.getElementById('day');
  
  if (dateInput && dayInput) {
    dateInput.addEventListener('change', function() {
      const date = new Date(this.value);
      const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      dayInput.value = days[date.getDay()];
    });
  }
  
  // Auto-fill faculty initials
  const facultyInitials = {
    'Mr. Ritesh Sharma': 'RIS',
    'Mr. Anurag Tripathi': 'ANT',
    'Dr. Saurabh Singh': 'SSI',
    'Dr. Abhinandan Tripathi': 'AT',
    'Mr. Abhishek Shahi': 'AS'
  };
  
  // Auto-populate faculty initials in schedule faculty fields
  const scheduleFacultySelects = document.querySelectorAll('select[id^="faculty"]');
  scheduleFacultySelects.forEach(select => {
    select.addEventListener('change', function() {
      const facultyName = this.options[this.selectedIndex].text;
      const facultyInitial = facultyInitials[facultyName] || '';
      
      // Find the corresponding conducted faculty field
      const fieldId = this.id.replace('faculty', 'conductedFaculty');
      const conductedFacultyField = document.getElementById(fieldId);
      
      if (conductedFacultyField) {
        conductedFacultyField.value = facultyInitial;
      }
    });
  });
});