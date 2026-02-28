window.elementSdk = {
  init: function(options) {
    // Mock init - real mein yeh config load karta
    console.log('Mock SDK initialized');
    options.onConfigChange(options.defaultConfig);
  },
  setConfig: function(config) {
    console.log('Config set:', config);
  }
};