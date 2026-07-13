CODE IMPROVEMENT SUGGESTION: Add in a function that calculates the average time spent per hobby session. This insight is a more interesting figure to understand hobby habits versus the total time spent.  
console.log("Average session time:", averageSessionTime(hobbyLog), "minutes");

//This is an array of hobby session objects. They show the day of the week, the type of hobby, how long the hobby was performed, and the mood felt during the hobby.
//calculates time spent on each hobby
const hobbyLog = [
  { day: "Monday", hobby: "drawing", minutes: 30, mood: "focused" },
  { day: "Tuesday", hobby: "reading", minutes: 20, mood: "relaxed" },
  { day: "Wednesday", hobby: "gaming", minutes: 45, mood: "excited" },
  { day: "Thursday", hobby: "drawing", minutes: 25, mood: "creative" },
  { day: "Friday", hobby: "reading", minutes: 35, mood: "calm" }
];

// This function calculates the total number of minutes speent on all of the hobbies by adding together the minute object of all of the sessions.
// calculates the total time spent
// function totalTime(log) {

//The reduce method loops all of the objects in the array.
//This calculates the running total of all the sessions.
  return log.reduce((sum, session) => sum + session.minutes, 0);
}

//This calcluates the unique hobbies for all the sessions.
// This creates a list of hobbies without all of the duplicates.
function uniqueHobbies(log) {

//This map() function extracts the hobby names from each object.
//This function stores the hobby names in a new array.
  const names = log.map(entry => entry.hobby);

//Set removes the duplicate hobby names.
  return [...new Set(names)];
}

//

// This specific function finds all hobby sessions that lasted longer than a specified minimum number of minutes.
function longSessions(log, minMinutes) {
  return log.filter(entry => entry.minutes > minMinutes);
}
  
// This filter checks each entry and returns only those whose minutes value is greater than minMinutes.
function countMood(log, moodType) {
  return log.filter(entry => entry.mood === moodType).length;
}

console.log("Total time spent:", totalTime(hobbyLog), "minutes");
console.log("Unique hobbies:", uniqueHobbies(hobbyLog));
console.log("Sessions longer than 30 min:", longSessions(hobbyLog, 30));
console.log("Number of relaxed sessions:", countMood(hobbyLog, "relaxed"));

