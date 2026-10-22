
if (window.location.href.includes("soundwriting.pugetsound.edu")) {
    var sw_didsurvey = readCookie('sw_didsurvey');
    if (sw_didsurvey) {
        console.log("no need to remind, because survey was done", sw_didsurvey)
    } else {
        var sw_reminder = readCookie('sw_reminder');
        if (sw_reminder) {
            console.log("will remind later", sw_reminder)
        } else {
           survey_form("url goes here");
           console.log(" need a popup to offer survey ");
        $("#takesurvey").click(function(){
        $("#thesurveyform").css('display','none');
        console.log("open survey window");
        window.open("https://pugetsoundir.co1.qualtrics.com/jfe/form/SV_eaOcwhsgrT7HZNY");
        createCookie('sw_didsurvey',"April 2021",0)
        console.log("set 'didsurvey' cookie");
        });
        $("#remindlater").click(function(){
        $("#thesurveyform").css('display','none');
        console.log("set 'remind later' cookie");
        createCookie('sw_reminder',"any nonempty string",0.5)
        console.log("set cookie");
        });
    
    
        }
    }
}
    
