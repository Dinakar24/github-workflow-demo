function greetUser(name){
    return `Hello, ${name}! Welcome to our demo project.`;
}
function getCurrentDate(){
    return new Date().toLocalDateString();
}

module.exports={greetUser, getCurrentDate};