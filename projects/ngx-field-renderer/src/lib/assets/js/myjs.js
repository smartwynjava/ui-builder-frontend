var myExtObject = (function() {

    return {
      func1: function(scssText) {
        var p = new Promise(function(resolve, reject) {

        // Sass.setWorkerUrl('dist/sass.worker.js');
        // var Sass = require('../../assets/js/sass.js');

        // tell Sass.js where it can find the worker,
        // url is relative to document.URL - i.e. outside of whatever
        // Require or Browserify et al do for you
        console.log(Sass)
        // Sass.setWorkerUrl('../../assets/js/sass.worker.js');
        // var sass = new Sass();
        var scss = '$someVar: 123px; .some-selector { .hh{ width: $someVar;} }';
        Sass.compile(scssText, function(result) {
          console.log("result of myjs.js",result);
          resolve(result);
        });
        
      });
      return p;
      // p.then(function(data) {
      //   console.log('resolved! ', data);
      //   return data;
      // });
      },
      func2: function() {
        alert('function 2 called');
      }
    }

})(myExtObject||{})