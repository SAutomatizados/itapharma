var btn = document.querySelector('#show-or-hide');
var bts = document.querySelector('#show-of-hider');
var btu = document.querySelector('#show-off-hides');

var detalhes = document.querySelector('.detalhes');
var detalhe = document.querySelector('.detalhe');
var detal = document.querySelector('.detal');

btn.addEventListener('click', function(){


    if(detalhes.style.display === 'block'){
        detalhes.style.display = 'none';
    }else{
        detalhes.style.display = 'block'

    }
});

bts.addEventListener('click', function(){
    if(detalhe.style.display === 'block'){
        detalhe.style.display = 'none';
    }else{
        detalhe.style.display = 'block'

    }

});

btu.addEventListener('click', function(){
 if(detal.style.display === 'block'){
        detal.style.display = 'none';
    }else{
        detal.style.display = 'block'

    }

});