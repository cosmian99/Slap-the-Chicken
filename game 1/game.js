$("#chicken").click(function () {
    $("#msg").text("OUCH! Why did you slap me!?😡");
    jump();
});
function jump(){
    let x=Math.random()*80+"%";
    let y=Math.random()*80+"%";
    $("#chicken").css({left:x,top:y,position:"absolute"});
    taunt();
}
function taunt(){
    let lines=[
        "You missed! TOO slow!😑",
        "Koshish karne walo ki haar nahi hoti!👍",
        "Try try but don't cry😏"
    ];
    let r=Math.floor(Math.random()*lines.length);
    $("#msg").text(lines[r]);
    setTimeout(jump,1000);
}
jump();


