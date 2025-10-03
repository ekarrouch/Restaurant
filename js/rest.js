"use strict";
$(function(){
    $(window).scroll(function(){
        var closeads= $(window).scrollTop();
        if(closeads >=100){
            $("#ad").slideUp(700);
            $("#vision").animate({borderReduis:"0px"},600);
            $("#vision").animate({height:"50px"},600);
            $("#vision").animate({width:"50px"},500);
            $("#vision").animate({left:"0%"},700);
            $("#vision").animate({top:"-150px"},600);
        }
    });
});
$(function(){
    $(window).scroll(function(){
        var show_story= $(window).scrollTop();
        if(show_story >= 600){
            $("#soushi").css({"margin-left":"0px","opacity":"1","transition":"all 0.75s"});
            $("#details").css({"margin-left":"0px","opacity":"1","transition":"all 0.75s"});
        }
    });
});

$(function(){
    $(window).scroll(function(){
        var showbtn= $(window).scrollTop();
        if(showbtn >=1000){
            $("#goup_btn").show(500);
            $("#team").css({"background-position":"120% 0%","transition":"all 0.75s"});

        }
        else{
            $("#goup_btn").hide(500);  
            $("#team").css({"background-position":"-50 0%","transition":"all 0.75s"});
        }  
    });
});  