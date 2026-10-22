
if(typeof MathJax == 'undefined' ) {
    (function(d, script) {
       script = d.createElement('script');
       script.type = 'text/javascript';
       script.async = true;
       script.onload = function() {
        // remote script has loaded
       };
       script.onerror = function(){
        // something went wrong
       }
       script.src = 'https://cdnjs.cloudflare.com/ajax/libs/mathjax/2.7.0/MathJax.js?config=TeX-AMS-MML_HTMLorMML-full';
       d.getElementsByTagName('head')[0].appendChild(script);
      }(document));
}

      MathJax.Hub.Config({
         TeX: { extensions: ["noErrors.js"] }
      });


