let input=document.getElementById('input');
let btn=document.getElementsByClassName('button');

function clac(target){
 if(target.value=="CA"){
    input.value=""
 }else if(input.value==="0"){
    input.value=target.value;
 }else if(input.value==="00"){
    input.value=target.value;
}else{
    input.value+=target.value;
 }
};

function result(target){
    input.value=eval(input.value);
}

function operator(target){
    if(input.value==="0"){
        return;
    }else if(input.value.slice(-1)==='+'){
        return;
    }else if(input.value.slice(-1)==='-'){
        return;
    }else if(input.value.slice(-1)==='*'){
    return;
    }else if(input.value.slice(-1)==='/'){
    return;
    }else if(input.value.slice(-1)==='.'){
    return;
    }else{
    input.value+=target.value;
    }
}
$(function(){
    let btn=$('button');
    btn.click(function(){
     btn.removeClass('active');
     $(this).addClass('active');
    });
});
