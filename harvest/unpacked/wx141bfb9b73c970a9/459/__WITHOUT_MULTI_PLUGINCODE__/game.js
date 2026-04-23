
	define("@babel/runtime/helpers/Arrayincludes.js", function(require, module, exports){ 			
Array.prototype.includes||Object.defineProperty(Array.prototype,"includes",{value:function(r,e){if(null==this)throw new TypeError('"this" is null or not defined');var t=Object(this),n=t.length>>>0;if(0==n)return!1;for(var i,o,a=0|e,u=Math.max(0<=a?a:n-Math.abs(a),0);u<n;){if((i=t[u])===(o=r)||"number"==typeof i&&"number"==typeof o&&isNaN(i)&&isNaN(o))return!0;u++}return!1}}); 
 			});
 		define("@babel/runtime/helpers/arrayLikeToArray.js", function(require, module, exports){ 			
function _arrayLikeToArray(r,a){(null==a||a>r.length)&&(a=r.length);for(var e=0,n=new Array(a);e<a;e++)n[e]=r[e];return n}module.exports=_arrayLikeToArray; 
 			});
 		define("@babel/runtime/helpers/arrayWithHoles.js", function(require, module, exports){ 			
function _arrayWithHoles(r){if(Array.isArray(r))return r}module.exports=_arrayWithHoles; 
 			});
 		define("@babel/runtime/helpers/arrayWithoutHoles.js", function(require, module, exports){ 			
var arrayLikeToArray=require("./arrayLikeToArray");function _arrayWithoutHoles(r){if(Array.isArray(r))return arrayLikeToArray(r)}module.exports=_arrayWithoutHoles; 
 			});
 		define("@babel/runtime/helpers/assertThisInitialized.js", function(require, module, exports){ 			
function _assertThisInitialized(e){if(void 0===e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}module.exports=_assertThisInitialized; 
 			});
 		define("@babel/runtime/helpers/classCallCheck.js", function(require, module, exports){ 			
function _classCallCheck(a,l){if(!(a instanceof l))throw new TypeError("Cannot call a class as a function")}module.exports=_classCallCheck; 
 			});
 		define("@babel/runtime/helpers/createClass.js", function(require, module, exports){ 			
var toPropertyKey=require("./toPropertyKey");function _defineProperties(e,r){for(var t=0;t<r.length;t++){var o=r[t];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(e,toPropertyKey(o.key),o)}}function _createClass(e,r,t){return r&&_defineProperties(e.prototype,r),t&&_defineProperties(e,t),Object.defineProperty(e,"prototype",{writable:!1}),e}module.exports=_createClass; 
 			});
 		define("@babel/runtime/helpers/createForOfIteratorHelper.js", function(require, module, exports){ 			
var unsupportedIterableToArray=require("./unsupportedIterableToArray");function _createForOfIteratorHelper(r,e){var t="undefined"!=typeof Symbol&&r[Symbol.iterator]||r["@@iterator"];if(!t){if(Array.isArray(r)||(t=unsupportedIterableToArray(r))||e&&r&&"number"==typeof r.length){t&&(r=t);var n=0,o=function(){};return{s:o,n:function(){return n>=r.length?{done:!0}:{done:!1,value:r[n++]}},e:function(r){throw r},f:o}}throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}var a,u=!0,i=!1;return{s:function(){t=t.call(r)},n:function(){var r=t.next();return u=r.done,r},e:function(r){i=!0,a=r},f:function(){try{u||null==t.return||t.return()}finally{if(i)throw a}}}}module.exports=_createForOfIteratorHelper; 
 			});
 		define("@babel/runtime/helpers/defineProperty.js", function(require, module, exports){ 			
var toPropertyKey=require("./toPropertyKey");function _defineProperty(e,r,t){return(r=toPropertyKey(r))in e?Object.defineProperty(e,r,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[r]=t,e}module.exports=_defineProperty; 
 			});
 		define("@babel/runtime/helpers/getPrototypeOf.js", function(require, module, exports){ 			
function _getPrototypeOf(t){return module.exports=_getPrototypeOf=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(t){return t.__proto__||Object.getPrototypeOf(t)},_getPrototypeOf(t)}module.exports=_getPrototypeOf; 
 			});
 		define("@babel/runtime/helpers/inherits.js", function(require, module, exports){ 			
var setPrototypeOf=require("./setPrototypeOf");function _inherits(e,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),t&&setPrototypeOf(e,t)}module.exports=_inherits; 
 			});
 		define("@babel/runtime/helpers/iterableToArray.js", function(require, module, exports){ 			
function _iterableToArray(r){if("undefined"!=typeof Symbol&&null!=r[Symbol.iterator]||null!=r["@@iterator"])return Array.from(r)}module.exports=_iterableToArray; 
 			});
 		define("@babel/runtime/helpers/iterableToArrayLimit.js", function(require, module, exports){ 			
function _iterableToArrayLimit(r,e){var l=null==r?null:"undefined"!=typeof Symbol&&r[Symbol.iterator]||r["@@iterator"];if(null!=l){var t,n,i,a,u=[],o=!0,f=!1;try{if(i=(l=l.call(r)).next,0===e){if(Object(l)!==l)return;o=!1}else for(;!(o=(t=i.call(l)).done)&&(u.push(t.value),u.length!==e);o=!0);}catch(r){f=!0,n=r}finally{try{if(!o&&null!=l.return&&(a=l.return(),Object(a)!==a))return}finally{if(f)throw n}}return u}}module.exports=_iterableToArrayLimit; 
 			});
 		define("@babel/runtime/helpers/nonIterableRest.js", function(require, module, exports){ 			
function _nonIterableRest(){throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}module.exports=_nonIterableRest; 
 			});
 		define("@babel/runtime/helpers/nonIterableSpread.js", function(require, module, exports){ 			
function _nonIterableSpread(){throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}module.exports=_nonIterableSpread; 
 			});
 		define("@babel/runtime/helpers/possibleConstructorReturn.js", function(require, module, exports){ 			
var _typeof=require("./typeof"),assertThisInitialized=require("./assertThisInitialized");function _possibleConstructorReturn(e,r){if(r&&("object"===_typeof(r)||"function"==typeof r))return r;if(void 0!==r)throw new TypeError("Derived constructors may only return object or undefined");return assertThisInitialized(e)}module.exports=_possibleConstructorReturn; 
 			});
 		define("@babel/runtime/helpers/regeneratorRuntime.js", function(require, module, exports){ 			
var t=require("./typeof");function r(){module.exports=r=function(){return e},module.exports.__esModule=!0,module.exports.default=module.exports;var e={},n=Object.prototype,o=n.hasOwnProperty,i=Object.defineProperty||function(t,r,e){t[r]=e.value},a="function"==typeof Symbol?Symbol:{},c=a.iterator||"@@iterator",u=a.asyncIterator||"@@asyncIterator",l=a.toStringTag||"@@toStringTag";function h(t,r,e){return Object.defineProperty(t,r,{value:e,enumerable:!0,configurable:!0,writable:!0}),t[r]}try{h({},"")}catch(t){h=function(t,r,e){return t[r]=e}}function f(t,r,e,n){var o=r&&r.prototype instanceof d?r:d,a=Object.create(o.prototype),c=new k(n||[]);return i(a,"_invoke",{value:E(t,e,c)}),a}function s(t,r,e){try{return{type:"normal",arg:t.call(r,e)}}catch(t){return{type:"throw",arg:t}}}e.wrap=f;var p={};function d(){}function v(){}function y(){}var g={};h(g,c,(function(){return this}));var m=Object.getPrototypeOf,w=m&&m(m(G([])));w&&w!==n&&o.call(w,c)&&(g=w);var x=y.prototype=d.prototype=Object.create(g);function L(t){["next","throw","return"].forEach((function(r){h(t,r,(function(t){return this._invoke(r,t)}))}))}function b(r,e){function n(i,a,c,u){var l=s(r[i],r,a);if("throw"!==l.type){var h=l.arg,f=h.value;return f&&"object"==t(f)&&o.call(f,"__await")?e.resolve(f.__await).then((function(t){n("next",t,c,u)}),(function(t){n("throw",t,c,u)})):e.resolve(f).then((function(t){h.value=t,c(h)}),(function(t){return n("throw",t,c,u)}))}u(l.arg)}var a;i(this,"_invoke",{value:function(t,r){function o(){return new e((function(e,o){n(t,r,e,o)}))}return a=a?a.then(o,o):o()}})}function E(t,r,e){var n="suspendedStart";return function(o,i){if("executing"===n)throw new Error("Generator is already running");if("completed"===n){if("throw"===o)throw i;return N()}for(e.method=o,e.arg=i;;){var a=e.delegate;if(a){var c=_(a,e);if(c){if(c===p)continue;return c}}if("next"===e.method)e.sent=e._sent=e.arg;else if("throw"===e.method){if("suspendedStart"===n)throw n="completed",e.arg;e.dispatchException(e.arg)}else"return"===e.method&&e.abrupt("return",e.arg);n="executing";var u=s(t,r,e);if("normal"===u.type){if(n=e.done?"completed":"suspendedYield",u.arg===p)continue;return{value:u.arg,done:e.done}}"throw"===u.type&&(n="completed",e.method="throw",e.arg=u.arg)}}}function _(t,r){var e=r.method,n=t.iterator[e];if(void 0===n)return r.delegate=null,"throw"===e&&t.iterator.return&&(r.method="return",r.arg=void 0,_(t,r),"throw"===r.method)||"return"!==e&&(r.method="throw",r.arg=new TypeError("The iterator does not provide a '"+e+"' method")),p;var o=s(n,t.iterator,r.arg);if("throw"===o.type)return r.method="throw",r.arg=o.arg,r.delegate=null,p;var i=o.arg;return i?i.done?(r[t.resultName]=i.value,r.next=t.nextLoc,"return"!==r.method&&(r.method="next",r.arg=void 0),r.delegate=null,p):i:(r.method="throw",r.arg=new TypeError("iterator result is not an object"),r.delegate=null,p)}function O(t){var r={tryLoc:t[0]};1 in t&&(r.catchLoc=t[1]),2 in t&&(r.finallyLoc=t[2],r.afterLoc=t[3]),this.tryEntries.push(r)}function j(t){var r=t.completion||{};r.type="normal",delete r.arg,t.completion=r}function k(t){this.tryEntries=[{tryLoc:"root"}],t.forEach(O,this),this.reset(!0)}function G(t){if(t){var r=t[c];if(r)return r.call(t);if("function"==typeof t.next)return t;if(!isNaN(t.length)){var e=-1,n=function r(){for(;++e<t.length;)if(o.call(t,e))return r.value=t[e],r.done=!1,r;return r.value=void 0,r.done=!0,r};return n.next=n}}return{next:N}}function N(){return{value:void 0,done:!0}}return v.prototype=y,i(x,"constructor",{value:y,configurable:!0}),i(y,"constructor",{value:v,configurable:!0}),v.displayName=h(y,l,"GeneratorFunction"),e.isGeneratorFunction=function(t){var r="function"==typeof t&&t.constructor;return!!r&&(r===v||"GeneratorFunction"===(r.displayName||r.name))},e.mark=function(t){return Object.setPrototypeOf?Object.setPrototypeOf(t,y):(t.__proto__=y,h(t,l,"GeneratorFunction")),t.prototype=Object.create(x),t},e.awrap=function(t){return{__await:t}},L(b.prototype),h(b.prototype,u,(function(){return this})),e.AsyncIterator=b,e.async=function(t,r,n,o,i){void 0===i&&(i=Promise);var a=new b(f(t,r,n,o),i);return e.isGeneratorFunction(r)?a:a.next().then((function(t){return t.done?t.value:a.next()}))},L(x),h(x,l,"Generator"),h(x,c,(function(){return this})),h(x,"toString",(function(){return"[object Generator]"})),e.keys=function(t){var r=Object(t),e=[];for(var n in r)e.push(n);return e.reverse(),function t(){for(;e.length;){var n=e.pop();if(n in r)return t.value=n,t.done=!1,t}return t.done=!0,t}},e.values=G,k.prototype={constructor:k,reset:function(t){if(this.prev=0,this.next=0,this.sent=this._sent=void 0,this.done=!1,this.delegate=null,this.method="next",this.arg=void 0,this.tryEntries.forEach(j),!t)for(var r in this)"t"===r.charAt(0)&&o.call(this,r)&&!isNaN(+r.slice(1))&&(this[r]=void 0)},stop:function(){this.done=!0;var t=this.tryEntries[0].completion;if("throw"===t.type)throw t.arg;return this.rval},dispatchException:function(t){if(this.done)throw t;var r=this;function e(e,n){return a.type="throw",a.arg=t,r.next=e,n&&(r.method="next",r.arg=void 0),!!n}for(var n=this.tryEntries.length-1;n>=0;--n){var i=this.tryEntries[n],a=i.completion;if("root"===i.tryLoc)return e("end");if(i.tryLoc<=this.prev){var c=o.call(i,"catchLoc"),u=o.call(i,"finallyLoc");if(c&&u){if(this.prev<i.catchLoc)return e(i.catchLoc,!0);if(this.prev<i.finallyLoc)return e(i.finallyLoc)}else if(c){if(this.prev<i.catchLoc)return e(i.catchLoc,!0)}else{if(!u)throw new Error("try statement without catch or finally");if(this.prev<i.finallyLoc)return e(i.finallyLoc)}}}},abrupt:function(t,r){for(var e=this.tryEntries.length-1;e>=0;--e){var n=this.tryEntries[e];if(n.tryLoc<=this.prev&&o.call(n,"finallyLoc")&&this.prev<n.finallyLoc){var i=n;break}}i&&("break"===t||"continue"===t)&&i.tryLoc<=r&&r<=i.finallyLoc&&(i=null);var a=i?i.completion:{};return a.type=t,a.arg=r,i?(this.method="next",this.next=i.finallyLoc,p):this.complete(a)},complete:function(t,r){if("throw"===t.type)throw t.arg;return"break"===t.type||"continue"===t.type?this.next=t.arg:"return"===t.type?(this.rval=this.arg=t.arg,this.method="return",this.next="end"):"normal"===t.type&&r&&(this.next=r),p},finish:function(t){for(var r=this.tryEntries.length-1;r>=0;--r){var e=this.tryEntries[r];if(e.finallyLoc===t)return this.complete(e.completion,e.afterLoc),j(e),p}},catch:function(t){for(var r=this.tryEntries.length-1;r>=0;--r){var e=this.tryEntries[r];if(e.tryLoc===t){var n=e.completion;if("throw"===n.type){var o=n.arg;j(e)}return o}}throw new Error("illegal catch attempt")},delegateYield:function(t,r,e){return this.delegate={iterator:G(t),resultName:r,nextLoc:e},"next"===this.method&&(this.arg=void 0),p}},e}module.exports=r,module.exports.__esModule=!0,module.exports.default=module.exports;
 
 			});
 		define("@babel/runtime/helpers/setPrototypeOf.js", function(require, module, exports){ 			
function _setPrototypeOf(t,e){return module.exports=_setPrototypeOf=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,e){return t.__proto__=e,t},_setPrototypeOf(t,e)}module.exports=_setPrototypeOf; 
 			});
 		define("@babel/runtime/helpers/slicedToArray.js", function(require, module, exports){ 			
var arrayWithHoles=require("./arrayWithHoles"),iterableToArrayLimit=require("./iterableToArrayLimit"),unsupportedIterableToArray=require("./unsupportedIterableToArray"),nonIterableRest=require("./nonIterableRest");function _slicedToArray(r,e){return arrayWithHoles(r)||iterableToArrayLimit(r,e)||unsupportedIterableToArray(r,e)||nonIterableRest()}module.exports=_slicedToArray; 
 			});
 		define("@babel/runtime/helpers/toConsumableArray.js", function(require, module, exports){ 			
var arrayWithoutHoles=require("./arrayWithoutHoles"),iterableToArray=require("./iterableToArray"),unsupportedIterableToArray=require("./unsupportedIterableToArray"),nonIterableSpread=require("./nonIterableSpread");function _toConsumableArray(r){return arrayWithoutHoles(r)||iterableToArray(r)||unsupportedIterableToArray(r)||nonIterableSpread()}module.exports=_toConsumableArray; 
 			});
 		define("@babel/runtime/helpers/toPrimitive.js", function(require, module, exports){ 			
var _typeof=require("./typeof");function _toPrimitive(r,t){if("object"!==_typeof(r)||null===r)return r;var e=r[Symbol.toPrimitive];if(void 0!==e){var i=e.call(r,t||"default");if("object"!==_typeof(i))return i;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===t?String:Number)(r)}module.exports=_toPrimitive; 
 			});
 		define("@babel/runtime/helpers/toPropertyKey.js", function(require, module, exports){ 			
var _typeof=require("./typeof"),toPrimitive=require("./toPrimitive");function _toPropertyKey(r){var t=toPrimitive(r,"string");return"symbol"===_typeof(t)?t:String(t)}module.exports=_toPropertyKey; 
 			});
 		define("@babel/runtime/helpers/typeof.js", function(require, module, exports){ 			
function _typeof(o){return module.exports=_typeof="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(o){return typeof o}:function(o){return o&&"function"==typeof Symbol&&o.constructor===Symbol&&o!==Symbol.prototype?"symbol":typeof o},_typeof(o)}module.exports=_typeof; 
 			});
 		define("@babel/runtime/helpers/unsupportedIterableToArray.js", function(require, module, exports){ 			
var arrayLikeToArray=require("./arrayLikeToArray");function _unsupportedIterableToArray(r,e){if(r){if("string"==typeof r)return arrayLikeToArray(r,e);var t=Object.prototype.toString.call(r).slice(8,-1);return"Object"===t&&r.constructor&&(t=r.constructor.name),"Map"===t||"Set"===t?Array.from(r):"Arguments"===t||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?arrayLikeToArray(r,e):void 0}}module.exports=_unsupportedIterableToArray; 
 			});
 		define("adapter-min.js", function(require, module, exports){ 			
"use strict";

var _typeof2 = require("@babel/runtime/helpers/typeof");
!function r(o, i, a) {
  function c(t, e) {
    if (!i[t]) {
      if (!o[t]) {
        var n = "function" == typeof require && require;
        if (!e && n) return n(t, !0);
        if (u) return u(t, !0);
        throw (n = new Error("Cannot find module '" + t + "'")).code = "MODULE_NOT_FOUND", n;
      }
      n = i[t] = {
        exports: {}
      }, o[t][0].call(n.exports, function (e) {
        return c(o[t][1][e] || e);
      }, n, n.exports, r, o, i, a);
    }
    return i[t].exports;
  }
  for (var u = "function" == typeof require && require, e = 0; e < a.length; e++) c(a[e]);
  return c;
}({
  1: [function (e, t, n) {}, {}],
  2: [function (e, t, n) {
    "use strict";

    var r = window.fsUtils,
      o = r.getUserDataPath,
      i = r.readJsonSync,
      c = r.makeDirSync,
      a = r.writeFileSync,
      s = r.copyFile,
      l = r.downloadFile,
      u = r.writeFile,
      f = r.deleteFile,
      d = r.rmdirSync,
      p = r.unzip,
      h = r.isOutOfStorage,
      m = !1,
      y = null,
      g = !1,
      v = [],
      b = [],
      w = !1,
      _ = 0,
      E = /^https?:\/\/.*/;
    cc.assetManager.cacheManager = t.exports = {
      cacheDir: "gamecaches",
      cachedFileName: "cacheList.json",
      cacheEnabled: !0,
      autoClear: !0,
      cacheInterval: 500,
      deleteInterval: 500,
      writeFileInterval: 2e3,
      outOfStorage: !1,
      tempFiles: null,
      cachedFiles: null,
      cacheQueue: {},
      version: "1.0",
      getCache: function getCache(e) {
        return this.cachedFiles.has(e) ? this.cachedFiles.get(e).url : "";
      },
      getTemp: function getTemp(e) {
        return this.tempFiles.has(e) ? this.tempFiles.get(e) : "";
      },
      init: function init() {
        this.cacheDir = o() + "/" + this.cacheDir;
        var e = this.cacheDir + "/" + this.cachedFileName,
          t = i(e);
        t instanceof Error || !t.version ? (t instanceof Error || d(this.cacheDir, !0), this.cachedFiles = new cc.AssetManager.Cache(), c(this.cacheDir, !0), a(e, JSON.stringify({
          files: this.cachedFiles._map,
          version: this.version
        }), "utf8")) : this.cachedFiles = new cc.AssetManager.Cache(t.files), this.tempFiles = new cc.AssetManager.Cache();
      },
      updateLastTime: function updateLastTime(e) {
        this.cachedFiles.has(e) && (this.cachedFiles.get(e).lastTime = Date.now());
      },
      _write: function _write() {
        g = !(y = null), u(this.cacheDir + "/" + this.cachedFileName, JSON.stringify({
          files: this.cachedFiles._map,
          version: this.version
        }), "utf8", function () {
          g = !1;
          for (var e = 0, t = b.length; e < t; e++) b[e]();
          b.length = 0, b.push.apply(b, v), v.length = 0;
        });
      },
      writeCacheFile: function writeCacheFile(e) {
        y ? e && b.push(e) : (y = setTimeout(this._write.bind(this), this.writeFileInterval), !0 === g ? e && v.push(e) : e && b.push(e));
      },
      _cache: function _cache() {
        var t,
          n = this;
        for (t in this.cacheQueue) {
          var e = function e(_e) {
              if (m = !1, _e) {
                if (h(_e.message)) return n.outOfStorage = !0, void (n.autoClear && n.clearLRU());
              } else n.cachedFiles.add(t, {
                bundle: a,
                url: u,
                lastTime: c
              }), delete n.cacheQueue[t], n.writeCacheFile();
              cc.js.isEmptyObject(n.cacheQueue) || (m = !0, setTimeout(n._cache.bind(n), n.cacheInterval));
            },
            r = this.cacheQueue[t],
            o = r.srcUrl,
            i = r.isCopy,
            a = r.cacheBundleRoot,
            c = Date.now().toString(),
            u = "",
            u = (a ? "".concat(this.cacheDir, "/").concat(a, "/") : "".concat(this.cacheDir, "/")).concat(c).concat(_++).concat(cc.path.extname(t));
          return void (i ? s(o, u, e) : l(o, u, null, e));
        }
        m = !1;
      },
      cacheFile: function cacheFile(e, t, n, r, o) {
        !(n = void 0 !== n ? n : this.cacheEnabled) || this.cacheQueue[e] || this.cachedFiles.has(e) || (this.cacheQueue[e] = {
          srcUrl: t,
          cacheBundleRoot: r,
          isCopy: o
        }, m || (m = !0, this.outOfStorage ? m = !1 : setTimeout(this._cache.bind(this), this.cacheInterval)));
      },
      clearCache: function clearCache() {
        var t = this;
        d(this.cacheDir, !0), this.cachedFiles = new cc.AssetManager.Cache(), c(this.cacheDir, !0);
        var e = this.cacheDir + "/" + this.cachedFileName;
        this.outOfStorage = !1, a(e, JSON.stringify({
          files: this.cachedFiles._map,
          version: this.version
        }), "utf8"), cc.assetManager.bundles.forEach(function (e) {
          E.test(e.base) && t.makeBundleFolder(e.name);
        });
      },
      clearLRU: function clearLRU() {
        if (!w) {
          w = !0;
          var n = [],
            r = this;
          if (this.cachedFiles.forEach(function (t, e) {
            "internal" !== t.bundle && (r._isZipFile(e) && cc.assetManager.bundles.find(function (e) {
              return -1 !== e.base.indexOf(t.url);
            }) || n.push({
              originUrl: e,
              url: t.url,
              lastTime: t.lastTime
            }));
          }), n.sort(function (e, t) {
            return e.lastTime - t.lastTime;
          }), n.length = Math.floor(n.length / 3), 0 !== n.length) {
            for (var e = 0, t = n.length; e < t; e++) this.cachedFiles.remove(n[e].originUrl);
            this.writeCacheFile(function () {
              setTimeout(function e() {
                var t = n.pop();
                r._isZipFile(t.originUrl) ? (d(t.url, !0), r._deleteFileCB()) : f(t.url, r._deleteFileCB.bind(r)), 0 < n.length ? setTimeout(e, r.deleteInterval) : w = !1;
              }, r.deleteInterval);
            });
          }
        }
      },
      removeCache: function removeCache(e) {
        var t, n;
        this.cachedFiles.has(e) && (n = (t = this).cachedFiles.remove(e).url, this.writeCacheFile(function () {
          t._isZipFile(e) ? (d(n, !0), t._deleteFileCB()) : f(n, t._deleteFileCB.bind(t));
        }));
      },
      _deleteFileCB: function _deleteFileCB(e) {
        e || (this.outOfStorage = !1);
      },
      makeBundleFolder: function makeBundleFolder(e) {
        c(this.cacheDir + "/" + e, !0);
      },
      unzipAndCacheBundle: function unzipAndCacheBundle(t, e, n, r) {
        var o = Date.now().toString(),
          i = "".concat(this.cacheDir, "/").concat(n, "/").concat(o).concat(_++),
          a = this;
        c(i, !0), p(e, i, function (e) {
          return e ? (d(i, !0), h(e.message) && (a.outOfStorage = !0, a.autoClear && a.clearLRU()), void (r && r(e))) : (a.cachedFiles.add(t, {
            bundle: n,
            url: i,
            lastTime: o
          }), a.writeCacheFile(), void (r && r(null, i)));
        });
      },
      _isZipFile: function _isZipFile(e) {
        return ".zip" === e.slice(-4);
      }
    };
  }, {}],
  3: [function (e, t, n) {
    "use strict";

    var r,
      s,
      l = e("../cache-manager"),
      o = window.fsUtils,
      f = o.fs,
      d = o.downloadFile,
      i = o.readText,
      a = o.readArrayBuffer,
      c = o.readJson,
      p = o.loadSubpackage,
      h = o.getUserDataPath,
      u = o.exists,
      m = /^https?:\/\/.*/,
      y = {},
      g = cc.assetManager.downloader,
      v = cc.assetManager.parser,
      e = cc.assetManager.presets,
      b = __globalAdapter.isSubContext;
    g.maxConcurrency = 8, g.maxRequestsPerFrame = 64, e.scene.maxConcurrency = 10, e.scene.maxRequestsPerFrame = 64;
    var w = {},
      _ = {};
    function E(e, t, n) {
      "function" == typeof t && (n = t, t = null), m.test(e) ? n && n(new Error("Can not load remote scripts")) : (__cocos_require__(e), n && n(null));
    }
    function x(e, t, n) {
      "function" == typeof t && (n = t, t = null);
      var t = cc.sys;
      (t = (t.platform === t.TAOBAO ? window.document : document).createElement("audio")).src = e, n && n(null, t);
    }
    function S(r, t, o, e, i) {
      var n = L(r, o);
      n.inLocal ? t(n.url, o, i) : n.inCache ? (l.updateLastTime(r), t(n.url, o, function (e, t) {
        e && l.removeCache(r), i(e, t);
      })) : d(r, null, o.header, e, function (e, n) {
        e ? i(e, null) : t(n, o, function (e, t) {
          e || (l.tempFiles.add(r, n), l.cacheFile(r, n, o.cacheEnabled, o.__cacheBundleRoot__, !0)), i(e, t);
        });
      });
    }
    function O(e, t, n) {
      a(e, n);
    }
    function T(e, t, n) {
      i(e, n);
    }
    function N(e, t, n) {
      c(e, n);
    }
    var M = b ? function (e, t, n) {
        e = (e = L(e, t).url).slice(r.length + 1);
        e = __cocos_require__(cc.path.changeExtname(e, ".js"));
        n && n(null, e);
      } : function (e, t, n) {
        S(e, N, t, t.onFileProgress, n);
      },
      o = b ? function (e, t, n) {
        n(null, "Arial");
      } : function (e, t, n) {
        n(null, __globalAdapter.loadFont(e) || "Arial");
      };
    function A(t, e, n) {
      u(t, function (e) {
        e ? n(null, t) : n(new Error("file ".concat(t, " does not exist!")));
      });
    }
    function C(e, t, n) {
      S(e, A, t, t.onFileProgress, n);
    }
    function P(e, n, r) {
      a(e, function (e, t) {
        return e ? r(e) : void I(t, n, r);
      });
    }
    function D(e, n, r) {
      a(e, function (e, t) {
        return e ? r(e) : void j(t, n, r);
      });
    }
    var I = v.parsePVRTex,
      j = v.parsePKMTex;
    e = b ? function (e, t, n) {
      n(null, e = L(e, t).url);
    } : C;
    g.downloadDomAudio = x, g.downloadScript = E, v.parsePVRTex = P, v.parsePKMTex = D, g.register({
      ".js": E,
      ".mp3": C,
      ".ogg": C,
      ".wav": C,
      ".m4a": C,
      ".png": e,
      ".jpg": e,
      ".bmp": e,
      ".jpeg": e,
      ".gif": e,
      ".ico": e,
      ".tiff": e,
      ".image": e,
      ".webp": e,
      ".pvr": C,
      ".pkm": C,
      ".font": C,
      ".eot": C,
      ".ttf": C,
      ".woff": C,
      ".svg": C,
      ".ttc": C,
      ".txt": C,
      ".xml": C,
      ".vsh": C,
      ".fsh": C,
      ".atlas": C,
      ".tmx": C,
      ".tsx": C,
      ".plist": C,
      ".fnt": C,
      ".json": M,
      ".ExportJson": C,
      ".binary": C,
      ".bin": C,
      ".dbbin": C,
      ".skel": C,
      ".mp4": C,
      ".avi": C,
      ".mov": C,
      ".mpg": C,
      ".mpeg": C,
      ".rm": C,
      ".rmvb": C,
      bundle: function bundle(e, t, a) {
        var n,
          c,
          r = cc.path.basename(e),
          o = t.version || cc.assetManager.downloader.bundleVers[r];
        if (w[r]) {
          var i = "subpackages/".concat(r, "/config.").concat(o ? o + "." : "", "json"),
            u = function u() {
              M(i, t, function (e, t) {
                t && (t.base = "subpackages/".concat(r, "/")), a(e, t);
              });
            };
          if (y[r]) return u();
          p(r, t.onFileProgress, function (e) {
            e ? a(e, null) : (y[r] = !0, u());
          });
        } else {
          m.test(e) || !b && e.startsWith(h()) ? (c = e, n = "src/scripts/".concat(r, "/index.js"), l.makeBundleFolder(r)) : _[r] ? (c = "".concat(s, "remote/").concat(r), n = "src/scripts/".concat(r, "/index.js"), l.makeBundleFolder(r)) : (c = "assets/".concat(r), n = "assets/".concat(r, "/index.js")), __cocos_require__(n), t.__cacheBundleRoot__ = r;
          i = "".concat(c, "/config.").concat(o ? o + "." : "", "json");
          M(i, t, function (e, n) {
            var r, o, i;
            e ? a && a(e) : n.isZip ? (e = n.zipVersion, e = "".concat(c, "/res.").concat(e ? e + "." : "", "zip"), r = e, o = t, i = function i(e, t) {
              e ? a && a(e) : (n.base = t + "/res/", (e = cc.sys).platform !== e.ALIPAY_GAME || e.os !== e.OS_ANDROID || f.accessSync({
                path: t = t + "res/"
              }) && (n.base = t), a && a(null, n));
            }, (e = l.cachedFiles.get(r)) ? (l.updateLastTime(r), i && i(null, e.url)) : m.test(r) ? d(r, null, o.header, o.onFileProgress, function (e, t) {
              e ? i && i(e) : l.unzipAndCacheBundle(r, t, o.__cacheBundleRoot__, i);
            }) : l.unzipAndCacheBundle(r, r, o.__cacheBundleRoot__, i)) : (n.base = c + "/", a && a(null, n));
          });
        }
      },
      default: function _default(e, t, n) {
        S(e, T, t, t.onFileProgress, n);
      }
    }), v.register({
      ".png": g.downloadDomImage,
      ".jpg": g.downloadDomImage,
      ".bmp": g.downloadDomImage,
      ".jpeg": g.downloadDomImage,
      ".gif": g.downloadDomImage,
      ".ico": g.downloadDomImage,
      ".tiff": g.downloadDomImage,
      ".image": g.downloadDomImage,
      ".webp": g.downloadDomImage,
      ".pvr": P,
      ".pkm": D,
      ".font": o,
      ".eot": o,
      ".ttf": o,
      ".woff": o,
      ".svg": o,
      ".ttc": o,
      ".mp3": x,
      ".ogg": x,
      ".wav": x,
      ".m4a": x,
      ".txt": T,
      ".xml": T,
      ".vsh": T,
      ".fsh": T,
      ".atlas": T,
      ".tmx": T,
      ".tsx": T,
      ".fnt": T,
      ".plist": function plist(e, t, r) {
        i(e, function (e, t) {
          var n = null;
          e || (n = cc.plistParser.parse(t)) || (e = new Error("parse failed")), r && r(e, n);
        });
      },
      ".binary": O,
      ".bin": O,
      ".dbbin": O,
      ".skel": O,
      ".ExportJson": N
    });
    var R,
      L = b ? function (e, t) {
        return {
          url: e = !m.test(e) ? r + "/" + e : e
        };
      } : function (e, t) {
        var n = !1,
          r = !1;
        return !e.startsWith(h()) && m.test(e) ? t.reload || ((t = l.cachedFiles.get(e)) ? (r = !0, e = t.url) : (t = l.tempFiles.get(e)) && (n = !0, e = t)) : n = !0, {
          url: e,
          inLocal: n,
          inCache: r
        };
      };
    b ? (R = cc.assetManager.init, cc.assetManager.init = function (e) {
      R.call(cc.assetManager, e), r = e.subContextRoot || "";
    }) : (cc.assetManager.transformPipeline.append(function (e) {
      for (var t = e.output = e.input, n = 0, r = t.length; n < r; n++) {
        var o = t[n],
          i = o.options;
        o.config ? i.__cacheBundleRoot__ = o.config.name : "bundle" !== o.ext && (i.cacheEnabled = void 0 !== i.cacheEnabled && i.cacheEnabled);
      }
    }), R = cc.assetManager.init, cc.assetManager.init = function (e) {
      R.call(cc.assetManager, e), e.subpackages && e.subpackages.forEach(function (e) {
        return w[e] = "subpackages/" + e;
      }), e.remoteBundles && e.remoteBundles.forEach(function (e) {
        return _[e] = !0;
      }), (s = e.server || "") && !s.endsWith("/") && (s += "/"), l.init();
    });
  }, {
    "../cache-manager": 2
  }],
  4: [function (e, t, n) {
    "use strict";

    var r,
      o = cc._Audio;
    o && (r = o.prototype.getDuration, Object.assign(o.prototype, {
      _createElement: function _createElement() {
        var e = this._src._nativeAsset;
        this._element || (this._element = __globalAdapter.createInnerAudioContext()), this._element.src = e.src;
      },
      destroy: function destroy() {
        this._element && (this._element.destroy(), this._element = null);
      },
      setCurrentTime: function setCurrentTime(e) {
        var t = this;
        this._src && this._src._ensureLoaded(function () {
          t._element.seek(e);
        });
      },
      stop: function stop() {
        var e = this;
        this._src && this._src._ensureLoaded(function () {
          e._element.seek(0), e._element.stop(), e._unbindEnded(), e.emit("stop"), e._state = o.State.STOPPED;
        });
      },
      _bindEnded: function _bindEnded() {
        var e = this._element;
        e && e.onEnded && !this._onended._binded && (this._onended._binded = !0, e.onEnded(this._onended));
      },
      _unbindEnded: function _unbindEnded() {
        var e = this._element;
        e && e.offEnded && this._onended._binded && (this._onended._binded = !1, e.offEnded && e.offEnded(this._onended));
      },
      getDuration: function getDuration() {
        return r.call(this) || (this._element ? this._element.duration : 0);
      },
      _touchToPlay: function _touchToPlay() {},
      _forceUpdatingState: function _forceUpdatingState() {}
    }));
  }, {}],
  5: [function (e, t, n) {
    "use strict";

    cc && cc.audioEngine && (cc.audioEngine._maxAudioInstance = 10);
  }, {}],
  6: [function (e, t, n) {
    "use strict";

    var r = cc.internal.inputManager,
      o = window.__globalAdapter;
    Object.assign(r, {
      setAccelerometerEnabled: function setAccelerometerEnabled(e) {
        var t = cc.director.getScheduler();
        t.enableForTarget(this), e ? (this._registerAccelerometerEvent(), t.scheduleUpdate(this)) : (this._unregisterAccelerometerEvent(), t.unscheduleUpdate(this));
      },
      _registerAccelerometerEvent: function _registerAccelerometerEvent() {
        this._accelCurTime = 0;
        var t = this;
        this._acceleration = new cc.Acceleration(), o.startAccelerometer(function (e) {
          t._acceleration.x = e.x, t._acceleration.y = e.y, t._acceleration.z = e.y;
        });
      },
      _unregisterAccelerometerEvent: function _unregisterAccelerometerEvent() {
        this._accelCurTime = 0, o.stopAccelerometer();
      }
    });
  }, {}],
  7: [function (e, t, n) {
    "use strict";

    function r() {
      s.call(this), this._eventListeners = {
        onKeyboardInput: null,
        onKeyboardConfirm: null,
        onKeyboardComplete: null
      };
    }
    var o, i, a, c, u, s;
    cc && cc.EditBox && (o = cc.EditBox, i = cc.js, a = o.KeyboardReturnType, u = c = null, s = o._ImplClass, i.extend(r, s), o._ImplClass = r, Object.assign(r.prototype, {
      init: function init(e) {
        e ? this._delegate = e : cc.error("EditBox init failed");
      },
      beginEditing: function beginEditing() {
        var t = this;
        this._editing || this._ensureKeyboardHide(function () {
          var e = t._delegate;
          t._showKeyboard(), t._registerKeyboardEvent(), t._editing = !0, u = t, e.editBoxEditingDidBegan();
        });
      },
      endEditing: function endEditing() {
        this._hideKeyboard();
        var e = this._eventListeners;
        e.onKeyboardComplete && e.onKeyboardComplete();
      },
      _registerKeyboardEvent: function _registerKeyboardEvent() {
        var n = this,
          r = this._delegate,
          e = this._eventListeners;
        e.onKeyboardInput = function (e) {
          r._string !== e.value && r.editBoxTextChanged(e.value);
        }, e.onKeyboardConfirm = function (e) {
          r.editBoxEditingReturn();
          var t = n._eventListeners;
          t.onKeyboardComplete && t.onKeyboardComplete();
        }, e.onKeyboardComplete = function () {
          n._editing = !1, u = null, n._unregisterKeyboardEvent(), r.editBoxEditingDidEnded();
        }, __globalAdapter.onKeyboardInput(e.onKeyboardInput), __globalAdapter.onKeyboardConfirm(e.onKeyboardConfirm), __globalAdapter.onKeyboardComplete(e.onKeyboardComplete);
      },
      _unregisterKeyboardEvent: function _unregisterKeyboardEvent() {
        var e = this._eventListeners;
        e.onKeyboardInput && (__globalAdapter.offKeyboardInput(e.onKeyboardInput), e.onKeyboardInput = null), e.onKeyboardConfirm && (__globalAdapter.offKeyboardConfirm(e.onKeyboardConfirm), e.onKeyboardConfirm = null), e.onKeyboardComplete && (__globalAdapter.offKeyboardComplete(e.onKeyboardComplete), e.onKeyboardComplete = null);
      },
      _otherEditing: function _otherEditing() {
        return !!u && u !== this && u._editing;
      },
      _ensureKeyboardHide: function _ensureKeyboardHide(e) {
        var t = this._otherEditing();
        if (!t && !c) return e();
        c && clearTimeout(c), t && u.endEditing(), c = setTimeout(function () {
          c = null, e();
        }, 600);
      },
      _showKeyboard: function _showKeyboard() {
        var e = this._delegate,
          t = e.inputMode === o.InputMode.ANY,
          n = e.maxLength < 0 ? 65535 : e.maxLength;
        __globalAdapter.showKeyboard({
          defaultValue: e._string,
          maxLength: n,
          multiple: t,
          confirmHold: !1,
          confirmType: function (e) {
            switch (e) {
              case a.DEFAULT:
              case a.DONE:
                return "done";
              case a.SEND:
                return "send";
              case a.SEARCH:
                return "search";
              case a.GO:
                return "go";
              case a.NEXT:
                return "next";
            }
            return "done";
          }(e.returnType),
          success: function success(e) {},
          fail: function fail(e) {
            cc.warn(e.errMsg);
          }
        });
      },
      _hideKeyboard: function _hideKeyboard() {
        __globalAdapter.hideKeyboard({
          success: function success(e) {},
          fail: function fail(e) {
            cc.warn(e.errMsg);
          }
        });
      }
    }));
  }, {}],
  8: [function (e, t, n) {
    "use strict";

    var r = cc.internal.inputManager,
      o = cc.renderer,
      i = cc.game,
      a = cc.dynamicAtlasManager,
      c = i.run;
    Object.assign(i, {
      _banRunningMainLoop: __globalAdapter.isSubContext,
      _firstSceneLaunched: !1,
      run: function run() {
        var e = this;
        cc.director.once(cc.Director.EVENT_AFTER_SCENE_LAUNCH, function () {
          e._firstSceneLaunched = !0;
        }), c.apply(this, arguments);
      },
      setFrameRate: function setFrameRate(e) {
        this.config.frameRate = e, __globalAdapter.setPreferredFramesPerSecond ? __globalAdapter.setPreferredFramesPerSecond(e) : (this._intervalId && window.cancelAnimFrame(this._intervalId), this._intervalId = 0, this._paused = !0, this._setAnimFrame(), this._runMainLoop());
      },
      _runMainLoop: function _runMainLoop() {
        var e, _t, n, r, o, i;
        this._banRunningMainLoop || (n = (e = this).config, r = cc.director, o = !0, i = n.frameRate, cc.debug.setDisplayStats(n.showFPS), _t = function t() {
          e._paused || (e._intervalId = window.requestAnimFrame(_t), 30 === i && !__globalAdapter.setPreferredFramesPerSecond && (o = !o) || r.mainLoop());
        }, e._intervalId = window.requestAnimFrame(_t), e._paused = !1);
      },
      _initRenderer: function _initRenderer() {
        var e, t;
        this._rendererInitialized || ((t = cc.sys).platform === t.TAOBAO ? this.frame = this.container = window.document.createElement("DIV") : this.frame = this.container = document.createElement("DIV"), e = __globalAdapter.isSubContext ? window.sharedCanvas || __globalAdapter.getSharedCanvas() : t.platform === t.TAOBAO ? window.canvas : canvas, this.canvas = e, this._determineRenderType(), this.renderType === this.RENDER_TYPE_WEBGL && (t = {
          stencil: !0,
          antialias: cc.macro.ENABLE_WEBGL_ANTIALIAS,
          alpha: cc.macro.ENABLE_TRANSPARENT_CANVAS,
          preserveDrawingBuffer: !1
        }, o.initWebGL(e, t), this._renderContext = o.device._gl, !cc.macro.CLEANUP_IMAGE_CACHE && a && (a.enabled = !0)), this._renderContext || (this.renderType = this.RENDER_TYPE_CANVAS, o.initCanvas(e), this._renderContext = o.device._ctx), this._rendererInitialized = !0);
      },
      _initEvents: function _initEvents() {
        this.config.registerSystemEvent && r.registerSystemEvent(this.canvas);
        var t = !1;
        __globalAdapter.onAudioInterruptionEnd && __globalAdapter.onAudioInterruptionEnd(function () {
          cc.audioEngine && cc.audioEngine._restore();
        }), __globalAdapter.onAudioInterruptionBegin && __globalAdapter.onAudioInterruptionBegin(function () {
          cc.audioEngine && cc.audioEngine._break();
        }), __globalAdapter.onShow && __globalAdapter.onShow(function (e) {
          t && (t = !1, i.renderType === i.RENDER_TYPE_WEBGL && i._renderContext.finish(), i.emit(i.EVENT_SHOW, e));
        }), __globalAdapter.onHide && __globalAdapter.onHide(function () {
          t || (t = !0, i.emit(i.EVENT_HIDE));
        }), this.on(i.EVENT_HIDE, function () {
          i.pause();
        }), this.on(i.EVENT_SHOW, function () {
          i.resume();
        });
      },
      end: function end() {}
    });
  }, {}],
  9: [function (e, t, n) {
    "use strict";

    var r = cc.internal.inputManager,
      o = {
        left: 0,
        top: 0,
        width: window.innerWidth,
        height: window.innerHeight
      };
    r && Object.assign(r, {
      _updateCanvasBoundingRect: function _updateCanvasBoundingRect() {},
      registerSystemEvent: function registerSystemEvent(e) {
        if (!this._isRegisterEvent) {
          this._glView = cc.view;
          var t,
            n = this,
            r = {
              onTouchStart: this.handleTouchesBegin,
              onTouchMove: this.handleTouchesMove,
              onTouchEnd: this.handleTouchesEnd,
              onTouchCancel: this.handleTouchesCancel
            };
          for (t in r) !function (e) {
            var t = r[e];
            __globalAdapter[e](function (e) {
              e.changedTouches && t.call(n, n.getTouchesByEvent(e, o));
            });
          }(t);
          this._isRegisterEvent = !0;
        }
      }
    });
  }, {}],
  10: [function (e, t, n) {
    "use strict";

    Object.assign(cc.screen, {
      autoFullScreen: function autoFullScreen(e, t) {}
    });
  }, {}],
  11: [function (e, t, n) {
    "use strict";

    var r = cc.Texture2D;
    r && Object.assign(r.prototype, {
      initWithElement: function initWithElement(e) {
        e && (this._image = e, this.handleLoadedTexture());
      }
    });
  }, {}],
  12: [function (e, t, n) {
    "use strict";

    t.exports = function (e, t) {
      var n = (t = t || __globalAdapter.getSystemInfoSync()).language || "",
        r = t.system || "iOS",
        o = t.platform || "iOS";
      e.isNative = !1, e.isBrowser = !1, e.isMobile = !0, e.language = n.substr(0, 2), e.languageCode = n.toLowerCase(), "android" === (o = o.toLowerCase()) ? e.os = e.OS_ANDROID : "ios" === o && (e.os = e.OS_IOS);
      var r = r.toLowerCase(),
        o = /[\d\.]+/.exec(r = "android p" === r ? "android p 9.0" : r);
      e.osVersion = o ? o[0] : r, e.osMainVersion = parseInt(e.osVersion), e.browserType = null, e.browserVersion = null, o = t.windowWidth, r = t.windowHeight, t = t.pixelRatio || 1, e.windowPixelResolution = {
        width: t * o,
        height: t * r
      }, e.localStorage = window.localStorage, t = !__globalAdapter.isSubContext, r = !1;
      try {
        r = document.createElement("canvas").toDataURL("image/webp").startsWith("data:image/webp");
      } catch (e) {}
      e.capabilities = {
        canvas: !0,
        opengl: !!t,
        webp: r
      }, e.__audioSupport = {
        ONLY_ONE: !1,
        WEB_AUDIO: !1,
        DELAY_CREATE_CTX: !1,
        format: [".mp3"]
      };
    };
  }, {}],
  13: [function (e, t, n) {
    "use strict";

    t.exports = function (e) {
      e._setupContainer = function (e, t, n) {
        var r = e._devicePixelRatio = 1;
        e.isRetinaEnabled() && (r = e._devicePixelRatio = Math.min(e._maxPixelRatio, window.devicePixelRatio || 1)), __globalAdapter.isSubContext || (n *= r, (e = cc.game.canvas).width === (t *= r) && e.height === n || (e.width = t, e.height = n));
      };
    };
  }, {}],
  14: [function (e, t, n) {
    "use strict";

    t.exports = function (e) {
      Object.assign(e, {
        _adjustViewportMeta: function _adjustViewportMeta() {},
        setRealPixelResolution: function setRealPixelResolution(e, t, n) {
          this.setDesignResolutionSize(e, t, n);
        },
        enableAutoFullScreen: function enableAutoFullScreen(e) {
          cc.warn("cc.view.enableAutoFullScreen() is not supported on minigame platform.");
        },
        isAutoFullScreenEnabled: function isAutoFullScreenEnabled() {
          return !1;
        },
        setCanvasSize: function setCanvasSize() {
          cc.warn("cc.view.setCanvasSize() is not supported on minigame platform.");
        },
        setFrameSize: function setFrameSize() {
          cc.warn("frame size is readonly on minigame platform.");
        },
        _initFrameSize: function _initFrameSize() {
          var e,
            t = this._frameSize;
          __globalAdapter.isSubContext ? (e = window.sharedCanvas || __globalAdapter.getSharedCanvas(), t.width = e.width, t.height = e.height) : (t.width = window.innerWidth, t.height = window.innerHeight);
        }
      });
    };
  }, {}],
  15: [function (e, t, n) {
    "use strict";

    var r = window.__globalAdapter;
    Object.assign(r, {
      adaptSys: e("./BaseSystemInfo"),
      adaptView: e("./View"),
      adaptContainerStrategy: e("./ContainerStrategy")
    });
  }, {
    "./BaseSystemInfo": 12,
    "./ContainerStrategy": 13,
    "./View": 14
  }],
  16: [function (e, t, n) {
    "use strict";

    e("./Audio"), e("./AudioEngine"), e("./DeviceMotionEvent"), e("./Editbox"), e("./Game"), e("./InputManager"), e("./AssetManager"), e("./Screen"), e("./Texture2D"), e("./misc");
  }, {
    "./AssetManager": 3,
    "./Audio": 4,
    "./AudioEngine": 5,
    "./DeviceMotionEvent": 6,
    "./Editbox": 7,
    "./Game": 8,
    "./InputManager": 9,
    "./Screen": 10,
    "./Texture2D": 11,
    "./misc": 17
  }],
  17: [function (e, t, n) {
    "use strict";

    cc.macro.DOWNLOAD_MAX_CONCURRENT = 10;
  }, {}],
  18: [function (e, t, n) {
    "use strict";

    t.exports = {
      cloneMethod: function cloneMethod(e, t, n, r) {
        t[n] && (e[r = r || n] = t[n].bind(t));
      }
    };
  }, {}],
  19: [function (e, t, n) {
    "use strict";

    function r(e) {
      this.options = e || {
        locator: {}
      };
    }
    function s() {
      this.cdata = !1;
    }
    function l(e, t) {
      t.lineNumber = e.lineNumber, t.columnNumber = e.columnNumber;
    }
    function f(e) {
      if (e) return "\n@" + (e.systemId || "") + "#[line:" + e.lineNumber + ",col:" + e.columnNumber + "]";
    }
    function o(e, t, n) {
      return "string" == typeof e ? e.substr(t, n) : e.length >= t + n || t ? new java.lang.String(e, t, n) + "" : e;
    }
    function d(e, t) {
      (e.currentElement || e.doc).appendChild(t);
    }
    r.prototype.parseFromString = function (e, t) {
      var n = this.options,
        r = new h(),
        o = n.domBuilder || new s(),
        i = n.errorHandler,
        a = n.locator,
        c = n.xmlns || {},
        u = /\/x?html?$/.test(t),
        t = u ? p.entityMap : {
          lt: "<",
          gt: ">",
          amp: "&",
          quot: '"',
          apos: "'"
        };
      return a && o.setDocumentLocator(a), r.errorHandler = function (r, e, o) {
        if (!r) {
          if (e instanceof s) return e;
          r = e;
        }
        var i = {},
          a = r instanceof Function;
        function t(t) {
          var n = r[t];
          !n && a && (n = 2 == r.length ? function (e) {
            r(t, e);
          } : r), i[t] = n ? function (e) {
            n("[xmldom " + t + "]\t" + e + f(o));
          } : function () {};
        }
        return o = o || {}, t("warning"), t("error"), t("fatalError"), i;
      }(i, o, a), r.domBuilder = n.domBuilder || o, u && (c[""] = "http://www.w3.org/1999/xhtml"), c.xml = c.xml || "http://www.w3.org/XML/1998/namespace", e ? r.parse(e, c, t) : r.errorHandler.error("invalid doc source"), o.doc;
    }, s.prototype = {
      startDocument: function startDocument() {
        this.doc = new i().createDocument(null, null, null), this.locator && (this.doc.documentURI = this.locator.systemId);
      },
      startElement: function startElement(e, t, n, r) {
        var o = this.doc,
          i = o.createElementNS(e, n || t),
          a = r.length;
        d(this, i), this.currentElement = i, this.locator && l(this.locator, i);
        for (var c = 0; c < a; c++) {
          var e = r.getURI(c),
            u = r.getValue(c),
            n = r.getQName(c),
            s = o.createAttributeNS(e, n);
          this.locator && l(r.getLocator(c), s), s.value = s.nodeValue = u, i.setAttributeNode(s);
        }
      },
      endElement: function endElement(e, t, n) {
        var r = this.currentElement;
        r.tagName;
        this.currentElement = r.parentNode;
      },
      startPrefixMapping: function startPrefixMapping(e, t) {},
      endPrefixMapping: function endPrefixMapping(e) {},
      processingInstruction: function processingInstruction(e, t) {
        t = this.doc.createProcessingInstruction(e, t);
        this.locator && l(this.locator, t), d(this, t);
      },
      ignorableWhitespace: function ignorableWhitespace(e, t, n) {},
      characters: function characters(e, t, n) {
        var r;
        (e = o.apply(this, arguments)) && (r = this.cdata ? this.doc.createCDATASection(e) : this.doc.createTextNode(e), this.currentElement ? this.currentElement.appendChild(r) : /^\s*$/.test(e) && this.doc.appendChild(r), this.locator && l(this.locator, r));
      },
      skippedEntity: function skippedEntity(e) {},
      endDocument: function endDocument() {
        this.doc.normalize();
      },
      setDocumentLocator: function setDocumentLocator(e) {
        (this.locator = e) && (e.lineNumber = 0);
      },
      comment: function comment(e, t, n) {
        e = o.apply(this, arguments);
        e = this.doc.createComment(e);
        this.locator && l(this.locator, e), d(this, e);
      },
      startCDATA: function startCDATA() {
        this.cdata = !0;
      },
      endCDATA: function endCDATA() {
        this.cdata = !1;
      },
      startDTD: function startDTD(e, t, n) {
        var r = this.doc.implementation;
        r && r.createDocumentType && (n = r.createDocumentType(e, t, n), this.locator && l(this.locator, n), d(this, n));
      },
      warning: function warning(e) {
        console.warn("[xmldom warning]\t" + e, f(this.locator));
      },
      error: function error(e) {
        console.error("[xmldom error]\t" + e, f(this.locator));
      },
      fatalError: function fatalError(e) {
        throw console.error("[xmldom fatalError]\t" + e, f(this.locator)), e;
      }
    }, "endDTD,startEntity,endEntity,attributeDecl,elementDecl,externalEntityDecl,internalEntityDecl,resolveEntity,getExternalSubset,notationDecl,unparsedEntityDecl".replace(/\w+/g, function (e) {
      s.prototype[e] = function () {
        return null;
      };
    });
    var p = e("./entities"),
      h = e("./sax").XMLReader,
      i = n.DOMImplementation = e("./dom").DOMImplementation;
    n.XMLSerializer = e("./dom").XMLSerializer, n.DOMParser = r;
  }, {
    "./dom": 20,
    "./entities": 21,
    "./sax": 22
  }],
  20: [function (e, t, n) {
    "use strict";

    function d(e) {
      return (d = "function" == typeof Symbol && "symbol" == _typeof2(Symbol.iterator) ? function (e) {
        return _typeof2(e);
      } : function (e) {
        return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : _typeof2(e);
      })(e);
    }
    function r(e, t) {
      for (var n in e) t[n] = e[n];
    }
    function o(e, t) {
      var n = e.prototype;
      if (!(n instanceof t)) {
        var r,
          o = function o() {};
        for (r in o.prototype = t.prototype, o = new o(), n) o[r] = n[r];
        e.prototype = n = o;
      }
      n.constructor != e && ("function" != typeof e && console.error("unknow Class:" + e), n.constructor = e);
    }
    var i,
      a = {},
      c = (a.ELEMENT_NODE = 1, a.ATTRIBUTE_NODE = 2, a.TEXT_NODE = 3, a.CDATA_SECTION_NODE = 4, a.ENTITY_REFERENCE_NODE = 5, a.ENTITY_NODE = 6, a.PROCESSING_INSTRUCTION_NODE = 7, a.COMMENT_NODE = 8, a.DOCUMENT_NODE = 9, a.DOCUMENT_TYPE_NODE = 10, a.DOCUMENT_FRAGMENT_NODE = 11, a.NOTATION_NODE = 12, {}),
      u = {};
    c.INDEX_SIZE_ERR = (u[1] = "Index size error", 1), c.DOMSTRING_SIZE_ERR = (u[2] = "DOMString size error", 2), c.HIERARCHY_REQUEST_ERR = (u[3] = "Hierarchy request error", 3), c.WRONG_DOCUMENT_ERR = (u[4] = "Wrong document", 4), c.INVALID_CHARACTER_ERR = (u[5] = "Invalid character", 5), c.NO_DATA_ALLOWED_ERR = (u[6] = "No data allowed", 6), c.NO_MODIFICATION_ALLOWED_ERR = (u[7] = "No modification allowed", 7), c.NOT_FOUND_ERR = (u[8] = "Not found", 8), c.NOT_SUPPORTED_ERR = (u[9] = "Not supported", 9), c.INUSE_ATTRIBUTE_ERR = (u[10] = "Attribute in use", 10), c.INVALID_STATE_ERR = (u[11] = "Invalid state", 11), c.SYNTAX_ERR = (u[12] = "Syntax error", 12), c.INVALID_MODIFICATION_ERR = (u[13] = "Invalid modification", 13), c.NAMESPACE_ERR = (u[14] = "Invalid namespace", 14), c.INVALID_ACCESS_ERR = (u[15] = "Invalid access", 15);
    function s(e, t) {
      var n;
      return t instanceof Error ? n = t : (n = this, Error.call(this, u[e]), this.message = u[e], Error.captureStackTrace && Error.captureStackTrace(this, s)), n.code = e, t && (this.message = this.message + ": " + t), n;
    }
    function p() {}
    function l(e, t) {
      this._node = e, this._refresh = t, f(this);
    }
    function f(e) {
      var t = e._node._inc || e._node.ownerDocument._inc;
      if (e._inc != t) {
        var n,
          r = e._refresh(e._node);
        for (n in W(e, "length", r.length), r) e[n] = r[n];
        e._inc = t;
      }
    }
    function h() {}
    function m(e, t) {
      for (var n = e.length; n--;) if (e[n] === t) return n;
    }
    function y(e, t, n, r) {
      r ? t[m(t, r)] = n : t[t.length++] = n, !e || (t = (n.ownerElement = e).ownerDocument) && (r && x(t, e, r), e = e, n = n, (t = t) && t._inc++, "http://www.w3.org/2000/xmlns/" == n.namespaceURI && (e._nsMap[n.prefix ? n.localName : ""] = n.value));
    }
    function g(e, t, n) {
      var r = m(t, n);
      if (!(0 <= r)) throw s(8, new Error(e.tagName + "@" + n));
      for (var o, i = t.length - 1; r < i;) t[r] = t[++r];
      t.length = i, !e || (o = e.ownerDocument) && (x(o, e, n), n.ownerElement = null);
    }
    function v(e) {
      if (this._features = {}, e) for (var t in e) this._features = e[t];
    }
    function b() {}
    function w(e) {
      return ("<" == e ? "&lt;" : ">" == e && "&gt;") || "&" == e && "&amp;" || '"' == e && "&quot;" || "&#" + e.charCodeAt() + ";";
    }
    function _(e, t) {
      if (t(e)) return 1;
      if (e = e.firstChild) do {
        if (_(e, t)) return 1;
      } while (e = e.nextSibling);
    }
    function E() {}
    function x(e, t, n) {
      e && e._inc++, "http://www.w3.org/2000/xmlns/" == n.namespaceURI && delete t._nsMap[n.prefix ? n.localName : ""];
    }
    function S(e, t, n) {
      if (e && e._inc) {
        e._inc++;
        var r = t.childNodes;
        if (n) r[r.length++] = n;else {
          for (var o = t.firstChild, i = 0; o;) o = (r[i++] = o).nextSibling;
          r.length = i;
        }
      }
    }
    function O(e, t) {
      var n = t.previousSibling,
        r = t.nextSibling;
      return n ? n.nextSibling = r : e.firstChild = r, r ? r.previousSibling = n : e.lastChild = n, S(e.ownerDocument, e), t;
    }
    function T(e, t, n) {
      var r = t.parentNode;
      if (r && r.removeChild(t), 11 === t.nodeType) {
        var o = t.firstChild;
        if (null == o) return t;
        var i = t.lastChild;
      } else o = i = t;
      r = n ? n.previousSibling : e.lastChild;
      for (o.previousSibling = r, i.nextSibling = n, r ? r.nextSibling = o : e.firstChild = o, null == n ? e.lastChild = i : n.previousSibling = i; o.parentNode = e, o !== i && (o = o.nextSibling););
      return S(e.ownerDocument || e, e), 11 == t.nodeType && (t.firstChild = t.lastChild = null), t;
    }
    function N() {
      this._nsMap = {};
    }
    function M() {}
    function A() {}
    function C() {}
    function P() {}
    function D() {}
    function I() {}
    function j() {}
    function R() {}
    function L() {}
    function k() {}
    function F() {}
    function H() {}
    function B(e, t) {
      var n,
        r = [],
        o = 9 == this.nodeType && this.documentElement || this,
        i = o.prefix,
        a = o.namespaceURI;
      return V(this, r, e, t, n = a && null == i && null == (i = o.lookupPrefix(a)) ? [{
        namespace: a,
        prefix: null
      }] : n), r.join("");
    }
    function U(e, t, n) {
      var r = e.prefix || "",
        o = e.namespaceURI;
      if ((r || o) && ("xml" !== r || "http://www.w3.org/XML/1998/namespace" !== o) && "http://www.w3.org/2000/xmlns/" != o) {
        for (var i = n.length; i--;) {
          var a = n[i];
          if (a.prefix == r) return a.namespace != o;
        }
        return 1;
      }
    }
    function V(e, t, n, r, o) {
      if (r) {
        if (!(e = r(e))) return;
        if ("string" == typeof e) return void t.push(e);
      }
      switch (e.nodeType) {
        case 1:
          o = o || [];
          var i = e.attributes,
            a = i.length,
            c = e.firstChild,
            u = e.tagName;
          n = "http://www.w3.org/1999/xhtml" === e.namespaceURI || n, t.push("<", u);
          for (var s = 0; s < a; s++) "xmlns" == (l = i.item(s)).prefix ? o.push({
            prefix: l.localName,
            namespace: l.value
          }) : "xmlns" == l.nodeName && o.push({
            prefix: "",
            namespace: l.value
          });
          for (var l, f, d, s = 0; s < a; s++) U(l = i.item(s), 0, o) && (f = l.prefix || "", d = l.namespaceURI, t.push(f ? " xmlns:" + f : " xmlns", '="', d, '"'), o.push({
            prefix: f,
            namespace: d
          })), V(l, t, n, r, o);
          if (U(e, 0, o) && (f = e.prefix || "", d = e.namespaceURI, t.push(f ? " xmlns:" + f : " xmlns", '="', d, '"'), o.push({
            prefix: f,
            namespace: d
          })), c || n && !/^(?:meta|link|img|br|hr|input)$/i.test(u)) {
            if (t.push(">"), n && /^script$/i.test(u)) for (; c;) c.data ? t.push(c.data) : V(c, t, n, r, o), c = c.nextSibling;else for (; c;) V(c, t, n, r, o), c = c.nextSibling;
            t.push("</", u, ">");
          } else t.push("/>");
          return;
        case 9:
        case 11:
          for (c = e.firstChild; c;) V(c, t, n, r, o), c = c.nextSibling;
          return;
        case 2:
          return t.push(" ", e.name, '="', e.value.replace(/[<&"]/g, w), '"');
        case 3:
          return t.push(e.data.replace(/[<&]/g, w));
        case 4:
          return t.push("<![CDATA[", e.data, "]]>");
        case 8:
          return t.push("\x3c!--", e.data, "--\x3e");
        case 10:
          var p = e.publicId,
            u = e.systemId;
          return t.push("<!DOCTYPE ", e.name), void (p ? (t.push(' PUBLIC "', p), u && "." != u && t.push('" "', u), t.push('">')) : u && "." != u ? t.push(' SYSTEM "', u, '">') : ((u = e.internalSubset) && t.push(" [", u, "]"), t.push(">")));
        case 7:
          return t.push("<?", e.target, " ", e.data, "?>");
        case 5:
          return t.push("&", e.nodeName, ";");
        default:
          t.push("??", e.nodeName);
      }
    }
    function W(e, t, n) {
      e[t] = n;
    }
    s.prototype = Error.prototype, r(c, s), p.prototype = {
      length: 0,
      item: function item(e) {
        return this[e] || null;
      },
      toString: function toString(e, t) {
        for (var n = [], r = 0; r < this.length; r++) V(this[r], n, e, t);
        return n.join("");
      }
    }, l.prototype.item = function (e) {
      return f(this), this[e];
    }, o(l, p), h.prototype = {
      length: 0,
      item: p.prototype.item,
      getNamedItem: function getNamedItem(e) {
        for (var t = this.length; t--;) {
          var n = this[t];
          if (n.nodeName == e) return n;
        }
      },
      setNamedItem: function setNamedItem(e) {
        var t = e.ownerElement;
        if (t && t != this._ownerElement) throw new s(10);
        t = this.getNamedItem(e.nodeName);
        return y(this._ownerElement, this, e, t), t;
      },
      setNamedItemNS: function setNamedItemNS(e) {
        var t = e.ownerElement;
        if (t && t != this._ownerElement) throw new s(10);
        return t = this.getNamedItemNS(e.namespaceURI, e.localName), y(this._ownerElement, this, e, t), t;
      },
      removeNamedItem: function removeNamedItem(e) {
        e = this.getNamedItem(e);
        return g(this._ownerElement, this, e), e;
      },
      removeNamedItemNS: function removeNamedItemNS(e, t) {
        t = this.getNamedItemNS(e, t);
        return g(this._ownerElement, this, t), t;
      },
      getNamedItemNS: function getNamedItemNS(e, t) {
        for (var n = this.length; n--;) {
          var r = this[n];
          if (r.localName == t && r.namespaceURI == e) return r;
        }
        return null;
      }
    }, v.prototype = {
      hasFeature: function hasFeature(e, t) {
        e = this._features[e.toLowerCase()];
        return !(!e || t && !(t in e));
      },
      createDocument: function createDocument(e, t, n) {
        var r = new E();
        return r.implementation = this, r.childNodes = new p(), (r.doctype = n) && r.appendChild(n), t && (t = r.createElementNS(e, t), r.appendChild(t)), r;
      },
      createDocumentType: function createDocumentType(e, t, n) {
        var r = new I();
        return r.name = e, r.nodeName = e, r.publicId = t, r.systemId = n, r;
      }
    }, b.prototype = {
      firstChild: null,
      lastChild: null,
      previousSibling: null,
      nextSibling: null,
      attributes: null,
      parentNode: null,
      childNodes: null,
      ownerDocument: null,
      nodeValue: null,
      namespaceURI: null,
      prefix: null,
      localName: null,
      insertBefore: function insertBefore(e, t) {
        return T(this, e, t);
      },
      replaceChild: function replaceChild(e, t) {
        this.insertBefore(e, t), t && this.removeChild(t);
      },
      removeChild: function removeChild(e) {
        return O(this, e);
      },
      appendChild: function appendChild(e) {
        return this.insertBefore(e, null);
      },
      hasChildNodes: function hasChildNodes() {
        return null != this.firstChild;
      },
      cloneNode: function cloneNode(e) {
        return function e(t, n, r) {
          var o = new n.constructor();
          for (var i in n) {
            var a = n[i];
            "object" != d(a) && a != o[i] && (o[i] = a);
          }
          n.childNodes && (o.childNodes = new p());
          o.ownerDocument = t;
          switch (o.nodeType) {
            case 1:
              var c = n.attributes,
                u = o.attributes = new h(),
                s = c.length;
              u._ownerElement = o;
              for (var l = 0; l < s; l++) o.setAttributeNode(e(t, c.item(l), !0));
              break;
            case 2:
              r = !0;
          }
          if (r) for (var f = n.firstChild; f;) o.appendChild(e(t, f, r)), f = f.nextSibling;
          return o;
        }(this.ownerDocument || this, this, e);
      },
      normalize: function normalize() {
        for (var e = this.firstChild; e;) {
          var t = e.nextSibling;
          t && 3 == t.nodeType && 3 == e.nodeType ? (this.removeChild(t), e.appendData(t.data)) : (e.normalize(), e = t);
        }
      },
      isSupported: function isSupported(e, t) {
        return this.ownerDocument.implementation.hasFeature(e, t);
      },
      hasAttributes: function hasAttributes() {
        return 0 < this.attributes.length;
      },
      lookupPrefix: function lookupPrefix(e) {
        for (var t = this; t;) {
          var n = t._nsMap;
          if (n) for (var r in n) if (n[r] == e) return r;
          t = 2 == t.nodeType ? t.ownerDocument : t.parentNode;
        }
        return null;
      },
      lookupNamespaceURI: function lookupNamespaceURI(e) {
        for (var t = this; t;) {
          var n = t._nsMap;
          if (n && e in n) return n[e];
          t = 2 == t.nodeType ? t.ownerDocument : t.parentNode;
        }
        return null;
      },
      isDefaultNamespace: function isDefaultNamespace(e) {
        return null == this.lookupPrefix(e);
      }
    }, r(a, b), r(a, b.prototype), E.prototype = {
      nodeName: "#document",
      nodeType: 9,
      doctype: null,
      documentElement: null,
      _inc: 1,
      insertBefore: function insertBefore(e, t) {
        if (11 != e.nodeType) return null == this.documentElement && 1 == e.nodeType && (this.documentElement = e), T(this, e, t), e.ownerDocument = this, e;
        for (var n = e.firstChild; n;) {
          var r = n.nextSibling;
          this.insertBefore(n, t), n = r;
        }
        return e;
      },
      removeChild: function removeChild(e) {
        return this.documentElement == e && (this.documentElement = null), O(this, e);
      },
      importNode: function importNode(e, t) {
        return function e(t, n, r) {
          var o;
          switch (n.nodeType) {
            case 1:
              (o = n.cloneNode(!1)).ownerDocument = t;
            case 11:
              break;
            case 2:
              r = !0;
          }
          o = o || n.cloneNode(!1);
          o.ownerDocument = t;
          o.parentNode = null;
          if (r) for (var i = n.firstChild; i;) o.appendChild(e(t, i, r)), i = i.nextSibling;
          return o;
        }(this, e, t);
      },
      getElementById: function getElementById(t) {
        var n = null;
        return _(this.documentElement, function (e) {
          if (1 == e.nodeType && e.getAttribute("id") == t) return n = e, !0;
        }), n;
      },
      createElement: function createElement(e) {
        var t = new N();
        return t.ownerDocument = this, t.nodeName = e, t.tagName = e, t.childNodes = new p(), (t.attributes = new h())._ownerElement = t;
      },
      createDocumentFragment: function createDocumentFragment() {
        var e = new k();
        return e.ownerDocument = this, e.childNodes = new p(), e;
      },
      createTextNode: function createTextNode(e) {
        var t = new C();
        return t.ownerDocument = this, t.appendData(e), t;
      },
      createComment: function createComment(e) {
        var t = new P();
        return t.ownerDocument = this, t.appendData(e), t;
      },
      createCDATASection: function createCDATASection(e) {
        var t = new D();
        return t.ownerDocument = this, t.appendData(e), t;
      },
      createProcessingInstruction: function createProcessingInstruction(e, t) {
        var n = new F();
        return n.ownerDocument = this, n.tagName = n.target = e, n.nodeValue = n.data = t, n;
      },
      createAttribute: function createAttribute(e) {
        var t = new M();
        return t.ownerDocument = this, t.name = e, t.nodeName = e, t.localName = e, t.specified = !0, t;
      },
      createEntityReference: function createEntityReference(e) {
        var t = new L();
        return t.ownerDocument = this, t.nodeName = e, t;
      },
      createElementNS: function createElementNS(e, t) {
        var n = new N(),
          r = t.split(":"),
          o = n.attributes = new h();
        return n.childNodes = new p(), n.ownerDocument = this, n.nodeName = t, n.tagName = t, n.namespaceURI = e, 2 == r.length ? (n.prefix = r[0], n.localName = r[1]) : n.localName = t, o._ownerElement = n;
      },
      createAttributeNS: function createAttributeNS(e, t) {
        var n = new M(),
          r = t.split(":");
        return n.ownerDocument = this, n.nodeName = t, n.name = t, n.namespaceURI = e, n.specified = !0, 2 == r.length ? (n.prefix = r[0], n.localName = r[1]) : n.localName = t, n;
      }
    }, o(E, b), E.prototype.getElementsByTagName = (N.prototype = {
      nodeType: 1,
      hasAttribute: function hasAttribute(e) {
        return null != this.getAttributeNode(e);
      },
      getAttribute: function getAttribute(e) {
        e = this.getAttributeNode(e);
        return e && e.value || "";
      },
      getAttributeNode: function getAttributeNode(e) {
        return this.attributes.getNamedItem(e);
      },
      setAttribute: function setAttribute(e, t) {
        e = this.ownerDocument.createAttribute(e);
        e.value = e.nodeValue = "" + t, this.setAttributeNode(e);
      },
      removeAttribute: function removeAttribute(e) {
        e = this.getAttributeNode(e);
        e && this.removeAttributeNode(e);
      },
      appendChild: function appendChild(e) {
        return 11 === e.nodeType ? this.insertBefore(e, null) : function (e, t) {
          var n = t.parentNode;
          n && (r = e.lastChild, n.removeChild(t), r = e.lastChild);
          var r = e.lastChild;
          return t.parentNode = e, t.previousSibling = r, t.nextSibling = null, r ? r.nextSibling = t : e.firstChild = t, e.lastChild = t, S(e.ownerDocument, e, t), t;
        }(this, e);
      },
      setAttributeNode: function setAttributeNode(e) {
        return this.attributes.setNamedItem(e);
      },
      setAttributeNodeNS: function setAttributeNodeNS(e) {
        return this.attributes.setNamedItemNS(e);
      },
      removeAttributeNode: function removeAttributeNode(e) {
        return this.attributes.removeNamedItem(e.nodeName);
      },
      removeAttributeNS: function removeAttributeNS(e, t) {
        t = this.getAttributeNodeNS(e, t);
        t && this.removeAttributeNode(t);
      },
      hasAttributeNS: function hasAttributeNS(e, t) {
        return null != this.getAttributeNodeNS(e, t);
      },
      getAttributeNS: function getAttributeNS(e, t) {
        t = this.getAttributeNodeNS(e, t);
        return t && t.value || "";
      },
      setAttributeNS: function setAttributeNS(e, t, n) {
        t = this.ownerDocument.createAttributeNS(e, t);
        t.value = t.nodeValue = "" + n, this.setAttributeNode(t);
      },
      getAttributeNodeNS: function getAttributeNodeNS(e, t) {
        return this.attributes.getNamedItemNS(e, t);
      },
      getElementsByTagName: function getElementsByTagName(r) {
        return new l(this, function (t) {
          var n = [];
          return _(t, function (e) {
            e === t || 1 != e.nodeType || "*" !== r && e.tagName != r || n.push(e);
          }), n;
        });
      },
      getElementsByTagNameNS: function getElementsByTagNameNS(r, o) {
        return new l(this, function (t) {
          var n = [];
          return _(t, function (e) {
            e === t || 1 !== e.nodeType || "*" !== r && e.namespaceURI !== r || "*" !== o && e.localName != o || n.push(e);
          }), n;
        });
      }
    }).getElementsByTagName, E.prototype.getElementsByTagNameNS = N.prototype.getElementsByTagNameNS, o(N, b), M.prototype.nodeType = 2, o(M, b), A.prototype = {
      data: "",
      substringData: function substringData(e, t) {
        return this.data.substring(e, e + t);
      },
      appendData: function appendData(e) {
        e = this.data + e, this.nodeValue = this.data = e, this.length = e.length;
      },
      insertData: function insertData(e, t) {
        this.replaceData(e, 0, t);
      },
      appendChild: function appendChild(e) {
        throw new Error(u[3]);
      },
      deleteData: function deleteData(e, t) {
        this.replaceData(e, t, "");
      },
      replaceData: function replaceData(e, t, n) {
        var r = this.data.substring(0, e),
          t = this.data.substring(e + t);
        this.nodeValue = this.data = n = r + n + t, this.length = n.length;
      }
    }, o(A, b), C.prototype = {
      nodeName: "#text",
      nodeType: 3,
      splitText: function splitText(e) {
        var t = (n = this.data).substring(e),
          n = n.substring(0, e);
        this.data = this.nodeValue = n, this.length = n.length;
        t = this.ownerDocument.createTextNode(t);
        return this.parentNode && this.parentNode.insertBefore(t, this.nextSibling), t;
      }
    }, o(C, A), P.prototype = {
      nodeName: "#comment",
      nodeType: 8
    }, o(P, A), D.prototype = {
      nodeName: "#cdata-section",
      nodeType: 4
    }, o(D, A), I.prototype.nodeType = 10, o(I, b), j.prototype.nodeType = 12, o(j, b), R.prototype.nodeType = 6, o(R, b), L.prototype.nodeType = 5, o(L, b), k.prototype.nodeName = "#document-fragment", k.prototype.nodeType = 11, o(k, b), F.prototype.nodeType = 7, o(F, b), H.prototype.serializeToString = function (e, t, n) {
      return B.call(e, t, n);
    }, b.prototype.toString = B;
    try {
      Object.defineProperty && (i = function e(t) {
        switch (t.nodeType) {
          case 1:
          case 11:
            var n = [];
            for (t = t.firstChild; t;) 7 !== t.nodeType && 8 !== t.nodeType && n.push(e(t)), t = t.nextSibling;
            return n.join("");
          default:
            return t.nodeValue;
        }
      }, Object.defineProperty(l.prototype, "length", {
        get: function get() {
          return f(this), this.$$length;
        }
      }), Object.defineProperty(b.prototype, "textContent", {
        get: function get() {
          return i(this);
        },
        set: function set(e) {
          switch (this.nodeType) {
            case 1:
            case 11:
              for (; this.firstChild;) this.removeChild(this.firstChild);
              (e || String(e)) && this.appendChild(this.ownerDocument.createTextNode(e));
              break;
            default:
              this.data = e, this.value = e, this.nodeValue = e;
          }
        }
      }), W = function W(e, t, n) {
        e["$$" + t] = n;
      });
    } catch (e) {}
    n.DOMImplementation = v, n.XMLSerializer = H;
  }, {}],
  21: [function (e, t, n) {
    "use strict";

    n.entityMap = {
      lt: "<",
      gt: ">",
      amp: "&",
      quot: '"',
      apos: "'",
      Agrave: "À",
      Aacute: "Á",
      Acirc: "Â",
      Atilde: "Ã",
      Auml: "Ä",
      Aring: "Å",
      AElig: "Æ",
      Ccedil: "Ç",
      Egrave: "È",
      Eacute: "É",
      Ecirc: "Ê",
      Euml: "Ë",
      Igrave: "Ì",
      Iacute: "Í",
      Icirc: "Î",
      Iuml: "Ï",
      ETH: "Ð",
      Ntilde: "Ñ",
      Ograve: "Ò",
      Oacute: "Ó",
      Ocirc: "Ô",
      Otilde: "Õ",
      Ouml: "Ö",
      Oslash: "Ø",
      Ugrave: "Ù",
      Uacute: "Ú",
      Ucirc: "Û",
      Uuml: "Ü",
      Yacute: "Ý",
      THORN: "Þ",
      szlig: "ß",
      agrave: "à",
      aacute: "á",
      acirc: "â",
      atilde: "ã",
      auml: "ä",
      aring: "å",
      aelig: "æ",
      ccedil: "ç",
      egrave: "è",
      eacute: "é",
      ecirc: "ê",
      euml: "ë",
      igrave: "ì",
      iacute: "í",
      icirc: "î",
      iuml: "ï",
      eth: "ð",
      ntilde: "ñ",
      ograve: "ò",
      oacute: "ó",
      ocirc: "ô",
      otilde: "õ",
      ouml: "ö",
      oslash: "ø",
      ugrave: "ù",
      uacute: "ú",
      ucirc: "û",
      uuml: "ü",
      yacute: "ý",
      thorn: "þ",
      yuml: "ÿ",
      nbsp: " ",
      iexcl: "¡",
      cent: "¢",
      pound: "£",
      curren: "¤",
      yen: "¥",
      brvbar: "¦",
      sect: "§",
      uml: "¨",
      copy: "©",
      ordf: "ª",
      laquo: "«",
      not: "¬",
      shy: "­­",
      reg: "®",
      macr: "¯",
      deg: "°",
      plusmn: "±",
      sup2: "²",
      sup3: "³",
      acute: "´",
      micro: "µ",
      para: "¶",
      middot: "·",
      cedil: "¸",
      sup1: "¹",
      ordm: "º",
      raquo: "»",
      frac14: "¼",
      frac12: "½",
      frac34: "¾",
      iquest: "¿",
      times: "×",
      divide: "÷",
      forall: "∀",
      part: "∂",
      exist: "∃",
      empty: "∅",
      nabla: "∇",
      isin: "∈",
      notin: "∉",
      ni: "∋",
      prod: "∏",
      sum: "∑",
      minus: "−",
      lowast: "∗",
      radic: "√",
      prop: "∝",
      infin: "∞",
      ang: "∠",
      and: "∧",
      or: "∨",
      cap: "∩",
      cup: "∪",
      int: "∫",
      there4: "∴",
      sim: "∼",
      cong: "≅",
      asymp: "≈",
      ne: "≠",
      equiv: "≡",
      le: "≤",
      ge: "≥",
      sub: "⊂",
      sup: "⊃",
      nsub: "⊄",
      sube: "⊆",
      supe: "⊇",
      oplus: "⊕",
      otimes: "⊗",
      perp: "⊥",
      sdot: "⋅",
      Alpha: "Α",
      Beta: "Β",
      Gamma: "Γ",
      Delta: "Δ",
      Epsilon: "Ε",
      Zeta: "Ζ",
      Eta: "Η",
      Theta: "Θ",
      Iota: "Ι",
      Kappa: "Κ",
      Lambda: "Λ",
      Mu: "Μ",
      Nu: "Ν",
      Xi: "Ξ",
      Omicron: "Ο",
      Pi: "Π",
      Rho: "Ρ",
      Sigma: "Σ",
      Tau: "Τ",
      Upsilon: "Υ",
      Phi: "Φ",
      Chi: "Χ",
      Psi: "Ψ",
      Omega: "Ω",
      alpha: "α",
      beta: "β",
      gamma: "γ",
      delta: "δ",
      epsilon: "ε",
      zeta: "ζ",
      eta: "η",
      theta: "θ",
      iota: "ι",
      kappa: "κ",
      lambda: "λ",
      mu: "μ",
      nu: "ν",
      xi: "ξ",
      omicron: "ο",
      pi: "π",
      rho: "ρ",
      sigmaf: "ς",
      sigma: "σ",
      tau: "τ",
      upsilon: "υ",
      phi: "φ",
      chi: "χ",
      psi: "ψ",
      omega: "ω",
      thetasym: "ϑ",
      upsih: "ϒ",
      piv: "ϖ",
      OElig: "Œ",
      oelig: "œ",
      Scaron: "Š",
      scaron: "š",
      Yuml: "Ÿ",
      fnof: "ƒ",
      circ: "ˆ",
      tilde: "˜",
      ensp: " ",
      emsp: " ",
      thinsp: " ",
      zwnj: "‌",
      zwj: "‍",
      lrm: "‎",
      rlm: "‏",
      ndash: "–",
      mdash: "—",
      lsquo: "‘",
      rsquo: "’",
      sbquo: "‚",
      ldquo: "“",
      rdquo: "”",
      bdquo: "„",
      dagger: "†",
      Dagger: "‡",
      bull: "•",
      hellip: "…",
      permil: "‰",
      prime: "′",
      Prime: "″",
      lsaquo: "‹",
      rsaquo: "›",
      oline: "‾",
      euro: "€",
      trade: "™",
      larr: "←",
      uarr: "↑",
      rarr: "→",
      darr: "↓",
      harr: "↔",
      crarr: "↵",
      lceil: "⌈",
      rceil: "⌉",
      lfloor: "⌊",
      rfloor: "⌋",
      loz: "◊",
      spades: "♠",
      clubs: "♣",
      hearts: "♥",
      diams: "♦"
    };
  }, {}],
  22: [function (e, t, n) {
    "use strict";

    var r = /[A-Z_a-z\xC0-\xD6\xD8-\xF6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]/,
      o = new RegExp("[\\-\\.0-9" + r.source.slice(1, -1) + "\\u00B7\\u0300-\\u036F\\u203F-\\u2040]"),
      i = new RegExp("^" + r.source + o.source + "*(?::" + r.source + o.source + "*)?$"),
      C = 0,
      P = 1,
      D = 2,
      I = 3,
      j = 4,
      R = 5,
      L = 6,
      k = 7;
    function a() {}
    function F(e, t) {
      return t.lineNumber = e.lineNumber, t.columnNumber = e.columnNumber, t;
    }
    function H(e, t, n) {
      for (var r = e.tagName, o = null, i = e.length; i--;) {
        var a = e[i],
          c = a.qName,
          u = a.value,
          c = 0 < (l = c.indexOf(":")) ? (s = a.prefix = c.slice(0, l), f = c.slice(l + 1), "xmlns" === s && f) : (s = null, "xmlns" === (f = c) && "");
        a.localName = f, !1 !== c && (null == o && (o = {}, p(n, n = {})), n[c] = o[c] = u, a.uri = "http://www.w3.org/2000/xmlns/", t.startPrefixMapping(c, u));
      }
      for (var s, i = e.length; i--;) (s = (a = e[i]).prefix) && ("xml" === s && (a.uri = "http://www.w3.org/XML/1998/namespace"), "xmlns" !== s && (a.uri = n[s || ""]));
      var l,
        f = 0 < (l = r.indexOf(":")) ? (s = e.prefix = r.slice(0, l), e.localName = r.slice(l + 1)) : (s = null, e.localName = r),
        d = e.uri = n[s || ""];
      if (t.startElement(d, f, r, e), !e.closed) return e.currentNSMap = n, e.localNSMap = o, 1;
      if (t.endElement(d, f, r), o) for (s in o) t.endPrefixMapping(s);
    }
    function p(e, t) {
      for (var n in e) t[n] = e[n];
    }
    function B(e) {}
    a.prototype = {
      parse: function parse(e, t, n) {
        var r = this.domBuilder;
        r.startDocument(), p(t, t = {}), function (n, e, r, o, i) {
          function a(e) {
            var t = e.slice(1, -1);
            return t in r ? r[t] : "#" === t.charAt(0) ? 65535 < (t = parseInt(t.substr(1).replace("x", "0x"))) ? (t -= 65536, String.fromCharCode(55296 + (t >> 10), 56320 + (1023 & t))) : String.fromCharCode(t) : (i.error("entity not found:" + e), e);
          }
          function t(e) {
            var t;
            h < e && (t = n.substring(h, e).replace(/&#?\w+;/g, a), f && c(h), o.characters(t, 0, e - h), h = e);
          }
          function c(e, t) {
            for (; s <= e && (t = l.exec(n));) u = t.index, s = u + t[0].length, f.lineNumber++;
            f.columnNumber = e - u + 1;
          }
          var u = 0,
            s = 0,
            l = /.*(?:\r\n?|\n)|.*$/g,
            f = o.locator,
            d = [{
              currentNSMap: e
            }],
            p = {},
            h = 0;
          for (;;) {
            try {
              var m,
                y,
                g = n.indexOf("<", h);
              if (g < 0) return n.substr(h).match(/^\s*$/) || (m = o.doc, y = m.createTextNode(n.substr(h)), m.appendChild(y), o.currentElement = y);
              switch (h < g && t(g), n.charAt(g + 1)) {
                case "/":
                  var v = n.indexOf(">", g + 3),
                    b = n.substring(g + 2, v),
                    w = d.pop();
                  v < 0 ? (b = n.substring(g + 2).replace(/[\s<].*/, ""), i.error("end tag name: " + b + " is not complete:" + w.tagName), v = g + 1 + b.length) : b.match(/\s</) && (b = b.replace(/[\s<].*/, ""), i.error("end tag name: " + b + " maybe not complete"), v = g + 1 + b.length);
                  var _ = w.localNSMap,
                    E = w.tagName == b;
                  if (E || w.tagName && w.tagName.toLowerCase() == b.toLowerCase()) {
                    if (o.endElement(w.uri, w.localName, b), _) for (var x in _) o.endPrefixMapping(x);
                    E || i.fatalError("end tag name: " + b + " is not match the current start tagName:" + w.tagName);
                  } else d.push(w);
                  v++;
                  break;
                case "?":
                  f && c(g), v = function (e, t, n) {
                    var r = e.indexOf("?>", t);
                    if (r) {
                      t = e.substring(t, r).match(/^<\?(\S*)\s*([\s\S]*?)\s*$/);
                      if (t) {
                        t[0].length;
                        return n.processingInstruction(t[1], t[2]), r + 2;
                      }
                      return -1;
                    }
                    return -1;
                  }(n, g, o);
                  break;
                case "!":
                  f && c(g), v = function (e, t, n, r) {
                    {
                      if ("-" === e.charAt(t + 2)) {
                        if ("-" !== e.charAt(t + 3)) return -1;
                        var o = e.indexOf("--\x3e", t + 4);
                        return t < o ? (n.comment(e, t + 4, o - t - 4), o + 3) : (r.error("Unclosed comment"), -1);
                      }
                      if ("CDATA[" == e.substr(t + 3, 6)) {
                        o = e.indexOf("]]>", t + 9);
                        return n.startCDATA(), n.characters(e, t + 9, o - t - 9), n.endCDATA(), o + 3;
                      }
                      var i = function (e, t) {
                          var n,
                            r = [],
                            o = /'[^']+'|"[^"]+"|[^\s<>\/=]+=?|(\/?\s*>|<)/g;
                          o.lastIndex = t, o.exec(e);
                          for (; n = o.exec(e);) if (r.push(n), n[1]) return r;
                        }(e, t),
                        r = i.length;
                      if (1 < r && /!doctype/i.test(i[0][0])) {
                        o = i[1][0], e = 3 < r && /^public$/i.test(i[2][0]) && i[3][0], t = 4 < r && i[4][0], r = i[r - 1];
                        return n.startDTD(o, e && e.replace(/^(['"])(.*?)\1$/, "$2"), t && t.replace(/^(['"])(.*?)\1$/, "$2")), n.endDTD(), r.index + r[0].length;
                      }
                    }
                    return -1;
                  }(n, g, o, i);
                  break;
                default:
                  f && c(g);
                  var S = new B(),
                    O = d[d.length - 1].currentNSMap,
                    v = function (e, t, n, r, o, i) {
                      var a,
                        c = ++t,
                        u = C;
                      for (;;) {
                        var s = e.charAt(c);
                        switch (s) {
                          case "=":
                            if (u === P) a = e.slice(t, c), u = I;else {
                              if (u !== D) throw new Error("attribute equal must after attrName");
                              u = I;
                            }
                            break;
                          case "'":
                          case '"':
                            if (u === I || u === P) {
                              if (u === P && (i.warning('attribute value must after "="'), a = e.slice(t, c)), t = c + 1, !(0 < (c = e.indexOf(s, t)))) throw new Error("attribute value no end '" + s + "' match");
                              l = e.slice(t, c).replace(/&#?\w+;/g, o), n.add(a, l, t - 1), u = R;
                            } else {
                              if (u != j) throw new Error('attribute value must after "="');
                              l = e.slice(t, c).replace(/&#?\w+;/g, o), n.add(a, l, t), i.warning('attribute "' + a + '" missed start quot(' + s + ")!!"), t = c + 1, u = R;
                            }
                            break;
                          case "/":
                            switch (u) {
                              case C:
                                n.setTagName(e.slice(t, c));
                              case R:
                              case L:
                              case k:
                                u = k, n.closed = !0;
                              case j:
                              case P:
                              case D:
                                break;
                              default:
                                throw new Error("attribute invalid close char('/')");
                            }
                            break;
                          case "":
                            return i.error("unexpected end of input"), u == C && n.setTagName(e.slice(t, c)), c;
                          case ">":
                            switch (u) {
                              case C:
                                n.setTagName(e.slice(t, c));
                              case R:
                              case L:
                              case k:
                                break;
                              case j:
                              case P:
                                "/" === (l = e.slice(t, c)).slice(-1) && (n.closed = !0, l = l.slice(0, -1));
                              case D:
                                u === D && (l = a), u == j ? (i.warning('attribute "' + l + '" missed quot(")!!'), n.add(a, l.replace(/&#?\w+;/g, o), t)) : ("http://www.w3.org/1999/xhtml" === r[""] && l.match(/^(?:disabled|checked|selected)$/i) || i.warning('attribute "' + l + '" missed value!! "' + l + '" instead!!'), n.add(l, l, t));
                                break;
                              case I:
                                throw new Error("attribute value missed!!");
                            }
                            return c;
                          case "":
                            s = " ";
                          default:
                            if (s <= " ") switch (u) {
                              case C:
                                n.setTagName(e.slice(t, c)), u = L;
                                break;
                              case P:
                                a = e.slice(t, c), u = D;
                                break;
                              case j:
                                var l = e.slice(t, c).replace(/&#?\w+;/g, o);
                                i.warning('attribute "' + l + '" missed quot(")!!'), n.add(a, l, t);
                              case R:
                                u = L;
                            } else switch (u) {
                              case D:
                                n.tagName;
                                "http://www.w3.org/1999/xhtml" === r[""] && a.match(/^(?:disabled|checked|selected)$/i) || i.warning('attribute "' + a + '" missed value!! "' + a + '" instead2!!'), n.add(a, a, t), t = c, u = P;
                                break;
                              case R:
                                i.warning('attribute space is required"' + a + '"!!');
                              case L:
                                u = P, t = c;
                                break;
                              case I:
                                u = j, t = c;
                                break;
                              case k:
                                throw new Error("elements closed character '/' and '>' must be connected to");
                            }
                        }
                        c++;
                      }
                    }(n, g, S, O, a, i),
                    T = S.length;
                  if (!S.closed && function (e, t, n, r) {
                    var o = r[n];
                    null == o && ((o = e.lastIndexOf("</" + n + ">")) < t && (o = e.lastIndexOf("</" + n)), r[n] = o);
                    return o < t;
                  }(n, v, S.tagName, p) && (S.closed = !0, r.nbsp || i.warning("unclosed xml attribute")), f && T) {
                    for (var N = F(f, {}), M = 0; M < T; M++) {
                      var A = S[M];
                      c(A.offset), A.locator = F(f, {});
                    }
                    o.locator = N, H(S, o, O) && d.push(S), o.locator = f;
                  } else H(S, o, O) && d.push(S);
                  "http://www.w3.org/1999/xhtml" !== S.uri || S.closed ? v++ : v = function (e, t, n, r, o) {
                    if (/^(?:script|textarea)$/i.test(n)) {
                      var i = e.indexOf("</" + n + ">", t),
                        e = e.substring(t + 1, i);
                      if (/[&<]/.test(e)) return /^script$/i.test(n) || (e = e.replace(/&#?\w+;/g, r)), o.characters(e, 0, e.length), i;
                    }
                    return t + 1;
                  }(n, v, S.tagName, a, o);
              }
            } catch (e) {
              i.error("element parse error: " + e), v = -1;
            }
            h < v ? h = v : t(Math.max(g, h) + 1);
          }
        }(e, t, n, r, this.errorHandler), r.endDocument();
      }
    }, B.prototype = {
      setTagName: function setTagName(e) {
        if (!i.test(e)) throw new Error("invalid tagName:" + e);
        this.tagName = e;
      },
      add: function add(e, t, n) {
        if (!i.test(e)) throw new Error("invalid attribute:" + e);
        this[this.length++] = {
          qName: e,
          value: t,
          offset: n
        };
      },
      length: 0,
      getLocalName: function getLocalName(e) {
        return this[e].localName;
      },
      getLocator: function getLocator(e) {
        return this[e].locator;
      },
      getQName: function getQName(e) {
        return this[e].qName;
      },
      getURI: function getURI(e) {
        return this[e].uri;
      },
      getValue: function getValue(e) {
        return this[e].value;
      }
    }, n.XMLReader = a;
  }, {}],
  23: [function (e, t, n) {
    "use strict";

    var r = GameGlobal,
      o = r.__globalAdapter = {};
    Object.assign(o, {
      init: function init() {
        e("./wrapper/builtin"), r.DOMParser = e("../../common/xmldom/dom-parser").DOMParser, e("./wrapper/unify"), e("./wrapper/fs-utils"), e("../../common/engine/globalAdapter"), e("./wrapper/systemInfo");
      },
      adaptEngine: function adaptEngine() {
        e("./wrapper/error-reporter"), e("../../common/engine"), e("./wrapper/engine"), e("./wrapper/sub-context-adapter");
      }
    });
  }, {
    "../../common/engine": 16,
    "../../common/engine/globalAdapter": 15,
    "../../common/xmldom/dom-parser": 19,
    "./wrapper/builtin": 46,
    "./wrapper/engine": 54,
    "./wrapper/error-reporter": 56,
    "./wrapper/fs-utils": 57,
    "./wrapper/sub-context-adapter": 1,
    "./wrapper/systemInfo": 58,
    "./wrapper/unify": 59
  }],
  24: [function (e, t, n) {
    "use strict";

    function o(e) {
      return (o = "function" == typeof Symbol && "symbol" == _typeof2(Symbol.iterator) ? function (e) {
        return _typeof2(e);
      } : function (e) {
        return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : _typeof2(e);
      })(e);
    }
    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = void 0;
    var i = (e = e("./HTMLAudioElement")) && e.__esModule ? e : {
      default: e
    };
    function a(e, t) {
      for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
      }
    }
    function c() {
      return (c = "undefined" != typeof Reflect && Reflect.get ? Reflect.get : function (e, t, n) {
        var r = function (e, t) {
          for (; !Object.prototype.hasOwnProperty.call(e, t) && null !== (e = l(e)););
          return e;
        }(e, t);
        if (r) {
          t = Object.getOwnPropertyDescriptor(r, t);
          return t.get ? t.get.call(arguments.length < 3 ? e : n) : t.value;
        }
      }).apply(this, arguments);
    }
    function u(e, t) {
      return (u = Object.setPrototypeOf || function (e, t) {
        return e.__proto__ = t, e;
      })(e, t);
    }
    function s(n) {
      var r = function () {
        if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" == typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
        } catch (e) {
          return !1;
        }
      }();
      return function () {
        var e,
          t = l(n);
        return function (e, t) {
          {
            if (t && ("object" === o(t) || "function" == typeof t)) return t;
            if (void 0 !== t) throw new TypeError("Derived constructors may only return object or undefined");
          }
          return function (e) {
            if (void 0 !== e) return e;
            throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
          }(e);
        }(this, r ? (e = l(this).constructor, Reflect.construct(t, arguments, e)) : t.apply(this, arguments));
      };
    }
    function l(e) {
      return (l = Object.setPrototypeOf ? Object.getPrototypeOf : function (e) {
        return e.__proto__ || Object.getPrototypeOf(e);
      })(e);
    }
    var f = 1,
      d = {},
      e = function () {
        !function (e, t) {
          if ("function" != typeof t && null !== t) throw new TypeError("Super expression must either be null or a function");
          e.prototype = Object.create(t && t.prototype, {
            constructor: {
              value: e,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(e, "prototype", {
            writable: !1
          }), t && u(e, t);
        }(o, i["default"]);
        var e,
          t,
          n,
          r = s(o);
        function o(e) {
          var t;
          !function (e, t) {
            if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function");
          }(this, o), (t = r.call(this))._$sn = f++, t.HAVE_NOTHING = 0, t.HAVE_METADATA = 1, t.HAVE_CURRENT_DATA = 2, t.HAVE_FUTURE_DATA = 3, t.HAVE_ENOUGH_DATA = 4, t.readyState = 0;
          var n = wx.createInnerAudioContext();
          return d[t._$sn] = n, t._canplayEvents = ["load", "loadend", "canplay", "canplaythrough", "loadedmetadata"], n.onCanplay(function () {
            t._loaded = !0, t.readyState = t.HAVE_CURRENT_DATA, t._canplayEvents.forEach(function (e) {
              t.dispatchEvent({
                type: e
              });
            });
          }), n.onPlay(function () {
            t._paused = d[t._$sn].paused, t.dispatchEvent({
              type: "play"
            });
          }), n.onPause(function () {
            t._paused = d[t._$sn].paused, t.dispatchEvent({
              type: "pause"
            });
          }), n.onEnded(function () {
            t._paused = d[t._$sn].paused, !1 === d[t._$sn].loop && t.dispatchEvent({
              type: "ended"
            }), t.readyState = 4;
          }), n.onError(function () {
            t._paused = d[t._$sn].paused, t.dispatchEvent({
              type: "error"
            });
          }), e ? t.src = e : t._src = "", t._loop = n.loop, t._autoplay = n.autoplay, t._paused = n.paused, t._volume = n.volume, t._muted = !1, t;
        }
        return e = o, (t = [{
          key: "addEventListener",
          value: function value(e, t) {
            var n = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : {};
            c(l(o.prototype), "addEventListener", this).call(this, e, t, n), e = String(e).toLowerCase(), this._loaded && -1 !== this._canplayEvents.indexOf(e) && this.dispatchEvent({
              type: e
            });
          }
        }, {
          key: "load",
          value: function value() {}
        }, {
          key: "play",
          value: function value() {
            d[this._$sn].play();
          }
        }, {
          key: "resume",
          value: function value() {
            d[this._$sn].resume();
          }
        }, {
          key: "pause",
          value: function value() {
            d[this._$sn].pause();
          }
        }, {
          key: "stop",
          value: function value() {
            d[this._$sn].stop();
          }
        }, {
          key: "destroy",
          value: function value() {
            d[this._$sn].destroy();
          }
        }, {
          key: "canPlayType",
          value: function value() {
            var e = 0 < arguments.length && void 0 !== arguments[0] ? arguments[0] : "";
            return "string" == typeof e && (-1 < e.indexOf("audio/mpeg") || e.indexOf("audio/mp4")) ? "probably" : "";
          }
        }, {
          key: "currentTime",
          get: function get() {
            return d[this._$sn].currentTime;
          },
          set: function set(e) {
            d[this._$sn].seek(e);
          }
        }, {
          key: "duration",
          get: function get() {
            return d[this._$sn].duration;
          }
        }, {
          key: "src",
          get: function get() {
            return this._src;
          },
          set: function set(e) {
            this._src = e, this._loaded = !1, this.readyState = this.HAVE_NOTHING, d[this._$sn].src = e;
          }
        }, {
          key: "loop",
          get: function get() {
            return this._loop;
          },
          set: function set(e) {
            this._loop = e, d[this._$sn].loop = e;
          }
        }, {
          key: "autoplay",
          get: function get() {
            return this.autoplay;
          },
          set: function set(e) {
            this._autoplay = e, d[this._$sn].autoplay = e;
          }
        }, {
          key: "paused",
          get: function get() {
            return this._paused;
          }
        }, {
          key: "volume",
          get: function get() {
            return this._volume;
          },
          set: function set(e) {
            this._volume = e, this._muted || (d[this._$sn].volume = e);
          }
        }, {
          key: "muted",
          get: function get() {
            return this._muted;
          },
          set: function set(e) {
            this._muted = e, d[this._$sn].volume = e ? 0 : this._volume;
          }
        }, {
          key: "cloneNode",
          value: function value() {
            var e = new o();
            return e.loop = this.loop, e.autoplay = this.autoplay, e.src = this.src, e;
          }
        }]) && a(e.prototype, t), n && a(e, n), Object.defineProperty(e, "prototype", {
          writable: !1
        }), o;
      }();
    n.default = e, t.exports = n.default;
  }, {
    "./HTMLAudioElement": 32
  }],
  25: [function (e, t, n) {
    "use strict";

    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = function () {
      var e = wx.createCanvas();
      e.type = "canvas";
      e.getContext;
      return e.getBoundingClientRect = function () {
        return {
          top: 0,
          left: 0,
          width: window.innerWidth,
          height: window.innerHeight
        };
      }, e.style = {
        top: "0px",
        left: "0px",
        width: r.innerWidth + "px",
        height: r.innerHeight + "px"
      }, e.addEventListener = function (e, t) {
        document.addEventListener(e, t, 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : {});
      }, e.removeEventListener = function (e, t) {
        document.removeEventListener(e, t);
      }, e.dispatchEvent = function () {
        var e = 0 < arguments.length && void 0 !== arguments[0] ? arguments[0] : {};
        console.log("canvas.dispatchEvent", e.type, e);
      }, Object.defineProperty(e, "clientWidth", {
        enumerable: !0,
        get: function get() {
          return r.innerWidth;
        }
      }), Object.defineProperty(e, "clientHeight", {
        enumerable: !0,
        get: function get() {
          return r.innerHeight;
        }
      }), e;
    };
    var r = e("./WindowProperties");
    t.exports = n.default;
  }, {
    "./WindowProperties": 43
  }],
  26: [function (e, t, n) {
    "use strict";

    function o(e) {
      return (o = "function" == typeof Symbol && "symbol" == _typeof2(Symbol.iterator) ? function (e) {
        return _typeof2(e);
      } : function (e) {
        return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : _typeof2(e);
      })(e);
    }
    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = void 0;
    var i = (e = e("./Node")) && e.__esModule ? e : {
      default: e
    };
    function a(e, t) {
      for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
      }
    }
    function c(e, t) {
      return (c = Object.setPrototypeOf || function (e, t) {
        return e.__proto__ = t, e;
      })(e, t);
    }
    function u(n) {
      var r = function () {
        if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" == typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
        } catch (e) {
          return !1;
        }
      }();
      return function () {
        var e,
          t = s(n);
        return function (e, t) {
          {
            if (t && ("object" === o(t) || "function" == typeof t)) return t;
            if (void 0 !== t) throw new TypeError("Derived constructors may only return object or undefined");
          }
          return function (e) {
            if (void 0 !== e) return e;
            throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
          }(e);
        }(this, r ? (e = s(this).constructor, Reflect.construct(t, arguments, e)) : t.apply(this, arguments));
      };
    }
    function s(e) {
      return (s = Object.setPrototypeOf ? Object.getPrototypeOf : function (e) {
        return e.__proto__ || Object.getPrototypeOf(e);
      })(e);
    }
    e = function () {
      !function (e, t) {
        if ("function" != typeof t && null !== t) throw new TypeError("Super expression must either be null or a function");
        e.prototype = Object.create(t && t.prototype, {
          constructor: {
            value: e,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(e, "prototype", {
          writable: !1
        }), t && c(e, t);
      }(o, i["default"]);
      var e,
        t,
        n,
        r = u(o);
      function o() {
        var e;
        return function (e, t) {
          if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function");
        }(this, o), (e = r.call(this)).className = "", e.children = [], e;
      }
      return e = o, t && a(e.prototype, t), n && a(e, n), Object.defineProperty(e, "prototype", {
        writable: !1
      }), e;
    }();
    n.default = e, t.exports = n.default;
  }, {
    "./Node": 40
  }],
  27: [function (e, t, n) {
    "use strict";

    function r(e, t) {
      for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
      }
    }
    function o(e, t, n) {
      return t && r(e.prototype, t), n && r(e, n), Object.defineProperty(e, "prototype", {
        writable: !1
      }), e;
    }
    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = void 0, n.default = o(function e() {
      !function (e, t) {
        if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function");
      }(this, e);
    }), t.exports = n.default;
  }, {}],
  28: [function (e, t, n) {
    "use strict";

    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = void 0;
    var r = e("../util/index.js");
    function o(e, t) {
      for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
      }
    }
    function i(e, t, n) {
      return t && o(e.prototype, t), n && o(e, n), Object.defineProperty(e, "prototype", {
        writable: !1
      }), e;
    }
    var a = i(function e(t) {
      !function (e, t) {
        if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function");
      }(this, e), this.touches = [], this.targetTouches = [], this.changedTouches = [], this.preventDefault = r.noop, this.stopPropagation = r.noop, this.type = t, this.target = window.canvas, this.currentTarget = window.canvas;
    });
    function c(n) {
      return function (e) {
        var t = new a(n);
        t.touches = e.touches, t.targetTouches = Array.prototype.slice.call(e.touches), t.changedTouches = e.changedTouches, t.timeStamp = e.timeStamp, document.dispatchEvent(t);
      };
    }
    n.default = a, wx.onTouchStart(c("touchstart")), wx.onTouchMove(c("touchmove")), wx.onTouchEnd(c("touchend")), wx.onTouchCancel(c("touchcancel")), t.exports = n.default;
  }, {
    "../util/index.js": 50
  }],
  29: [function (e, t, n) {
    "use strict";

    Object.defineProperty(n, "__esModule", {
      value: !0
    }), Object.defineProperty(n, "MouseEvent", {
      enumerable: !0,
      get: function get() {
        return o.default;
      }
    }), Object.defineProperty(n, "TouchEvent", {
      enumerable: !0,
      get: function get() {
        return r.default;
      }
    });
    var r = i(e("./TouchEvent")),
      o = i(e("./MouseEvent"));
    function i(e) {
      return e && e.__esModule ? e : {
        default: e
      };
    }
  }, {
    "./MouseEvent": 27,
    "./TouchEvent": 28
  }],
  30: [function (e, t, n) {
    "use strict";

    function o(e, t) {
      for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
      }
    }
    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = void 0;
    var i = new WeakMap();
    n.default = function () {
      function e() {
        !function (e, t) {
          if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function");
        }(this, e), i.set(this, {});
      }
      var t, n, r;
      return t = e, (n = [{
        key: "addEventListener",
        value: function value(e, t) {
          var n = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : {},
            r = i.get(this);
          r || i.set(this, r = {}), r[e] || (r[e] = []), r[e].push(t), n.capture, n.once, n.passive;
        }
      }, {
        key: "removeEventListener",
        value: function value(e, t) {
          var n = i.get(this);
          if (n) {
            var r = n[e];
            if (r && 0 < r.length) for (var o = r.length; o--;) if (r[o] === t) {
              r.splice(o, 1);
              break;
            }
          }
        }
      }, {
        key: "dispatchEvent",
        value: function value() {
          var e = 0 < arguments.length && void 0 !== arguments[0] ? arguments[0] : {},
            t = i.get(this)[e.type];
          if (t) for (var n = 0; n < t.length; n++) t[n](e);
        }
      }]) && o(t.prototype, n), r && o(t, r), Object.defineProperty(t, "prototype", {
        writable: !1
      }), e;
    }(), t.exports = n.default;
  }, {}],
  31: [function (e, t, n) {
    "use strict";

    function o(e, t) {
      for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
      }
    }
    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = void 0, n.default = function () {
      function e() {
        !function (e, t) {
          if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function");
        }(this, e);
      }
      var t, n, r;
      return t = e, (n = [{
        key: "construct",
        value: function value() {}
      }]) && o(t.prototype, n), r && o(t, r), Object.defineProperty(t, "prototype", {
        writable: !1
      }), e;
    }(), t.exports = n.default;
  }, {}],
  32: [function (e, t, n) {
    "use strict";

    function o(e) {
      return (o = "function" == typeof Symbol && "symbol" == _typeof2(Symbol.iterator) ? function (e) {
        return _typeof2(e);
      } : function (e) {
        return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : _typeof2(e);
      })(e);
    }
    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = void 0;
    var i = (e = e("./HTMLMediaElement")) && e.__esModule ? e : {
      default: e
    };
    function a(e, t) {
      for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
      }
    }
    function c(e, t) {
      return (c = Object.setPrototypeOf || function (e, t) {
        return e.__proto__ = t, e;
      })(e, t);
    }
    function u(n) {
      var r = function () {
        if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" == typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
        } catch (e) {
          return !1;
        }
      }();
      return function () {
        var e,
          t = s(n);
        return function (e, t) {
          {
            if (t && ("object" === o(t) || "function" == typeof t)) return t;
            if (void 0 !== t) throw new TypeError("Derived constructors may only return object or undefined");
          }
          return function (e) {
            if (void 0 !== e) return e;
            throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
          }(e);
        }(this, r ? (e = s(this).constructor, Reflect.construct(t, arguments, e)) : t.apply(this, arguments));
      };
    }
    function s(e) {
      return (s = Object.setPrototypeOf ? Object.getPrototypeOf : function (e) {
        return e.__proto__ || Object.getPrototypeOf(e);
      })(e);
    }
    e = function () {
      !function (e, t) {
        if ("function" != typeof t && null !== t) throw new TypeError("Super expression must either be null or a function");
        e.prototype = Object.create(t && t.prototype, {
          constructor: {
            value: e,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(e, "prototype", {
          writable: !1
        }), t && c(e, t);
      }(o, i["default"]);
      var e,
        t,
        n,
        r = u(o);
      function o() {
        return function (e, t) {
          if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function");
        }(this, o), r.call(this, "audio");
      }
      return e = o, t && a(e.prototype, t), n && a(e, n), Object.defineProperty(e, "prototype", {
        writable: !1
      }), e;
    }();
    n.default = e, t.exports = n.default;
  }, {
    "./HTMLMediaElement": 36
  }],
  33: [function (e, t, n) {
    "use strict";

    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = void 0;
    var r = o(e("./Canvas"));
    o(e("./HTMLElement"));
    function o(e) {
      return e && e.__esModule ? e : {
        default: e
      };
    }
    GameGlobal.screencanvas = GameGlobal.screencanvas || new r.default();
    r = GameGlobal.screencanvas.constructor;
    n.default = r, t.exports = n.default;
  }, {
    "./Canvas": 25,
    "./HTMLElement": 34
  }],
  34: [function (e, t, n) {
    "use strict";

    function o(e) {
      return (o = "function" == typeof Symbol && "symbol" == _typeof2(Symbol.iterator) ? function (e) {
        return _typeof2(e);
      } : function (e) {
        return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : _typeof2(e);
      })(e);
    }
    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = void 0;
    var r,
      i = (r = e("./Element")) && r.__esModule ? r : {
        default: r
      },
      a = e("./util/index.js"),
      c = e("./WindowProperties");
    function u(e, t) {
      for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
      }
    }
    function s(e, t) {
      return (s = Object.setPrototypeOf || function (e, t) {
        return e.__proto__ = t, e;
      })(e, t);
    }
    function l(n) {
      var r = function () {
        if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" == typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
        } catch (e) {
          return !1;
        }
      }();
      return function () {
        var e,
          t = f(n);
        return function (e, t) {
          {
            if (t && ("object" === o(t) || "function" == typeof t)) return t;
            if (void 0 !== t) throw new TypeError("Derived constructors may only return object or undefined");
          }
          return function (e) {
            if (void 0 !== e) return e;
            throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
          }(e);
        }(this, r ? (e = f(this).constructor, Reflect.construct(t, arguments, e)) : t.apply(this, arguments));
      };
    }
    function f(e) {
      return (f = Object.setPrototypeOf ? Object.getPrototypeOf : function (e) {
        return e.__proto__ || Object.getPrototypeOf(e);
      })(e);
    }
    e = function () {
      !function (e, t) {
        if ("function" != typeof t && null !== t) throw new TypeError("Super expression must either be null or a function");
        e.prototype = Object.create(t && t.prototype, {
          constructor: {
            value: e,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(e, "prototype", {
          writable: !1
        }), t && s(e, t);
      }(o, i["default"]);
      var e,
        t,
        n,
        r = l(o);
      function o() {
        var e,
          t = 0 < arguments.length && void 0 !== arguments[0] ? arguments[0] : "";
        return function (e, t) {
          if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function");
        }(this, o), (e = r.call(this)).className = "", e.childern = [], e.style = {
          width: "".concat(c.innerWidth, "px"),
          height: "".concat(c.innerHeight, "px")
        }, e.insertBefore = a.noop, e.innerHTML = "", e.tagName = t.toUpperCase(), e;
      }
      return e = o, (t = [{
        key: "setAttribute",
        value: function value(e, t) {
          this[e] = t;
        }
      }, {
        key: "getAttribute",
        value: function value(e) {
          return this[e];
        }
      }, {
        key: "clientWidth",
        get: function get() {
          var e = parseInt(this.style.fontSize, 10) * this.innerHTML.length;
          return Number.isNaN(e) ? 0 : e;
        }
      }, {
        key: "clientHeight",
        get: function get() {
          var e = parseInt(this.style.fontSize, 10);
          return Number.isNaN(e) ? 0 : e;
        }
      }, {
        key: "getBoundingClientRect",
        value: function value() {
          return {
            top: 0,
            left: 0,
            width: c.innerWidth,
            height: c.innerHeight
          };
        }
      }, {
        key: "focus",
        value: function value() {}
      }]) && u(e.prototype, t), n && u(e, n), Object.defineProperty(e, "prototype", {
        writable: !1
      }), o;
    }();
    n.default = e, t.exports = n.default;
  }, {
    "./Element": 26,
    "./WindowProperties": 43,
    "./util/index.js": 50
  }],
  35: [function (e, t, n) {
    "use strict";

    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = void 0;
    (e = e("./HTMLElement")) && e.__esModule;
    e = wx.createImage().constructor;
    n.default = e, t.exports = n.default;
  }, {
    "./HTMLElement": 34
  }],
  36: [function (e, t, n) {
    "use strict";

    function o(e) {
      return (o = "function" == typeof Symbol && "symbol" == _typeof2(Symbol.iterator) ? function (e) {
        return _typeof2(e);
      } : function (e) {
        return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : _typeof2(e);
      })(e);
    }
    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = void 0;
    var i = (e = e("./HTMLElement")) && e.__esModule ? e : {
      default: e
    };
    function a(e, t) {
      for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
      }
    }
    function c(e, t) {
      return (c = Object.setPrototypeOf || function (e, t) {
        return e.__proto__ = t, e;
      })(e, t);
    }
    function u(n) {
      var r = function () {
        if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" == typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
        } catch (e) {
          return !1;
        }
      }();
      return function () {
        var e,
          t = s(n);
        return function (e, t) {
          {
            if (t && ("object" === o(t) || "function" == typeof t)) return t;
            if (void 0 !== t) throw new TypeError("Derived constructors may only return object or undefined");
          }
          return function (e) {
            if (void 0 !== e) return e;
            throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
          }(e);
        }(this, r ? (e = s(this).constructor, Reflect.construct(t, arguments, e)) : t.apply(this, arguments));
      };
    }
    function s(e) {
      return (s = Object.setPrototypeOf ? Object.getPrototypeOf : function (e) {
        return e.__proto__ || Object.getPrototypeOf(e);
      })(e);
    }
    e = function () {
      !function (e, t) {
        if ("function" != typeof t && null !== t) throw new TypeError("Super expression must either be null or a function");
        e.prototype = Object.create(t && t.prototype, {
          constructor: {
            value: e,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(e, "prototype", {
          writable: !1
        }), t && c(e, t);
      }(o, i["default"]);
      var e,
        t,
        n,
        r = u(o);
      function o(e) {
        return function (e, t) {
          if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function");
        }(this, o), r.call(this, e);
      }
      return e = o, (t = [{
        key: "addTextTrack",
        value: function value() {}
      }, {
        key: "captureStream",
        value: function value() {}
      }, {
        key: "fastSeek",
        value: function value() {}
      }, {
        key: "load",
        value: function value() {}
      }, {
        key: "pause",
        value: function value() {}
      }, {
        key: "play",
        value: function value() {}
      }]) && a(e.prototype, t), n && a(e, n), Object.defineProperty(e, "prototype", {
        writable: !1
      }), o;
    }();
    n.default = e, t.exports = n.default;
  }, {
    "./HTMLElement": 34
  }],
  37: [function (e, t, n) {
    "use strict";

    function o(e) {
      return (o = "function" == typeof Symbol && "symbol" == _typeof2(Symbol.iterator) ? function (e) {
        return _typeof2(e);
      } : function (e) {
        return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : _typeof2(e);
      })(e);
    }
    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = void 0;
    var i = (e = e("./HTMLMediaElement")) && e.__esModule ? e : {
      default: e
    };
    function a(e, t) {
      for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
      }
    }
    function c(e, t) {
      return (c = Object.setPrototypeOf || function (e, t) {
        return e.__proto__ = t, e;
      })(e, t);
    }
    function u(n) {
      var r = function () {
        if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" == typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
        } catch (e) {
          return !1;
        }
      }();
      return function () {
        var e,
          t = s(n);
        return function (e, t) {
          {
            if (t && ("object" === o(t) || "function" == typeof t)) return t;
            if (void 0 !== t) throw new TypeError("Derived constructors may only return object or undefined");
          }
          return function (e) {
            if (void 0 !== e) return e;
            throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
          }(e);
        }(this, r ? (e = s(this).constructor, Reflect.construct(t, arguments, e)) : t.apply(this, arguments));
      };
    }
    function s(e) {
      return (s = Object.setPrototypeOf ? Object.getPrototypeOf : function (e) {
        return e.__proto__ || Object.getPrototypeOf(e);
      })(e);
    }
    e = function () {
      !function (e, t) {
        if ("function" != typeof t && null !== t) throw new TypeError("Super expression must either be null or a function");
        e.prototype = Object.create(t && t.prototype, {
          constructor: {
            value: e,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(e, "prototype", {
          writable: !1
        }), t && c(e, t);
      }(o, i["default"]);
      var e,
        t,
        n,
        r = u(o);
      function o() {
        return function (e, t) {
          if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function");
        }(this, o), r.call(this, "video");
      }
      return e = o, t && a(e.prototype, t), n && a(e, n), Object.defineProperty(e, "prototype", {
        writable: !1
      }), e;
    }();
    n.default = e, t.exports = n.default;
  }, {
    "./HTMLMediaElement": 36
  }],
  38: [function (e, t, n) {
    "use strict";

    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = function () {
      return wx.createImage();
    };
    (e = e("./HTMLImageElement")) && e.__esModule;
    t.exports = n.default;
  }, {
    "./HTMLImageElement": 35
  }],
  39: [function (e, t, n) {
    "use strict";

    function r(e, t) {
      for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
      }
    }
    function o(e, t, n) {
      return t && r(e.prototype, t), n && r(e, n), Object.defineProperty(e, "prototype", {
        writable: !1
      }), e;
    }
    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = void 0, n.default = o(function e() {
      !function (e, t) {
        if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function");
      }(this, e);
    }), t.exports = n.default;
  }, {}],
  40: [function (e, t, n) {
    "use strict";

    function o(e) {
      return (o = "function" == typeof Symbol && "symbol" == _typeof2(Symbol.iterator) ? function (e) {
        return _typeof2(e);
      } : function (e) {
        return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : _typeof2(e);
      })(e);
    }
    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = void 0;
    var i = (e = e("./EventTarget.js")) && e.__esModule ? e : {
      default: e
    };
    function a(e, t) {
      for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
      }
    }
    function c(e, t) {
      return (c = Object.setPrototypeOf || function (e, t) {
        return e.__proto__ = t, e;
      })(e, t);
    }
    function u(n) {
      var r = function () {
        if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" == typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
        } catch (e) {
          return !1;
        }
      }();
      return function () {
        var e,
          t = s(n);
        return function (e, t) {
          {
            if (t && ("object" === o(t) || "function" == typeof t)) return t;
            if (void 0 !== t) throw new TypeError("Derived constructors may only return object or undefined");
          }
          return function (e) {
            if (void 0 !== e) return e;
            throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
          }(e);
        }(this, r ? (e = s(this).constructor, Reflect.construct(t, arguments, e)) : t.apply(this, arguments));
      };
    }
    function s(e) {
      return (s = Object.setPrototypeOf ? Object.getPrototypeOf : function (e) {
        return e.__proto__ || Object.getPrototypeOf(e);
      })(e);
    }
    e = function () {
      !function (e, t) {
        if ("function" != typeof t && null !== t) throw new TypeError("Super expression must either be null or a function");
        e.prototype = Object.create(t && t.prototype, {
          constructor: {
            value: e,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(e, "prototype", {
          writable: !1
        }), t && c(e, t);
      }(o, i["default"]);
      var e,
        t,
        n,
        r = u(o);
      function o() {
        var e;
        return function (e, t) {
          if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function");
        }(this, o), (e = r.call(this)).childNodes = [], e;
      }
      return e = o, (t = [{
        key: "appendChild",
        value: function value(e) {
          this.childNodes.push(e);
        }
      }, {
        key: "cloneNode",
        value: function value() {
          var e = Object.create(this);
          return Object.assign(e, this), e;
        }
      }, {
        key: "removeChild",
        value: function value(t) {
          var e = this.childNodes.findIndex(function (e) {
            return e === t;
          });
          return -1 < e ? this.childNodes.splice(e, 1) : null;
        }
      }]) && a(e.prototype, t), n && a(e, n), Object.defineProperty(e, "prototype", {
        writable: !1
      }), o;
    }();
    n.default = e, t.exports = n.default;
  }, {
    "./EventTarget.js": 30
  }],
  41: [function (e, t, n) {
    "use strict";

    function r(e, t) {
      for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
      }
    }
    function o(e, t, n) {
      return t && r(e.prototype, t), n && r(e, n), Object.defineProperty(e, "prototype", {
        writable: !1
      }), e;
    }
    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = void 0, n.default = o(function e() {
      !function (e, t) {
        if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function");
      }(this, e);
    }), t.exports = n.default;
  }, {}],
  42: [function (e, t, n) {
    "use strict";

    function o(e, t) {
      for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
      }
    }
    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = void 0;
    var i = new WeakMap(),
      r = function () {
        function r(e) {
          var t = this,
            n = 1 < arguments.length && void 0 !== arguments[1] ? arguments[1] : [];
          if (!function (e, t) {
            if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function");
          }(this, r), this.binaryType = "", this.bufferedAmount = 0, this.extensions = "", this.onclose = null, this.onerror = null, this.onmessage = null, this.onopen = null, this.protocol = "", this.readyState = 3, "string" != typeof e || !/(^ws:\/\/)|(^wss:\/\/)/.test(e)) throw new TypeError("Failed to construct 'WebSocket': The URL '".concat(e, "' is invalid"));
          this.url = e, this.readyState = r.CONNECTING;
          n = wx.connectSocket({
            url: e,
            protocols: Array.isArray(n) ? n : [n],
            tcpNoDelay: !0
          });
          return i.set(this, n), n.onClose(function (e) {
            t.readyState = r.CLOSED, "function" == typeof t.onclose && t.onclose(e);
          }), n.onMessage(function (e) {
            "function" == typeof t.onmessage && t.onmessage(e);
          }), n.onOpen(function () {
            t.readyState = r.OPEN, "function" == typeof t.onopen && t.onopen();
          }), n.onError(function (e) {
            "function" == typeof t.onerror && t.onerror(new Error(e.errMsg));
          }), this;
        }
        var e, t, n;
        return e = r, (t = [{
          key: "close",
          value: function value(e, t) {
            this.readyState = r.CLOSING, i.get(this).close({
              code: e,
              reason: t
            });
          }
        }, {
          key: "send",
          value: function value(e) {
            if (!("string" == typeof e || e instanceof ArrayBuffer || ArrayBuffer.isView(e))) throw new TypeError("Failed to send message: The data ".concat(e, " is invalid"));
            i.get(this).send({
              data: e
            });
          }
        }]) && o(e.prototype, t), n && o(e, n), Object.defineProperty(e, "prototype", {
          writable: !1
        }), r;
      }();
    (n.default = r).CONNECTING = 0, r.OPEN = 1, r.CLOSING = 2, r.CLOSED = 3, t.exports = n.default;
  }, {}],
  43: [function (e, t, n) {
    "use strict";

    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.screen = n.performance = n.ontouchstart = n.ontouchmove = n.ontouchend = n.innerWidth = n.innerHeight = n.devicePixelRatio = void 0;
    var r = wx.getSystemInfoSync(),
      o = r.screenWidth,
      i = r.screenHeight,
      a = r.devicePixelRatio;
    n.devicePixelRatio = a;
    r = o;
    n.innerWidth = r;
    a = i;
    n.innerHeight = a, n.screen = {
      width: o,
      height: i,
      availWidth: r,
      availHeight: a,
      availLeft: 0,
      availTop: 0
    };
    a = {
      now: Date.now
    };
    n.performance = a;
    n.ontouchstart = null;
    n.ontouchmove = null;
    n.ontouchend = null;
  }, {}],
  44: [function (e, t, n) {
    "use strict";

    function o(e) {
      return (o = "function" == typeof Symbol && "symbol" == _typeof2(Symbol.iterator) ? function (e) {
        return _typeof2(e);
      } : function (e) {
        return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : _typeof2(e);
      })(e);
    }
    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = void 0;
    var i = (e = e("./EventTarget.js")) && e.__esModule ? e : {
      default: e
    };
    function a(e, t) {
      for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
      }
    }
    function u(e, t) {
      return (u = Object.setPrototypeOf || function (e, t) {
        return e.__proto__ = t, e;
      })(e, t);
    }
    function s(n) {
      var r = function () {
        if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" == typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
        } catch (e) {
          return !1;
        }
      }();
      return function () {
        var e,
          t = c(n);
        return function (e, t) {
          {
            if (t && ("object" === o(t) || "function" == typeof t)) return t;
            if (void 0 !== t) throw new TypeError("Derived constructors may only return object or undefined");
          }
          return l(e);
        }(this, r ? (e = c(this).constructor, Reflect.construct(t, arguments, e)) : t.apply(this, arguments));
      };
    }
    function l(e) {
      if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return e;
    }
    function c(e) {
      return (c = Object.setPrototypeOf ? Object.getPrototypeOf : function (e) {
        return e.__proto__ || Object.getPrototypeOf(e);
      })(e);
    }
    var f = new WeakMap(),
      d = new WeakMap(),
      p = new WeakMap(),
      h = new WeakMap(),
      m = new WeakMap();
    function y(e) {
      if ("function" == typeof this["on".concat(e)]) {
        for (var t = arguments.length, n = new Array(1 < t ? t - 1 : 0), r = 1; r < t; r++) n[r - 1] = arguments[r];
        this["on".concat(e)].apply(this, n);
      }
    }
    function g(e) {
      this.readyState = e, y.call(this, "readystatechange");
    }
    e = function () {
      !function (e, t) {
        if ("function" != typeof t && null !== t) throw new TypeError("Super expression must either be null or a function");
        e.prototype = Object.create(t && t.prototype, {
          constructor: {
            value: e,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(e, "prototype", {
          writable: !1
        }), t && u(e, t);
      }(c, i["default"]);
      var e,
        t,
        n,
        r = s(c);
      function c() {
        var e;
        return function (e, t) {
          if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function");
        }(this, c), (e = r.call(this)).timeout = 0, e.onabort = null, e.onerror = null, e.onload = null, e.onloadstart = null, e.onprogress = null, e.ontimeout = null, e.onloadend = null, e.onreadystatechange = null, e.readyState = 0, e.response = null, e.responseText = null, e.responseType = "", e.responseXML = null, e.status = 0, e.statusText = "", e.upload = {}, e.withCredentials = !1, p.set(l(e), {
          "content-type": "application/x-www-form-urlencoded"
        }), h.set(l(e), {}), e;
      }
      return e = c, (t = [{
        key: "abort",
        value: function value() {
          var e = m.get(this);
          e && e.abort();
        }
      }, {
        key: "getAllResponseHeaders",
        value: function value() {
          var t = h.get(this);
          return Object.keys(t).map(function (e) {
            return "".concat(e, ": ").concat(t[e]);
          }).join("\n");
        }
      }, {
        key: "getResponseHeader",
        value: function value(e) {
          return h.get(this)[e];
        }
      }, {
        key: "open",
        value: function value(e, t) {
          d.set(this, e), f.set(this, t), g.call(this, c.OPENED);
        }
      }, {
        key: "overrideMimeType",
        value: function value() {}
      }, {
        key: "send",
        value: function value() {
          var a = this,
            e = 0 < arguments.length && void 0 !== arguments[0] ? arguments[0] : "";
          if (this.readyState !== c.OPENED) throw new Error("Failed to execute 'send' on 'XMLHttpRequest': The object's state must be OPENED.");
          e = wx.request({
            data: e,
            url: f.get(this),
            method: d.get(this),
            header: p.get(this),
            dataType: "other",
            responseType: "arraybuffer" === this.responseType ? "arraybuffer" : "text",
            timeout: this.timeout || void 0,
            success: function success(e) {
              var t = e.data,
                n = e.statusCode,
                e = e.header;
              switch (a.status = n, h.set(a, e), y.call(a, "loadstart"), g.call(a, c.HEADERS_RECEIVED), g.call(a, c.LOADING), a.responseType) {
                case "json":
                  a.responseText = t;
                  try {
                    a.response = JSON.parse(t);
                  } catch (e) {
                    a.response = null;
                  }
                  break;
                case "":
                case "text":
                  a.responseText = a.response = t;
                  break;
                case "arraybuffer":
                  a.response = t, a.responseText = "";
                  for (var r = new Uint8Array(t), o = r.byteLength, i = 0; i < o; i++) a.responseText += String.fromCharCode(r[i]);
                  break;
                default:
                  a.response = null;
              }
              g.call(a, c.DONE), y.call(a, "load"), y.call(a, "loadend");
            },
            fail: function fail(e) {
              e = e.errMsg;
              -1 !== e.indexOf("abort") ? y.call(a, "abort") : -1 !== e.indexOf("timeout") ? y.call(a, "timeout") : y.call(a, "error", e), y.call(a, "loadend");
            }
          });
          m.set(this, e);
        }
      }, {
        key: "setRequestHeader",
        value: function value(e, t) {
          var n = p.get(this);
          n[e] = t, p.set(this, n);
        }
      }, {
        key: "addEventListener",
        value: function value(e, t) {
          var n;
          "function" == typeof t && (n = this, this["on" + e] = function (e) {
            t.call(n, e);
          });
        }
      }]) && a(e.prototype, t), n && a(e, n), Object.defineProperty(e, "prototype", {
        writable: !1
      }), c;
    }();
    (n.default = e).UNSEND = 0, e.OPENED = 1, e.HEADERS_RECEIVED = 2, e.LOADING = 3, e.DONE = 4, t.exports = n.default;
  }, {
    "./EventTarget.js": 30
  }],
  45: [function (e, t, n) {
    "use strict";

    function a(e) {
      return (a = "function" == typeof Symbol && "symbol" == _typeof2(Symbol.iterator) ? function (e) {
        return _typeof2(e);
      } : function (e) {
        return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : _typeof2(e);
      })(e);
    }
    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = void 0;
    var r = function (e, t) {
        if (!t && e && e.__esModule) return e;
        if (null === e || "object" !== a(e) && "function" != typeof e) return {
          default: e
        };
        t = f(t);
        if (t && t.has(e)) return t.get(e);
        var n,
          r = {},
          o = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (n in e) {
          var i;
          "default" !== n && Object.prototype.hasOwnProperty.call(e, n) && ((i = o ? Object.getOwnPropertyDescriptor(e, n) : null) && (i.get || i.set) ? Object.defineProperty(r, n, i) : r[n] = e[n]);
        }
        r.default = e, t && t.set(e, r);
        return r;
      }(e("./window")),
      o = l(e("./HTMLElement")),
      i = l(e("./HTMLVideoElement")),
      c = l(e("./Image")),
      u = l(e("./Audio")),
      s = l(e("./Canvas"));
    function l(e) {
      return e && e.__esModule ? e : {
        default: e
      };
    }
    function f(e) {
      if ("function" != typeof WeakMap) return null;
      var t = new WeakMap(),
        n = new WeakMap();
      return (f = function f(e) {
        return e ? n : t;
      })(e);
    }
    e("./EventIniter/index.js");
    var d = {},
      p = {
        readyState: "complete",
        visibilityState: "visible",
        documentElement: r,
        hidden: !1,
        style: {},
        location: r.location,
        ontouchstart: null,
        ontouchmove: null,
        ontouchend: null,
        head: new o.default("head"),
        body: new o.default("body"),
        createElement: function createElement(e) {
          return "canvas" === e ? new s.default() : "audio" === e ? new u.default() : "img" === e ? new c.default() : "video" === e ? new i.default() : new o.default(e);
        },
        createElementNS: function createElementNS(e, t) {
          return this.createElement(t);
        },
        getElementById: function getElementById(e) {
          return e === r.canvas.id ? r.canvas : null;
        },
        getElementsByTagName: function getElementsByTagName(e) {
          return "head" === e ? [p.head] : "body" === e ? [p.body] : "canvas" === e ? [r.canvas] : [];
        },
        getElementsByName: function getElementsByName(e) {
          return "head" === e ? [p.head] : "body" === e ? [p.body] : "canvas" === e ? [r.canvas] : [];
        },
        querySelector: function querySelector(e) {
          return "head" === e ? p.head : "body" === e ? p.body : "canvas" === e || e === "#".concat(r.canvas.id) ? r.canvas : null;
        },
        querySelectorAll: function querySelectorAll(e) {
          return "head" === e ? [p.head] : "body" === e ? [p.body] : "canvas" === e ? [r.canvas] : [];
        },
        addEventListener: function addEventListener(e, t) {
          d[e] || (d[e] = []), d[e].push(t);
        },
        removeEventListener: function removeEventListener(e, t) {
          var n = d[e];
          if (n && 0 < n.length) for (var r = n.length; r--;) if (n[r] === t) {
            n.splice(r, 1);
            break;
          }
        },
        dispatchEvent: function dispatchEvent(e) {
          var t = d[e.type];
          if (t) for (var n = 0; n < t.length; n++) t[n](e);
        }
      };
    n.default = p, t.exports = n.default;
  }, {
    "./Audio": 24,
    "./Canvas": 25,
    "./EventIniter/index.js": 29,
    "./HTMLElement": 34,
    "./HTMLVideoElement": 37,
    "./Image": 38,
    "./window": 51
  }],
  46: [function (e, t, n) {
    "use strict";

    function a(e) {
      return (a = "function" == typeof Symbol && "symbol" == _typeof2(Symbol.iterator) ? function (e) {
        return _typeof2(e);
      } : function (e) {
        return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : _typeof2(e);
      })(e);
    }
    var c = function (e, t) {
        if (!t && e && e.__esModule) return e;
        if (null === e || "object" !== a(e) && "function" != typeof e) return {
          default: e
        };
        t = s(t);
        if (t && t.has(e)) return t.get(e);
        var n,
          r = {},
          o = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (n in e) {
          var i;
          "default" !== n && Object.prototype.hasOwnProperty.call(e, n) && ((i = o ? Object.getOwnPropertyDescriptor(e, n) : null) && (i.get || i.set) ? Object.defineProperty(r, n, i) : r[n] = e[n]);
        }
        r.default = e, t && t.set(e, r);
        return r;
      }(e("./window")),
      u = r(e("./document"));
    r(e("./HTMLElement"));
    function r(e) {
      return e && e.__esModule ? e : {
        default: e
      };
    }
    function s(e) {
      if ("function" != typeof WeakMap) return null;
      var t = new WeakMap(),
        n = new WeakMap();
      return (s = function s(e) {
        return e ? n : t;
      })(e);
    }
    var l = GameGlobal;
    GameGlobal.__isAdapterInjected || (GameGlobal.__isAdapterInjected = !0, function () {
      c.document = u.default, c.addEventListener = function (e, t) {
        c.document.addEventListener(e, t);
      }, c.removeEventListener = function (e, t) {
        c.document.removeEventListener(e, t);
      }, c.dispatchEvent = c.document.dispatchEvent;
      var e = wx.getSystemInfoSync().platform;
      if ("undefined" == typeof __devtoolssubcontext && "devtools" === e) {
        for (var t in c) {
          var n = Object.getOwnPropertyDescriptor(l, t);
          n && !0 !== n.configurable || Object.defineProperty(window, t, {
            value: c[t]
          });
        }
        for (var r in c.document) {
          var o = Object.getOwnPropertyDescriptor(l.document, r);
          o && !0 !== o.configurable || Object.defineProperty(l.document, r, {
            value: c.document[r]
          });
        }
        window.parent = window;
      } else {
        for (var i in c) l[i] = c[i];
        l.window = c, window = l, window.top = window.parent = window;
      }
    }());
  }, {
    "./HTMLElement": 34,
    "./document": 45,
    "./window": 51
  }],
  47: [function (e, t, n) {
    "use strict";

    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = void 0, n.default = {
      get length() {
        return wx.getStorageInfoSync().keys.length;
      },
      key: function key(e) {
        return wx.getStorageInfoSync().keys[e];
      },
      getItem: function getItem(e) {
        return wx.getStorageSync(e);
      },
      setItem: function setItem(e, t) {
        return wx.setStorageSync(e, t);
      },
      removeItem: function removeItem(e) {
        wx.removeStorageSync(e);
      },
      clear: function clear() {
        wx.clearStorageSync();
      }
    }, t.exports = n.default;
  }, {}],
  48: [function (e, t, n) {
    "use strict";

    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = void 0;
    n.default = {
      href: "game.js",
      reload: function reload() {}
    }, t.exports = n.default;
  }, {}],
  49: [function (e, t, n) {
    "use strict";

    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = void 0;
    var r = e("./util/index.js"),
      o = wx.getSystemInfoSync();
    console.log(o);
    var i = o.system,
      a = o.platform,
      e = o.language,
      o = o.version,
      i = !!i && -1 !== i.toLowerCase().indexOf("android") ? "Android; CPU ".concat(i) : "iPhone; CPU iPhone OS ".concat(i, " like Mac OS X"),
      o = "Mozilla/5.0 (".concat(i, ") AppleWebKit/603.1.30 (KHTML, like Gecko) Mobile/14E8301 MicroMessenger/").concat(o, " MiniGame NetType/WIFI Language/").concat(e),
      c = {
        platform: a,
        language: e,
        appVersion: "5.0 (".concat(i, ") AppleWebKit/601.1.46 (KHTML, like Gecko) Version/9.0 Mobile/13B143 Safari/601.1"),
        userAgent: o,
        onLine: !0,
        geolocation: {
          getCurrentPosition: r.noop,
          watchPosition: r.noop,
          clearWatch: r.noop
        }
      };
    wx.onNetworkStatusChange && wx.onNetworkStatusChange(function (e) {
      c.onLine = e.isConnected;
    }), n.default = c, t.exports = n.default;
  }, {
    "./util/index.js": 50
  }],
  50: [function (e, t, n) {
    "use strict";

    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.noop = function () {};
  }, {}],
  51: [function (e, t, n) {
    "use strict";

    Object.defineProperty(n, "__esModule", {
      value: !0
    });
    var r = {
      canvas: !0,
      setTimeout: !0,
      setInterval: !0,
      clearTimeout: !0,
      clearInterval: !0,
      requestAnimationFrame: !0,
      cancelAnimationFrame: !0,
      navigator: !0,
      XMLHttpRequest: !0,
      WebSocket: !0,
      Image: !0,
      ImageBitmap: !0,
      Audio: !0,
      FileReader: !0,
      HTMLElement: !0,
      HTMLImageElement: !0,
      HTMLCanvasElement: !0,
      HTMLMediaElement: !0,
      HTMLAudioElement: !0,
      HTMLVideoElement: !0,
      WebGLRenderingContext: !0,
      TouchEvent: !0,
      MouseEvent: !0,
      DeviceMotionEvent: !0,
      localStorage: !0,
      location: !0
    };
    Object.defineProperty(n, "Audio", {
      enumerable: !0,
      get: function get() {
        return l.default;
      }
    }), Object.defineProperty(n, "DeviceMotionEvent", {
      enumerable: !0,
      get: function get() {
        return b.DeviceMotionEvent;
      }
    }), Object.defineProperty(n, "FileReader", {
      enumerable: !0,
      get: function get() {
        return f.default;
      }
    }), Object.defineProperty(n, "HTMLAudioElement", {
      enumerable: !0,
      get: function get() {
        return y.default;
      }
    }), Object.defineProperty(n, "HTMLCanvasElement", {
      enumerable: !0,
      get: function get() {
        return h.default;
      }
    }), Object.defineProperty(n, "HTMLElement", {
      enumerable: !0,
      get: function get() {
        return d.default;
      }
    }), Object.defineProperty(n, "HTMLImageElement", {
      enumerable: !0,
      get: function get() {
        return p.default;
      }
    }), Object.defineProperty(n, "HTMLMediaElement", {
      enumerable: !0,
      get: function get() {
        return m.default;
      }
    }), Object.defineProperty(n, "HTMLVideoElement", {
      enumerable: !0,
      get: function get() {
        return g.default;
      }
    }), Object.defineProperty(n, "Image", {
      enumerable: !0,
      get: function get() {
        return u.default;
      }
    }), Object.defineProperty(n, "ImageBitmap", {
      enumerable: !0,
      get: function get() {
        return s.default;
      }
    }), Object.defineProperty(n, "MouseEvent", {
      enumerable: !0,
      get: function get() {
        return b.MouseEvent;
      }
    }), Object.defineProperty(n, "TouchEvent", {
      enumerable: !0,
      get: function get() {
        return b.TouchEvent;
      }
    }), Object.defineProperty(n, "WebGLRenderingContext", {
      enumerable: !0,
      get: function get() {
        return v.default;
      }
    }), Object.defineProperty(n, "WebSocket", {
      enumerable: !0,
      get: function get() {
        return c.default;
      }
    }), Object.defineProperty(n, "XMLHttpRequest", {
      enumerable: !0,
      get: function get() {
        return a.default;
      }
    }), n.clearTimeout = n.clearInterval = n.canvas = n.cancelAnimationFrame = void 0, Object.defineProperty(n, "localStorage", {
      enumerable: !0,
      get: function get() {
        return w.default;
      }
    }), Object.defineProperty(n, "location", {
      enumerable: !0,
      get: function get() {
        return _.default;
      }
    }), Object.defineProperty(n, "navigator", {
      enumerable: !0,
      get: function get() {
        return i.default;
      }
    }), n.setTimeout = n.setInterval = n.requestAnimationFrame = void 0;
    var o = x(e("./Canvas")),
      i = x(e("./navigator")),
      a = x(e("./XMLHttpRequest")),
      c = x(e("./WebSocket")),
      u = x(e("./Image")),
      s = x(e("./ImageBitmap")),
      l = x(e("./Audio")),
      f = x(e("./FileReader")),
      d = x(e("./HTMLElement")),
      p = x(e("./HTMLImageElement")),
      h = x(e("./HTMLCanvasElement")),
      m = x(e("./HTMLMediaElement")),
      y = x(e("./HTMLAudioElement")),
      g = x(e("./HTMLVideoElement")),
      v = x(e("./WebGLRenderingContext")),
      b = e("./EventIniter/index.js"),
      w = x(e("./localStorage")),
      _ = x(e("./location")),
      E = e("./WindowProperties");
    function x(e) {
      return e && e.__esModule ? e : {
        default: e
      };
    }
    Object.keys(E).forEach(function (e) {
      "default" !== e && "__esModule" !== e && (Object.prototype.hasOwnProperty.call(r, e) || e in n && n[e] === E[e] || Object.defineProperty(n, e, {
        enumerable: !0,
        get: function get() {
          return E[e];
        }
      }));
    }), GameGlobal.screencanvas = GameGlobal.screencanvas || new o.default();
    var S = GameGlobal.screencanvas;
    n.canvas = S;
    var O = GameGlobal,
      T = O.setTimeout,
      N = O.setInterval,
      e = O.clearTimeout,
      o = O.clearInterval,
      S = O.requestAnimationFrame,
      O = O.cancelAnimationFrame;
    n.cancelAnimationFrame = O, n.requestAnimationFrame = S, n.clearInterval = o, n.clearTimeout = e, n.setInterval = N, n.setTimeout = T;
  }, {
    "./Audio": 24,
    "./Canvas": 25,
    "./EventIniter/index.js": 29,
    "./FileReader": 31,
    "./HTMLAudioElement": 32,
    "./HTMLCanvasElement": 33,
    "./HTMLElement": 34,
    "./HTMLImageElement": 35,
    "./HTMLMediaElement": 36,
    "./HTMLVideoElement": 37,
    "./Image": 38,
    "./ImageBitmap": 39,
    "./WebGLRenderingContext": 41,
    "./WebSocket": 42,
    "./WindowProperties": 43,
    "./XMLHttpRequest": 44,
    "./localStorage": 47,
    "./location": 48,
    "./navigator": 49
  }],
  52: [function (e, t, n) {
    "use strict";

    cc.Texture2D && (cc.Texture2D.prototype._checkPackable = function () {
      var e,
        t,
        n = cc.dynamicAtlasManager;
      n && (this._isCompressed() ? this._packable = !1 : (e = this.width, t = this.height, !this._image || e > n.maxFrameSize || t > n.maxFrameSize || this._getHash() !== n.Atlas.DEFAULT_HASH ? this._packable = !1 : this._image && this._image.getContext && (this._packable = !0)));
    });
  }, {}],
  53: [function (e, t, n) {
    "use strict";

    var s, l, f, r, o;
    cc && cc.VideoPlayer && cc.VideoPlayer.Impl && __globalAdapter.createVideo && (s = cc.Mat4, l = cc.mat4(), f = cc.mat4(), r = cc.VideoPlayer.Impl, o = cc.VideoPlayer.Impl.prototype, cc.VideoPlayer.prototype._updateVideoSource = function () {
      var t = this,
        n = this._clip;
      this.resourceType === cc.VideoPlayer.ResourceType.REMOTE ? this._impl.setURL(this.remoteURL, this._mute || 0 === this._volume) : n && (n._nativeAsset ? this._impl.setURL(n._nativeAsset, this._mute || 0 === this._volume) : cc.assetManager.postLoadNative(n, function (e) {
        e ? console.error(e.message, e.stack) : t._impl.setURL(n._nativeAsset, t._mute || 0 === t._volume);
      }));
    }, o._bindEvent = function () {
      var e = this._video,
        t = this;
      e && (e.onPlay(function () {
        t._video === e && (t._playing = !0, t._dispatchEvent(r.EventType.PLAYING));
      }), e.onEnded(function () {
        t._video === e && (t._playing = !1, t._currentTime = t._duration, t._dispatchEvent(r.EventType.COMPLETED));
      }), e.onPause(function () {
        t._video === e && (t._playing = !1, t._dispatchEvent(r.EventType.PAUSED));
      }), e.onTimeUpdate(function (e) {
        t._duration = e.duration, t._currentTime = e.position;
      }));
    }, o._unbindEvent = function () {
      var e = this._video;
      e && (e.offPlay(), e.offEnded(), e.offPause(), e.offTimeUpdate());
    }, o.setVisible = function (e) {
      var t = this._video;
      t && this._visible !== e && (t.width = e && this._actualWidth || 0, this._visible = e);
    }, o.createDomElementIfNeeded = function () {
      __globalAdapter.createVideo ? this._video || (this._video = __globalAdapter.createVideo(), this._video.showCenterPlayBtn = !1, this._video.controls = !1, this._duration = 0, this._currentTime = 0, this._loaded = !1, this.setVisible(!1), this._bindEvent()) : cc.warn("VideoPlayer not supported");
    }, o.setURL = function (e) {
      var t,
        n = this._video;
      n && n.src !== e && (n.stop(), this._unbindEvent(), n.autoplay = !0, n.src = e, n.muted = !0, (t = this)._loaded = !1, n.onPlay(function () {
        n.offPlay(), t._bindEvent(), n.stop(), n.muted = !1, t._loaded = !0, t._playing = !1, t._currentTime = 0, t._dispatchEvent(r.EventType.READY_TO_PLAY), n.autoplay = !1;
      }));
    }, o.getURL = function () {
      var e = this._video;
      return e ? e.src : "";
    }, o.play = function () {
      var e = this._video;
      e && this._visible && !this._playing && e.play();
    }, o.setStayOnBottom = function (e) {}, o.pause = function () {
      var e = this._video;
      this._playing && e && e.pause();
    }, o.resume = function () {
      var e = this._video;
      !this._playing && e && e.play();
    }, o.stop = function () {
      var t = this,
        e = this._video;
      e && this._visible && e.stop().then(function (e) {
        !e.errMsg || e.errMsg.includes("ok") ? (t._currentTime = 0, t._playing = !1, t._dispatchEvent(r.EventType.STOPPED)) : console.error("failed to stop video player");
      });
    }, o.setVolume = function (e) {}, o.seekTo = function (e) {
      var t = this._video;
      t && this._loaded && t.seek(e);
    }, o.isPlaying = function () {
      return this._playing;
    }, o.duration = function () {
      return this._duration;
    }, o.currentTime = function () {
      return this._currentTime;
    }, o.setKeepAspectRatioEnabled = function (e) {
      console.warn("On wechat game videoPlayer is always keep the aspect ratio");
    }, o.isKeepAspectRatioEnabled = function () {
      return !0;
    }, o.isFullScreenEnabled = function () {
      return this._fullScreenEnabled;
    }, o.setFullScreenEnabled = function (e) {
      var t = this._video;
      t && this._fullScreenEnabled !== e && (e ? t.requestFullScreen() : t.exitFullScreen(), this._fullScreenEnabled = e);
    }, o.enable = function () {
      this.setVisible(!0);
    }, o.disable = function () {
      this._playing && this._video.pause(), this.setVisible(!1);
    }, o.destroy = function () {
      this.disable(), this._unbindEvent(), this._video && (this._video.destroy(), this._video = void 0);
    }, o.updateMatrix = function (e) {
      var t, n, r, o, i, a, c, u;
      this._video && this._visible && (i = cc.Camera.findCamera(e)) && (e.getWorldMatrix(l), this._m00 === l.m[0] && this._m01 === l.m[1] && this._m04 === l.m[4] && this._m05 === l.m[5] && this._m12 === l.m[12] && this._m13 === l.m[13] && this._w === e._contentSize.width && this._h === e._contentSize.height || (this._m00 = l.m[0], this._m01 = l.m[1], this._m04 = l.m[4], this._m05 = l.m[5], this._m12 = l.m[12], this._m13 = l.m[13], this._w = e._contentSize.width, this._h = e._contentSize.height, i.getWorldToScreenMatrix2D(f), s.multiply(f, f, l), t = cc.view._scaleX, n = cc.view._scaleY, u = cc.view._devicePixelRatio, c = f.m[0] * (t /= u), a = f.m[5] * (n /= u), r = this._w * c, o = this._h * a, i = r * e._anchorPoint.x, c = o * e._anchorPoint.y, e = (a = cc.view._viewportRect).x / u, u = a.y / u, e = f.m[12] * t - i + e, c = f.m[13] * n - c + u, u = cc.view.getFrameSize().height, this._video.x = e, this._video.y = u - o - c, this._actualWidth = this._video.width = r, this._video.height = o));
    });
  }, {}],
  54: [function (e, t, n) {
    "use strict";

    e("./VideoPlayer"), e("./pc-adapter"), e("./Texture2D");
  }, {
    "./Texture2D": 52,
    "./VideoPlayer": 53,
    "./pc-adapter": 55
  }],
  55: [function (e, t, n) {
    "use strict";

    var r = wx.getSystemInfoSync(),
      i = cc.internal.inputManager,
      a = cc.internal.eventManager,
      c = cc.Event.EventKeyboard,
      u = cc.Event.EventMouse,
      o = {
        backspace: 8,
        tab: 9,
        enter: 13,
        shift: 16,
        control: 17,
        alt: 18,
        pause: 19,
        capslock: 20,
        escape: 27,
        " ": 32,
        pageup: 33,
        pagedown: 34,
        end: 35,
        home: 36,
        arrowleft: 37,
        arrowup: 38,
        arrowright: 39,
        arrowdown: 40,
        insert: 45,
        a: 65,
        b: 66,
        c: 67,
        d: 68,
        e: 69,
        f: 70,
        g: 71,
        h: 72,
        i: 73,
        j: 74,
        k: 75,
        l: 76,
        m: 77,
        n: 78,
        o: 79,
        p: 80,
        q: 81,
        r: 82,
        s: 83,
        t: 84,
        u: 85,
        v: 86,
        w: 87,
        x: 88,
        y: 89,
        z: 90,
        "*": 106,
        "+": 107,
        "-": 109,
        "/": 111,
        f1: 112,
        f2: 113,
        f3: 114,
        f4: 115,
        f5: 116,
        f6: 117,
        f7: 118,
        f8: 119,
        f9: 120,
        f10: 121,
        f11: 122,
        f12: 123,
        numlock: 144,
        scrolllock: 145,
        ";": 186,
        "=": 187,
        ",": 188,
        ".": 190,
        "`": 192,
        "[": 219,
        "\\": 220,
        "]": 221,
        "'": 222
      },
      s = {
        Delete: 46,
        Digit0: 48,
        Digit1: 49,
        Digit2: 50,
        Digit3: 51,
        Digit4: 52,
        Digit5: 53,
        Digit6: 54,
        Digit7: 55,
        Digit8: 56,
        Digit9: 57,
        Numpad0: 96,
        Numpad1: 97,
        Numpad2: 98,
        Numpad3: 99,
        Numpad4: 100,
        Numpad5: 101,
        Numpad6: 102,
        Numpad7: 103,
        Numpad8: 104,
        Numpad9: 105,
        NumpadDecimal: 110
      };
    function l(e) {
      var t = e.key.toLowerCase(),
        e = e.code;
      return /^\d$/.test(t) || "delete" === t ? s[e] : o[t] || 0;
    }
    __globalAdapter.isSubContext || "windows" !== r.platform || (i.registerSystemEvent = function () {
      var o;
      function e(e, n, r) {
        wx[e](function (e) {
          var t = i.getMouseEvent(e, o, n);
          t.setButton(e.button || 0), r(e, t), a.dispatchEvent(t);
        });
      }
      this._isRegisterEvent || (this._glView = cc.view, wx.onKeyDown(function (e) {
        return a.dispatchEvent(new c(l(e), !0));
      }), wx.onKeyUp(function (e) {
        return a.dispatchEvent(new c(l(e), !1));
      }), o = {
        top: 0,
        left: 0,
        width: window.innerWidth,
        height: window.innerHeight
      }, e("onMouseDown", u.DOWN, function (e, t) {
        i._mousePressed = !0, i.handleTouchesBegin([i.getTouchByXY(e.x, e.y, o)]);
      }), e("onMouseUp", u.UP, function (e, t) {
        i._mousePressed = !1, i.handleTouchesEnd([i.getTouchByXY(e.x, e.y, o)]);
      }), e("onMouseMove", u.MOVE, function (e, t) {
        i.handleTouchesMove([i.getTouchByXY(e.x, e.y, o)]), i._mousePressed || t.setButton(null);
      }), e("onWheel", u.SCROLL, function (e, t) {
        t.setScrollData(0, -e.deltaY);
      }), this._isRegisterEvent = !0);
    });
  }, {}],
  56: [function (e, t, n) {
    "use strict";

    wx.onError && wx.onError(function e(t) {
      wx.offError && wx.offError(e);
      var n,
        r,
        o,
        i = Math.random() < .01;
      !__globalAdapter.isSubContext && i && (!(n = wx.getSystemInfoSync()) || (r = cc.Canvas.instance.node) && ((o = new cc.Node()).color = cc.Color.BLACK, i = o.addComponent(cc.Label), o.height = r.height - 60, o.width = r.width - 60, i.overflow = cc.Label.Overflow.SHRINK, i.horizontalAlign = cc.Label.HorizontalAlign.LEFT, i.verticalAlign = cc.Label.VerticalAlign.TOP, i.fontSize = 24, i.string = "出错了，请截屏发送给游戏开发者（Please send this screenshot to the game developer）\nPlatform: WeChat " + n.version + "\nEngine: Cocos Creator v" + window.CocosEngine + "\nDevice: " + n.brand + " " + n.model + " System: " + n.system + "\nError:\n" + t.message, cc.LabelOutline && (o.addComponent(cc.LabelOutline).color = cc.Color.WHITE), o.once("touchend", function () {
        o.destroy(), setTimeout(function () {
          cc.director.resume();
        }, 1e3);
      }), o.parent = r, cc.director.pause()));
    });
  }, {}],
  57: [function (e, t, n) {
    "use strict";

    var o = wx.getFileSystemManager ? wx.getFileSystemManager() : null,
      r = /the maximum size of the file storage/,
      a = {
        fs: o,
        isOutOfStorage: function isOutOfStorage(e) {
          return r.test(e);
        },
        getUserDataPath: function getUserDataPath() {
          return wx.env.USER_DATA_PATH;
        },
        checkFsValid: function checkFsValid() {
          return !!o || (console.warn("can not get the file system!"), !1);
        },
        deleteFile: function deleteFile(t, n) {
          o.unlink({
            filePath: t,
            success: function success() {
              n && n(null);
            },
            fail: function fail(e) {
              console.warn("Delete file failed: path: ".concat(t, " message: ").concat(e.errMsg)), n && n(new Error(e.errMsg));
            }
          });
        },
        downloadFile: function downloadFile(t, e, n, r, o) {
          var i = {
            url: t,
            success: function success(e) {
              200 === e.statusCode ? o && o(null, e.tempFilePath || e.filePath) : (e.filePath && a.deleteFile(e.filePath), console.warn("Download file failed: path: ".concat(t, " message: ").concat(e.statusCode)), o && o(new Error(e.statusCode), null));
            },
            fail: function fail(e) {
              console.warn("Download file failed: path: ".concat(t, " message: ").concat(e.errMsg)), o && o(new Error(e.errMsg), null);
            }
          };
          e && (i.filePath = e), n && (i.header = n);
          i = wx.downloadFile(i);
          r && i.onProgressUpdate(r);
        },
        saveFile: function saveFile(t, e, n) {
          wx.saveFile({
            tempFilePath: t,
            filePath: e,
            success: function success(e) {
              n && n(null);
            },
            fail: function fail(e) {
              console.warn("Save file failed: path: ".concat(t, " message: ").concat(e.errMsg)), n && n(new Error(e.errMsg));
            }
          });
        },
        copyFile: function copyFile(t, e, n) {
          o.copyFile({
            srcPath: t,
            destPath: e,
            success: function success() {
              n && n(null);
            },
            fail: function fail(e) {
              console.warn("Copy file failed: path: ".concat(t, " message: ").concat(e.errMsg)), n && n(new Error(e.errMsg));
            }
          });
        },
        writeFile: function writeFile(t, e, n, r) {
          o.writeFile({
            filePath: t,
            encoding: n,
            data: e,
            success: function success() {
              r && r(null);
            },
            fail: function fail(e) {
              console.warn("Write file failed: path: ".concat(t, " message: ").concat(e.errMsg)), r && r(new Error(e.errMsg));
            }
          });
        },
        writeFileSync: function writeFileSync(t, e, n) {
          try {
            return o.writeFileSync(t, e, n), null;
          } catch (e) {
            return console.warn("Write file failed: path: ".concat(t, " message: ").concat(e.message)), new Error(e.message);
          }
        },
        readFile: function readFile(t, e, n) {
          o.readFile({
            filePath: t,
            encoding: e,
            success: function success(e) {
              n && n(null, e.data);
            },
            fail: function fail(e) {
              console.warn("Read file failed: path: ".concat(t, " message: ").concat(e.errMsg)), n && n(new Error(e.errMsg), null);
            }
          });
        },
        readDir: function readDir(t, n) {
          o.readdir({
            dirPath: t,
            success: function success(e) {
              n && n(null, e.files);
            },
            fail: function fail(e) {
              console.warn("Read directory failed: path: ".concat(t, " message: ").concat(e.errMsg)), n && n(new Error(e.errMsg), null);
            }
          });
        },
        readText: function readText(e, t) {
          a.readFile(e, "utf8", t);
        },
        readArrayBuffer: function readArrayBuffer(e, t) {
          a.readFile(e, "", t);
        },
        readJson: function readJson(r, o) {
          a.readFile(r, "utf8", function (t, e) {
            var n = null;
            if (!t) try {
              n = JSON.parse(e);
            } catch (e) {
              console.warn("Read json failed: path: ".concat(r, " message: ").concat(e.message)), t = new Error(e.message);
            }
            o && o(t, n);
          });
        },
        readJsonSync: function readJsonSync(t) {
          try {
            var e = o.readFileSync(t, "utf8");
            return JSON.parse(e);
          } catch (e) {
            return console.warn("Read json failed: path: ".concat(t, " message: ").concat(e.message)), new Error(e.message);
          }
        },
        makeDirSync: function makeDirSync(t, e) {
          try {
            return o.mkdirSync(t, e), null;
          } catch (e) {
            return console.warn("Make directory failed: path: ".concat(t, " message: ").concat(e.message)), new Error(e.message);
          }
        },
        rmdirSync: function rmdirSync(t, e) {
          try {
            o.rmdirSync(t, e);
          } catch (e) {
            return console.warn("rm directory failed: path: ".concat(t, " message: ").concat(e.message)), new Error(e.message);
          }
        },
        exists: function exists(e, t) {
          o.access({
            path: e,
            success: function success() {
              t && t(!0);
            },
            fail: function fail() {
              t && t(!1);
            }
          });
        },
        loadSubpackage: function loadSubpackage(t, e, n) {
          var r = wx.loadSubpackage({
            name: t,
            success: function success() {
              n && n();
            },
            fail: function fail(e) {
              console.warn("Load Subpackage failed: path: ".concat(t, " message: ").concat(e.errMsg)), n && n(new Error("Failed to load subpackage ".concat(t, ": ").concat(e.errMsg)));
            }
          });
          return e && r.onProgressUpdate(e), r;
        },
        unzip: function unzip(t, e, n) {
          o.unzip({
            zipFilePath: t,
            targetPath: e,
            success: function success() {
              n && n(null);
            },
            fail: function fail(e) {
              console.warn("unzip failed: path: ".concat(t, " message: ").concat(e.errMsg)), n && n(new Error("unzip failed: " + e.errMsg));
            }
          });
        }
      };
    window.fsUtils = t.exports = a;
  }, {}],
  58: [function (e, t, n) {
    "use strict";

    var o = window.__globalAdapter,
      r = wx.getSystemInfoSync(),
      i = o.adaptSys;
    Object.assign(o, {
      adaptSys: function adaptSys(e) {
        var t;
        i.call(this, e), "windows" === r.platform ? (e.isMobile = !1, e.os = e.OS_WINDOWS) : o.isDevTool && (-1 < (t = r.system.toLowerCase()).indexOf("android") ? e.os = e.OS_ANDROID : -1 < t.indexOf("ios") && (e.os = e.OS_IOS)), wx.getOpenDataContext ? e.platform = e.WECHAT_GAME : e.platform = e.WECHAT_GAME_SUB, e.getSafeAreaRect = function () {
          var e = cc.view,
            t = o.getSafeArea(),
            n = e.getFrameSize(),
            r = new cc.Vec2(t.left, t.bottom),
            t = new cc.Vec2(t.right, t.top),
            n = {
              left: 0,
              top: 0,
              width: n.width,
              height: n.height
            };
          return e.convertToLocationInView(r.x, r.y, n, r), e.convertToLocationInView(t.x, t.y, n, t), e._convertPointWithScale(r), e._convertPointWithScale(t), cc.rect(r.x, r.y, t.x - r.x, t.y - r.y);
        };
      }
    });
  }, {}],
  59: [function (e, t, n) {
    "use strict";

    var s,
      l,
      f,
      d,
      r,
      a,
      e = e("../../../common/utils");
    function p() {
      var e = wx.getSystemInfoSync();
      return e.deviceOrientation ? "landscape" === e.deviceOrientation : e.screenWidth > e.screenHeight;
    }
    window.__globalAdapter && (s = window.__globalAdapter, l = wx.getSystemInfoSync(), f = l.windowWidth, d = l.windowHeight, s.isSubContext = void 0 === wx.getOpenDataContext, s.isDevTool = "devtools" === l.platform, e.cloneMethod(s, wx, "getSystemInfoSync"), e.cloneMethod(s, wx, "onTouchStart"), e.cloneMethod(s, wx, "onTouchMove"), e.cloneMethod(s, wx, "onTouchEnd"), e.cloneMethod(s, wx, "onTouchCancel"), e.cloneMethod(s, wx, "createInnerAudioContext"), e.cloneMethod(s, wx, "onAudioInterruptionEnd"), e.cloneMethod(s, wx, "onAudioInterruptionBegin"), e.cloneMethod(s, wx, "createVideo"), e.cloneMethod(s, wx, "setPreferredFramesPerSecond"), e.cloneMethod(s, wx, "showKeyboard"), e.cloneMethod(s, wx, "hideKeyboard"), e.cloneMethod(s, wx, "updateKeyboard"), e.cloneMethod(s, wx, "onKeyboardInput"), e.cloneMethod(s, wx, "onKeyboardConfirm"), e.cloneMethod(s, wx, "onKeyboardComplete"), e.cloneMethod(s, wx, "offKeyboardInput"), e.cloneMethod(s, wx, "offKeyboardConfirm"), e.cloneMethod(s, wx, "offKeyboardComplete"), e.cloneMethod(s, wx, "getOpenDataContext"), e.cloneMethod(s, wx, "onMessage"), e.cloneMethod(s, wx, "getSharedCanvas"), e.cloneMethod(s, wx, "loadFont"), e.cloneMethod(s, wx, "onShow"), e.cloneMethod(s, wx, "onHide"), e.cloneMethod(s, wx, "onError"), e.cloneMethod(s, wx, "offError"), r = !1, a = 1, wx.onDeviceOrientationChange && wx.onDeviceOrientationChange(function (e) {
      "landscape" === e.value ? a = 1 : "landscapeReverse" === e.value && (a = -1);
    }), Object.assign(s, {
      startAccelerometer: function startAccelerometer(i) {
        r ? wx.startAccelerometer && wx.startAccelerometer({
          fail: function fail(e) {
            console.error("start accelerometer failed", e);
          }
        }) : (r = !0, wx.onAccelerometerChange && wx.onAccelerometerChange(function (e) {
          var t,
            n = {},
            r = e.x,
            o = e.y;
          p() && (t = r, r = -o, o = t), n.x = r * a, n.y = o * a, n.z = e.z, i && i(n);
        }));
      },
      stopAccelerometer: function stopAccelerometer() {
        wx.stopAccelerometer && wx.stopAccelerometer({
          fail: function fail(e) {
            console.error("stop accelerometer failed", e);
          }
        });
      }
    }), s.getSafeArea = function () {
      var e,
        t,
        n = l.safeArea,
        r = n.top,
        o = n.left,
        i = n.bottom,
        a = n.right,
        c = n.width,
        u = n.height;
      return "ios" === l.platform && !s.isDevTool && p() && (e = r, t = o, n = u, r = d - a, o = e, i = d - t - (t = f - (e = i)), a = e, u = c - t, c = n), {
        top: r,
        left: o,
        bottom: i,
        right: a,
        width: c,
        height: u
      };
    });
  }, {
    "../../../common/utils": 18
  }]
}, {}, [23]); 
 			});
 		define("assets/internal/index.js", function(require, module, exports){ 			
"use strict";

(function r(e, n, t) {
  function i(u, f) {
    if (!n[u]) {
      if (!e[u]) {
        var _ = u.split("/");
        if (_ = _[_.length - 1], !e[_]) {
          var p = "function" == typeof __require && __require;
          if (!f && p) return p(_, !0);
          if (o) return o(_, !0);
          throw new Error("Cannot find module '" + u + "'");
        }
        u = _;
      }
      var a = n[u] = {
        exports: {}
      };
      e[u][0].call(a.exports, function (r) {
        return i(e[u][1][r] || r);
      }, a, a.exports, r, e, n, t);
    }
    return n[u].exports;
  }
  for (var o = "function" == typeof __require && __require, u = 0; u < t.length; u++) i(t[u]);
  return i;
})({}, {}, []);
//# sourceMappingURL=index.js.map 
 			});
 		define("assets/start-scene/index.js", function(require, module, exports){ 			
"use strict";

require("../../@babel/runtime/helpers/Arrayincludes");
var _regeneratorRuntime2 = require("../../@babel/runtime/helpers/regeneratorRuntime");
var _classCallCheck2 = require("../../@babel/runtime/helpers/classCallCheck");
var _createClass2 = require("../../@babel/runtime/helpers/createClass");
var _possibleConstructorReturn2 = require("../../@babel/runtime/helpers/possibleConstructorReturn");
var _getPrototypeOf2 = require("../../@babel/runtime/helpers/getPrototypeOf");
var _inherits2 = require("../../@babel/runtime/helpers/inherits");
var _defineProperty2 = require("../../@babel/runtime/helpers/defineProperty");
var _slicedToArray2 = require("../../@babel/runtime/helpers/slicedToArray");
var _createForOfIteratorHelper2 = require("../../@babel/runtime/helpers/createForOfIteratorHelper");
var _toConsumableArray2 = require("../../@babel/runtime/helpers/toConsumableArray");
var _typeof2 = require("../../@babel/runtime/helpers/typeof");
function _callSuper(_this, derived, args) {
  function isNativeReflectConstruct() {
    if (typeof Reflect === "undefined" || !Reflect.construct) return false;
    if (Reflect.construct.sham) return false;
    if (typeof Proxy === "function") return true;
    try {
      return !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {}));
    } catch (e) {
      return false;
    }
  }
  derived = _getPrototypeOf2(derived);
  return _possibleConstructorReturn2(_this, isNativeReflectConstruct() ? Reflect.construct(derived, args || [], _getPrototypeOf2(_this).constructor) : derived.apply(_this, args));
}
window.__require = function e(t, i, a) {
  function n(s, o) {
    if (!i[s]) {
      if (!t[s]) {
        var c = s.split("/");
        if (c = c[c.length - 1], !t[c]) {
          var l = "function" == typeof __require && __require;
          if (!o && l) return l(c, !0);
          if (r) return r(c, !0);
          throw new Error("Cannot find module '" + s + "'");
        }
        s = c;
      }
      var u = i[s] = {
        exports: {}
      };
      t[s][0].call(u.exports, function (e) {
        return n(t[s][1][e] || e);
      }, u, u.exports, e, t, i, a);
    }
    return i[s].exports;
  }
  for (var r = "function" == typeof __require && __require, s = 0; s < a.length; s++) n(a[s]);
  return n;
}({
  1: [function (e, t, i) {
    var a;
    a = function a(e) {
      e.version = "1.2.2";
      var t = function () {
          for (var e = 0, t = new Array(256), i = 0; 256 != i; ++i) e = 1 & (e = 1 & (e = 1 & (e = 1 & (e = 1 & (e = 1 & (e = 1 & (e = 1 & (e = i) ? -306674912 ^ e >>> 1 : e >>> 1) ? -306674912 ^ e >>> 1 : e >>> 1) ? -306674912 ^ e >>> 1 : e >>> 1) ? -306674912 ^ e >>> 1 : e >>> 1) ? -306674912 ^ e >>> 1 : e >>> 1) ? -306674912 ^ e >>> 1 : e >>> 1) ? -306674912 ^ e >>> 1 : e >>> 1) ? -306674912 ^ e >>> 1 : e >>> 1, t[i] = e;
          return "undefined" != typeof Int32Array ? new Int32Array(t) : t;
        }(),
        i = function (e) {
          var t = 0,
            i = 0,
            a = 0,
            n = "undefined" != typeof Int32Array ? new Int32Array(4096) : new Array(4096);
          for (a = 0; 256 != a; ++a) n[a] = e[a];
          for (a = 0; 256 != a; ++a) for (i = e[a], t = 256 + a; t < 4096; t += 256) i = n[t] = i >>> 8 ^ e[255 & i];
          var r = [];
          for (a = 1; 16 != a; ++a) r[a - 1] = "undefined" != typeof Int32Array ? n.subarray(256 * a, 256 * a + 256) : n.slice(256 * a, 256 * a + 256);
          return r;
        }(t),
        a = i[0],
        n = i[1],
        r = i[2],
        s = i[3],
        o = i[4],
        c = i[5],
        l = i[6],
        u = i[7],
        h = i[8],
        p = i[9],
        d = i[10],
        f = i[11],
        m = i[12],
        g = i[13],
        y = i[14];
      e.table = t, e.bstr = function (e, i) {
        for (var a = -1 ^ i, n = 0, r = e.length; n < r;) a = a >>> 8 ^ t[255 & (a ^ e.charCodeAt(n++))];
        return ~a;
      }, e.buf = function (e, i) {
        for (var v = -1 ^ i, b = e.length - 15, _ = 0; _ < b;) v = y[e[_++] ^ 255 & v] ^ g[e[_++] ^ v >> 8 & 255] ^ m[e[_++] ^ v >> 16 & 255] ^ f[e[_++] ^ v >>> 24] ^ d[e[_++]] ^ p[e[_++]] ^ h[e[_++]] ^ u[e[_++]] ^ l[e[_++]] ^ c[e[_++]] ^ o[e[_++]] ^ s[e[_++]] ^ r[e[_++]] ^ n[e[_++]] ^ a[e[_++]] ^ t[e[_++]];
        for (b += 15; _ < b;) v = v >>> 8 ^ t[255 & (v ^ e[_++])];
        return ~v;
      }, e.str = function (e, i) {
        for (var a = -1 ^ i, n = 0, r = e.length, s = 0, o = 0; n < r;) (s = e.charCodeAt(n++)) < 128 ? a = a >>> 8 ^ t[255 & (a ^ s)] : s < 2048 ? a = (a = a >>> 8 ^ t[255 & (a ^ (192 | s >> 6 & 31))]) >>> 8 ^ t[255 & (a ^ (128 | 63 & s))] : s >= 55296 && s < 57344 ? (s = 64 + (1023 & s), o = 1023 & e.charCodeAt(n++), a = (a = (a = (a = a >>> 8 ^ t[255 & (a ^ (240 | s >> 8 & 7))]) >>> 8 ^ t[255 & (a ^ (128 | s >> 2 & 63))]) >>> 8 ^ t[255 & (a ^ (128 | o >> 6 & 15 | (3 & s) << 4))]) >>> 8 ^ t[255 & (a ^ (128 | 63 & o))]) : a = (a = (a = a >>> 8 ^ t[255 & (a ^ (224 | s >> 12 & 15))]) >>> 8 ^ t[255 & (a ^ (128 | s >> 6 & 63))]) >>> 8 ^ t[255 & (a ^ (128 | 63 & s))];
        return ~a;
      };
    }, "undefined" == typeof DO_NOT_EXPORT_CRC ? "object" == _typeof2(i) ? a(i) : "function" == typeof define && define.amd ? define(function () {
      var e = {};
      return a(e), e;
    }) : a({}) : a({});
  }, {}],
  2: [function (e, t) {
    "use strict";

    var i = new RegExp("(%[a-f0-9]{2})|([^%]+?)", "gi"),
      a = new RegExp("(%[a-f0-9]{2})+", "gi");
    function n(e, t) {
      try {
        return [decodeURIComponent(e.join(""))];
      } catch (r) {}
      if (1 === e.length) return e;
      t = t || 1;
      var i = e.slice(0, t),
        a = e.slice(t);
      return Array.prototype.concat.call([], n(i), n(a));
    }
    function r(e) {
      try {
        return decodeURIComponent(e);
      } catch (r) {
        for (var t = e.match(i) || [], a = 1; a < t.length; a++) t = (e = n(t, a).join("")).match(i) || [];
        return e;
      }
    }
    function s(e) {
      for (var t = {
          "%FE%FF": "\uFFFD\uFFFD",
          "%FF%FE": "\uFFFD\uFFFD"
        }, i = a.exec(e); i;) {
        try {
          t[i[0]] = decodeURIComponent(i[0]);
        } catch (l) {
          var n = r(i[0]);
          n !== i[0] && (t[i[0]] = n);
        }
        i = a.exec(e);
      }
      t["%C2"] = "\uFFFD";
      for (var s = Object.keys(t), o = 0; o < s.length; o++) {
        var c = s[o];
        e = e.replace(new RegExp(c, "g"), t[c]);
      }
      return e;
    }
    t.exports = function (e) {
      if ("string" != typeof e) throw new TypeError("Expected `encodedURI` to be of type `string`, got `" + _typeof2(e) + "`");
      try {
        return e = e.replace(/\+/g, " "), decodeURIComponent(e);
      } catch (t) {
        return s(e);
      }
    };
  }, {}],
  3: [function (e, t) {
    "use strict";

    t.exports = function (e, t) {
      for (var i = {}, a = Object.keys(e), n = Array.isArray(t), r = 0; r < a.length; r++) {
        var s = a[r],
          o = e[s];
        (n ? -1 !== t.indexOf(s) : t(s, o, e)) && (i[s] = o);
      }
      return i;
    };
  }, {}],
  4: [function (e, t, i) {
    "use strict";

    var a = e("strict-uri-encode"),
      n = e("decode-uri-component"),
      r = e("split-on-first"),
      s = e("filter-obj"),
      o = function o(e) {
        return null == e;
      },
      c = Symbol("encodeFragmentIdentifier");
    function l(e) {
      switch (e.arrayFormat) {
        case "index":
          return function (t) {
            return function (i, a) {
              var n = i.length;
              return void 0 === a || e.skipNull && null === a || e.skipEmptyString && "" === a ? i : null === a ? [].concat(_toConsumableArray2(i), [[p(t, e), "[", n, "]"].join("")]) : [].concat(_toConsumableArray2(i), [[p(t, e), "[", p(n, e), "]=", p(a, e)].join("")]);
            };
          };
        case "bracket":
          return function (t) {
            return function (i, a) {
              return void 0 === a || e.skipNull && null === a || e.skipEmptyString && "" === a ? i : null === a ? [].concat(_toConsumableArray2(i), [[p(t, e), "[]"].join("")]) : [].concat(_toConsumableArray2(i), [[p(t, e), "[]=", p(a, e)].join("")]);
            };
          };
        case "colon-list-separator":
          return function (t) {
            return function (i, a) {
              return void 0 === a || e.skipNull && null === a || e.skipEmptyString && "" === a ? i : null === a ? [].concat(_toConsumableArray2(i), [[p(t, e), ":list="].join("")]) : [].concat(_toConsumableArray2(i), [[p(t, e), ":list=", p(a, e)].join("")]);
            };
          };
        case "comma":
        case "separator":
        case "bracket-separator":
          {
            var _t = "bracket-separator" === e.arrayFormat ? "[]=" : "=";
            return function (i) {
              return function (a, n) {
                return void 0 === n || e.skipNull && null === n || e.skipEmptyString && "" === n ? a : (n = null === n ? "" : n, 0 === a.length ? [[p(i, e), _t, p(n, e)].join("")] : [[a, p(n, e)].join(e.arrayFormatSeparator)]);
              };
            };
          }
        default:
          return function (t) {
            return function (i, a) {
              return void 0 === a || e.skipNull && null === a || e.skipEmptyString && "" === a ? i : null === a ? [].concat(_toConsumableArray2(i), [p(t, e)]) : [].concat(_toConsumableArray2(i), [[p(t, e), "=", p(a, e)].join("")]);
            };
          };
      }
    }
    function u(e) {
      var t;
      switch (e.arrayFormat) {
        case "index":
          return function (e, i, a) {
            t = /\[(\d*)\]$/.exec(e), e = e.replace(/\[\d*\]$/, ""), t ? (void 0 === a[e] && (a[e] = {}), a[e][t[1]] = i) : a[e] = i;
          };
        case "bracket":
          return function (e, i, a) {
            t = /(\[\])$/.exec(e), e = e.replace(/\[\]$/, ""), t ? void 0 !== a[e] ? a[e] = [].concat(a[e], i) : a[e] = [i] : a[e] = i;
          };
        case "colon-list-separator":
          return function (e, i, a) {
            t = /(:list)$/.exec(e), e = e.replace(/:list$/, ""), t ? void 0 !== a[e] ? a[e] = [].concat(a[e], i) : a[e] = [i] : a[e] = i;
          };
        case "comma":
        case "separator":
          return function (t, i, a) {
            var n = "string" == typeof i && i.includes(e.arrayFormatSeparator),
              r = "string" == typeof i && !n && d(i, e).includes(e.arrayFormatSeparator);
            i = r ? d(i, e) : i;
            var s = n || r ? i.split(e.arrayFormatSeparator).map(function (t) {
              return d(t, e);
            }) : null === i ? i : d(i, e);
            a[t] = s;
          };
        case "bracket-separator":
          return function (t, i, a) {
            var n = /(\[\])$/.test(t);
            if (t = t.replace(/\[\]$/, ""), !n) return void (a[t] = i ? d(i, e) : i);
            var r = null === i ? [] : i.split(e.arrayFormatSeparator).map(function (t) {
              return d(t, e);
            });
            void 0 !== a[t] ? a[t] = [].concat(a[t], r) : a[t] = r;
          };
        default:
          return function (e, t, i) {
            void 0 !== i[e] ? i[e] = [].concat(i[e], t) : i[e] = t;
          };
      }
    }
    function h(e) {
      if ("string" != typeof e || 1 !== e.length) throw new TypeError("arrayFormatSeparator must be single character string");
    }
    function p(e, t) {
      return t.encode ? t.strict ? a(e) : encodeURIComponent(e) : e;
    }
    function d(e, t) {
      return t.decode ? n(e) : e;
    }
    function f(e) {
      return Array.isArray(e) ? e.sort() : "object" == _typeof2(e) ? f(Object.keys(e)).sort(function (e, t) {
        return Number(e) - Number(t);
      }).map(function (t) {
        return e[t];
      }) : e;
    }
    function m(e) {
      var t = e.indexOf("#");
      return -1 !== t && (e = e.slice(0, t)), e;
    }
    function g(e) {
      var t = "";
      var i = e.indexOf("#");
      return -1 !== i && (t = e.slice(i)), t;
    }
    function y(e) {
      var t = (e = m(e)).indexOf("?");
      return -1 === t ? "" : e.slice(t + 1);
    }
    function v(e, t) {
      return t.parseNumbers && !Number.isNaN(Number(e)) && "string" == typeof e && "" !== e.trim() ? e = Number(e) : !t.parseBooleans || null === e || "true" !== e.toLowerCase() && "false" !== e.toLowerCase() || (e = "true" === e.toLowerCase()), e;
    }
    function b(e, t) {
      h((t = Object.assign({
        decode: !0,
        sort: !0,
        arrayFormat: "none",
        arrayFormatSeparator: ",",
        parseNumbers: !1,
        parseBooleans: !1
      }, t)).arrayFormatSeparator);
      var i = u(t),
        a = Object.create(null);
      if ("string" != typeof e) return a;
      if (!(e = e.trim().replace(/^[?#&]/, ""))) return a;
      var _iterator = _createForOfIteratorHelper2(e.split("&")),
        _step;
      try {
        for (_iterator.s(); !(_step = _iterator.n()).done;) {
          var _n2 = _step.value;
          if ("" === _n2) continue;
          var _r = r(t.decode ? _n2.replace(/\+/g, " ") : _n2, "="),
            _r2 = _slicedToArray2(_r, 2),
            _e2 = _r2[0],
            _s = _r2[1];
          _s = void 0 === _s ? null : ["comma", "separator", "bracket-separator"].includes(t.arrayFormat) ? _s : d(_s, t), i(d(_e2, t), _s, a);
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
      for (var _i = 0, _Object$keys = Object.keys(a); _i < _Object$keys.length; _i++) {
        var _n = _Object$keys[_i];
        var _e = a[_n];
        if ("object" == _typeof2(_e) && null !== _e) for (var _i2 = 0, _Object$keys2 = Object.keys(_e); _i2 < _Object$keys2.length; _i2++) {
          var _i3 = _Object$keys2[_i2];
          _e[_i3] = v(_e[_i3], t);
        } else a[_n] = v(_e, t);
      }
      return !1 === t.sort ? a : (!0 === t.sort ? Object.keys(a).sort() : Object.keys(a).sort(t.sort)).reduce(function (e, t) {
        var i = a[t];
        return Boolean(i) && "object" == _typeof2(i) && !Array.isArray(i) ? e[t] = f(i) : e[t] = i, e;
      }, Object.create(null));
    }
    i.extract = y, i.parse = b, i.stringify = function (e, t) {
      if (!e) return "";
      h((t = Object.assign({
        encode: !0,
        strict: !0,
        arrayFormat: "none",
        arrayFormatSeparator: ","
      }, t)).arrayFormatSeparator);
      var i = function i(_i4) {
          return t.skipNull && o(e[_i4]) || t.skipEmptyString && "" === e[_i4];
        },
        a = l(t),
        n = {};
      for (var _i5 = 0, _Object$keys3 = Object.keys(e); _i5 < _Object$keys3.length; _i5++) {
        var _s2 = _Object$keys3[_i5];
        i(_s2) || (n[_s2] = e[_s2]);
      }
      var r = Object.keys(n);
      return !1 !== t.sort && r.sort(t.sort), r.map(function (i) {
        var n = e[i];
        return void 0 === n ? "" : null === n ? p(i, t) : Array.isArray(n) ? 0 === n.length && "bracket-separator" === t.arrayFormat ? p(i, t) + "[]" : n.reduce(a(i), []).join("&") : p(i, t) + "=" + p(n, t);
      }).filter(function (e) {
        return e.length > 0;
      }).join("&");
    }, i.parseUrl = function (e, t) {
      t = Object.assign({
        decode: !0
      }, t);
      var _r3 = r(e, "#"),
        _r4 = _slicedToArray2(_r3, 2),
        i = _r4[0],
        a = _r4[1];
      return Object.assign({
        url: i.split("?")[0] || "",
        query: b(y(e), t)
      }, t && t.parseFragmentIdentifier && a ? {
        fragmentIdentifier: d(a, t)
      } : {});
    }, i.stringifyUrl = function (e, t) {
      t = Object.assign(_defineProperty2({
        encode: !0,
        strict: !0
      }, c, !0), t);
      var a = m(e.url).split("?")[0] || "",
        n = i.extract(e.url),
        r = i.parse(n, {
          sort: !1
        }),
        s = Object.assign(r, e.query);
      var o = i.stringify(s, t);
      o && (o = "?".concat(o));
      var l = g(e.url);
      return e.fragmentIdentifier && (l = "#".concat(t[c] ? p(e.fragmentIdentifier, t) : e.fragmentIdentifier)), "".concat(a).concat(o).concat(l);
    }, i.pick = function (e, t, a) {
      a = Object.assign(_defineProperty2({
        parseFragmentIdentifier: !0
      }, c, !1), a);
      var _i$parseUrl = i.parseUrl(e, a),
        n = _i$parseUrl.url,
        r = _i$parseUrl.query,
        o = _i$parseUrl.fragmentIdentifier;
      return i.stringifyUrl({
        url: n,
        query: s(r, t),
        fragmentIdentifier: o
      }, a);
    }, i.exclude = function (e, t, a) {
      var n = Array.isArray(t) ? function (e) {
        return !t.includes(e);
      } : function (e, i) {
        return !t(e, i);
      };
      return i.pick(e, n, a);
    };
  }, {
    "decode-uri-component": 2,
    "filter-obj": 3,
    "split-on-first": 5,
    "strict-uri-encode": 6
  }],
  5: [function (e, t) {
    "use strict";

    t.exports = function (e, t) {
      if ("string" != typeof e || "string" != typeof t) throw new TypeError("Expected the arguments to be of type `string`");
      if ("" === t) return [e];
      var i = e.indexOf(t);
      return -1 === i ? [e] : [e.slice(0, i), e.slice(i + t.length)];
    };
  }, {}],
  6: [function (e, t) {
    "use strict";

    t.exports = function (e) {
      return encodeURIComponent(e).replace(/[!'()*]/g, function (e) {
        return "%".concat(e.charCodeAt(0).toString(16).toUpperCase());
      });
    };
  }, {}],
  SpinePreviewMode: [function (e, t, i) {
    "use strict";

    cc._RF.push(t, "8c218VUmjBMTZeN3vW/KbZT", "SpinePreviewMode");
    var a = this && this.__decorate || function (e, t, i, a) {
      var n,
        r = arguments.length,
        s = r < 3 ? t : null === a ? a = Object.getOwnPropertyDescriptor(t, i) : a;
      if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, i, a);else for (var o = e.length - 1; o >= 0; o--) (n = e[o]) && (s = (r < 3 ? n(s) : r > 3 ? n(t, i, s) : n(t, i)) || s);
      return r > 3 && s && Object.defineProperty(t, i, s), s;
    };
    Object.defineProperty(i, "__esModule", {
      value: !0
    });
    var _cc$_decorator = cc._decorator,
      n = _cc$_decorator.ccclass,
      r = _cc$_decorator.property;
    var s = /*#__PURE__*/function (_cc$Component) {
      function s() {
        _classCallCheck2(this, s);
        return _callSuper(this, s, arguments);
      }
      _inherits2(s, _cc$Component);
      return _createClass2(s, null, [{
        key: "spinePreviewMode",
        value: function spinePreviewMode() {}
      }]);
    }(cc.Component);
    s = a([n], s), i.default = s, s.spinePreviewMode(), cc._RF.pop();
  }, {}],
  blockEditorPrefab: [function (e, t, i) {
    "use strict";

    cc._RF.push(t, "5c0a1NoiWZPf7dwBgQqTPdJ", "blockEditorPrefab");
    var a = this && this.__decorate || function (e, t, i, a) {
      var n,
        r = arguments.length,
        s = r < 3 ? t : null === a ? a = Object.getOwnPropertyDescriptor(t, i) : a;
      if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, i, a);else for (var o = e.length - 1; o >= 0; o--) (n = e[o]) && (s = (r < 3 ? n(s) : r > 3 ? n(t, i, s) : n(t, i)) || s);
      return r > 3 && s && Object.defineProperty(t, i, s), s;
    };
    Object.defineProperty(i, "__esModule", {
      value: !0
    });
    var _cc$_decorator2 = cc._decorator,
      n = _cc$_decorator2.ccclass,
      r = _cc$_decorator2.property;
    var s = /*#__PURE__*/function (_cc$Component2) {
      function s() {
        var _this2;
        _classCallCheck2(this, s);
        _this2 = _callSuper(this, s, arguments), _this2.layerNumber = null, _this2.blockImg = null, _this2.moldTypeText = null, _this2.rolNum = 0, _this2.rowNum = 0, _this2.layerIndex = 0, _this2.moldType = 0, _this2.deleteCallback = null;
        return _this2;
      }
      _inherits2(s, _cc$Component2);
      return _createClass2(s, [{
        key: "start",
        value: function start() {
          this.node.on(cc.Node.EventType.TOUCH_END, this.deleteBlock, this);
        }
      }, {
        key: "setBlockLayerNum",
        value: function setBlockLayerNum(e, t, i, a, n) {
          this.rolNum = e, this.rowNum = t, this.layerIndex = i, this.moldType = a, 2 == this.moldType ? this.moldTypeText.active = !0 : this.moldTypeText.active = !1, this.deleteCallback = n, this.layerNumber.node.active = !0, this.layerNumber.string = "" + this.layerIndex;
        }
      }, {
        key: "setBlockImgType",
        value: function setBlockImgType(e, t) {
          this.moldType = t, 2 == this.moldType ? this.moldTypeText.active = !0 : this.moldTypeText.active = !1, this.blockImg.active = 0 != e;
        }
      }, {
        key: "deleteBlock",
        value: function deleteBlock() {
          this.deleteCallback && this.deleteCallback(this.rolNum, this.rowNum, this.layerIndex);
        }
      }]);
    }(cc.Component);
    a([r(cc.Label)], s.prototype, "layerNumber", void 0), a([r(cc.Node)], s.prototype, "blockImg", void 0), a([r(cc.Node)], s.prototype, "moldTypeText", void 0), s = a([n], s), i.default = s, cc._RF.pop();
  }, {}],
  "build-only": [function (e, t, i) {
    "use strict";

    cc._RF.push(t, "6fe25/F/jFD/o2kJNhBQs/y", "build-only"), Object.defineProperty(i, "__esModule", {
      value: !0
    }), i.getBuildLocalIP = i.getBuildEnvName = i.isAliFarm = i.getLogLevel = i.getBuildNumber = i.isBeta3Env = i.isBetaEnv = void 0, i.isBetaEnv = function () {
      return !1;
    }, i.isBeta3Env = function () {
      return !1;
    }, i.getBuildNumber = function () {
      return 1111;
    }, i.getLogLevel = function () {
      return 1;
    }, i.isAliFarm = function () {
      return !1;
    }, i.getBuildEnvName = function () {
      return "undefined";
    }, i.getBuildLocalIP = function () {}, cc._RF.pop();
  }, {}],
  "client-event-key": [function (e, t, i) {
    "use strict";

    cc._RF.push(t, "55c2cupfTBFope+hhRTisfy", "client-event-key"), Object.defineProperty(i, "__esModule", {
      value: !0
    }), i.CmdEvents = void 0, i.CmdEvents = {
      UPDATE_SERVER_TIME: "update_server_time",
      NET_STATUS_CHANGE: "net_status_change",
      RE_CONNECTED: "re_connected",
      CHANGE_ACCOUNT: "CmdEvents.change_account",
      CreateRoleInfo: "CmdEvents.CreateRoleInfo",
      CreateRoleRst: "CmdEvents.CreateRoleRst",
      CHANGE_INFO: "CmdEvents.change_info",
      LoginSuccesss: "CmdEvents.LoginSuccesss",
      DIALOG_OPEN: "CmdEvents.dialog_open",
      DIALOG_CLOSE: "CmdEvents.dialog_close",
      DIALOG_EX_DESTROY: "CmdEvents.dialog_ex_destroy",
      SelectAvatar: "CmdEvents.SelectAvatar"
    }, cc._RF.pop();
  }, {}],
  "data-env": [function (e, t, i) {
    "use strict";

    cc._RF.push(t, "2af60/iE7lNdKoauwbjspyW", "data-env"), Object.defineProperty(i, "__esModule", {
      value: !0
    }), i.isLeitingOS = i.isLeitingCN = i.getLocalEnvConfig = i.getWssCacert = i.checkIsTest = i.isAlipayFarmOrTest = i.getEnvConfig = void 0;
    var a = e("./data-type"),
      n = e("./build-only"),
      r = e("../sdk/platform-utils");
    var s = a.ENV.beta,
      o = !1;
    {
      var _e3 = n.isBetaEnv();
      _e3 && (o = _e3, _e3 && (s = a.ENV.beta));
      var _t2 = n.isBeta3Env();
      _t2 && (o = _t2, _t2 && (s = a.ENV.beta3));
    }
    var c;
    (function (e) {
      e.Default = "192.168.31.96", e.BaiLu = "192.168.31.78", e.SongShu = "192.168.31.96", e.BaZhuaYu = "192.168.31.62", e.Baobao = "192.168.31.104", e.Panda = "192.168.31.216", e.Heizhu = "192.168.31.107";
    })(c || (c = {}));
    var l = c.BaZhuaYu;
    {
      console.log("old env = ", s);
      var _e4 = s;
      var _t3 = n.getBuildEnvName();
      console.log("build env name = ", _t3);
      var _i6 = ["local", "betaCloud"];
      if (_t3 && _i6.includes(_t3)) {
        var _i7 = _t3;
        _e4 = a.ENV[_i7], s = _e4, o = !0, console.log("build new env = ", _e4, "overrideEnv = ", o);
      }
      _e4 == a.ENV.local && n.getBuildLocalIP() && (l = n.getBuildLocalIP()), console.log("\u5F53\u524D\u73AF\u5883\uFF1AisBetaEnv:", n.isBetaEnv(), "overrideEnv:", o, "env:", s, "newEnv:", _e4);
    }
    var u = {
      local: {
        evn: a.ENV.local,
        host: ["http://".concat(l, ":8080")],
        ugcHost: "http://".concat(l, ":8088"),
        ugcResHost: "http://test-static.easygame2021.com/bazhuayu/",
        cfgHost: "https://cat-match-static.easygame2021.com/",
        reportPrefix: "local",
        socketHost: "ws://".concat(l, ":7101/sheep/ws"),
        wxShopHost: "http://127.0.0.1:8080",
        wxShopId: "66d0436742ed76c6212a7964"
      },
      beta: {
        evn: a.ENV.beta,
        host: ["https://beta-come-up.easygame2021.com"],
        ugcHost: "https://beta-game-ugc.easygame2021.com",
        cfgHost: "https://cat-match-static.easygame2021.com/",
        ugcResHost: "http://test-static.easygame2021.com/game-ugc-beta/JUGC3CSDBUMWD4MOQPSOT7/",
        socketHost: "wss://beta-come-up.easygame2021.com/gateway/ws",
        wxShopHost: "https://joyo-api.easygame2021.com",
        wxShopId: "66d0436742ed76c6212a7964",
        pem: "resources/ssl/cacert.pem",
        appId: "3a32e65098c4422ba0a85b8fa52ae770",
        reportPrefix: "beta",
        reportServerUrl: "https://shu.easygame2021.com"
      },
      beta3: {
        evn: a.ENV.beta3,
        host: ["https://beta-sheep-3.easygame2021.com"],
        ugcHost: "https://beta-game-ugc.easygame2021.com",
        cfgHost: "https://cat-match-static.easygame2021.com/",
        ugcResHost: "http://test-static.easygame2021.com/game-ugc-beta/JUGC3CSDBUMWD4MOQPSOT7/",
        socketHost: "wss://beta-sheep-3.easygame2021.com/ws",
        wxShopHost: "https://joyo-api.easygame2021.com",
        wxShopId: "66d0436742ed76c6212a7964",
        reportPrefix: "beta3"
      },
      betaLocal: {
        evn: a.ENV.betaLocal,
        host: ["http://local.easygame2021.com"],
        ugcHost: "https://beta-game-ugc.easygame2021.com",
        ugcResHost: "http://test-static.easygame2021.com/game-ugc-beta/JUGC3CSDBUMWD4MOQPSOT7/",
        cfgHost: "https://cat-match-static.easygame2021.com/",
        socketHost: "ws://local.easygame2021.com/gateway/ws",
        wxShopHost: "http://127.0.0.1:8080",
        pem: "resources/ssl/cacert.pem",
        appId: "3a32e65098c4422ba0a85b8fa52ae770",
        reportPrefix: "betaLocal",
        reportServerUrl: "https://shu.easygame2021.com"
      },
      betaK3s: {
        evn: a.ENV.betaK3s,
        host: ["http://k3s1.local.com"],
        ugcHost: "https://beta-game-ugc.easygame2021.com",
        ugcResHost: "http://test-static.easygame2021.com/game-ugc-beta/JUGC3CSDBUMWD4MOQPSOT7/",
        cfgHost: "https://cat-match-static.easygame2021.com/",
        reportPrefix: "local",
        socketHost: "ws://k3s1.local.com/gateway/ws"
      },
      betaK3s_2: {
        evn: a.ENV.betaK3s_2,
        host: ["http://k3s2.local.com"],
        ugcHost: "https://beta-game-ugc.easygame2021.com",
        ugcResHost: "http://test-static.easygame2021.com/game-ugc-beta/JUGC3CSDBUMWD4MOQPSOT7/",
        cfgHost: "https://cat-match-static.easygame2021.com/",
        reportPrefix: "local",
        socketHost: "ws://k3s2.local.com/gateway/ws"
      },
      betaPlayer: {
        evn: a.ENV.betaPlayer,
        host: ["https://beta-sheep-2.easygame2021.com"],
        ugcHost: "https://beta-game-ugc.easygame2021.com",
        ugcResHost: "http://test-static.easygame2021.com/game-ugc-beta/JUGC3CSDBUMWD4MOQPSOT7/",
        cfgHost: "https://cat-match-static.easygame2021.com/",
        socketHost: "wss://beta-sheep-2.easygame2021.com/gateway/ws",
        pem: "resources/ssl/cacert.pem",
        appId: "3a32e65098c4422ba0a85b8fa52ae770",
        reportPrefix: "betaPlayer",
        reportServerUrl: "https://shu.easygame2021.com"
      },
      betaFire: {
        evn: a.ENV.betaFire,
        host: ["https://beta-sheep-fire.easygame2021.com"],
        ugcHost: "https://beta-game-ugc.easygame2021.com",
        ugcResHost: "http://test-static.easygame2021.com/game-ugc-beta/JUGC3CSDBUMWD4MOQPSOT7/",
        cfgHost: "https://cat-match-static.easygame2021.com/",
        socketHost: "wss://beta-sheep-fire.easygame2021.com/gateway/ws",
        pem: "resources/ssl/cacert.pem",
        reportPrefix: "betaFire",
        reportServerUrl: "https://shu.easygame2021.com"
      },
      betaCloud: {
        evn: a.ENV.betaCloud,
        host: ["https://beta-sheep-cloud.easygame2021.com"],
        ugcHost: "https://beta-game-ugc.easygame2021.com",
        ugcResHost: "http://test-static.easygame2021.com/game-ugc-beta/JUGC3CSDBUMWD4MOQPSOT7/",
        cfgHost: "https://cat-match-static.easygame2021.com/",
        socketHost: "wss://beta-sheep-cloud.easygame2021.com/gateway/ws",
        wxShopHost: "https://beta-game-account.easygame2021.com",
        wxShopId: "66f3ce31114c474ce802d402",
        pem: "resources/ssl/cacert.pem",
        appId: "3a32e65098c4422ba0a85b8fa52ae770",
        reportPrefix: "betaCloud",
        reportServerUrl: "https://shu.easygame2021.com"
      },
      onlineWx: {
        evn: a.ENV.onlineWx,
        host: ["https://cat-match.easygame2021.com", "https://cat-match.jianyou2021.com"],
        ugcHost: "https://joyo-game-ugc.easygame2021.com",
        ugcResHost: "https://incubator-static.easygame2021.com/game-ugc/",
        cfgHost: "https://cat-match-static.easygame2021.com/",
        socketHost: "wss://cat-match.easygame2021.com/gateway/ws",
        wxShopHost: "https://joyo-api.easygame2021.com",
        wxShopId: "66d0436742ed76c6212a7964",
        pem: "resources/ssl/cacert.pem",
        reportPrefix: "wx",
        appId: "3a32e65098c4422ba0a85b8fa52ae770",
        reportServerUrl: "https://shu.easygame2021.com"
      },
      leiTing: {
        evn: a.ENV.leiTing,
        host: ["https://yanlgygameos.ltgamesglobal.net"],
        ugcHost: "https://joyo-game-ugc.easygame2021.com",
        ugcResHost: "https://incubator-static.easygame2021.com/game-ugc/",
        cfgHost: "https://yanlgydlos.ltgamesglobal.net/patch/release/",
        socketHost: "wss://cat-match.easygame2021.com/gateway/ws",
        pem: "resources/ssl/cacert.pem",
        appId: "93fba8e1364546e8aebde8645fc01124",
        reportServerUrl: "https://yanglgyosshushu.ltgamesglobal.net",
        reportPrefix: "leiting"
      },
      leiTingTest: {
        evn: a.ENV.leiTingTest,
        host: ["https://yanlgygameinneros.ltgamesglobal.net"],
        ugcHost: "https://beta-game-ugc.easygame2021.com",
        ugcResHost: "http://test-static.easygame2021.com/game-ugc-beta/JUGC3CSDBUMWD4MOQPSOT7/",
        cfgHost: "https://yanlgydlos.ltgamesglobal.net/patch/release/",
        socketHost: "wss://cat-match.easygame2021.com/gateway/ws",
        pem: "resources/ssl/cacert.pem",
        appId: "93fba8e1364546e8aebde8645fc01124",
        reportServerUrl: "https://yanglgyosshushu.ltgamesglobal.net",
        reportPrefix: "leiting_test"
      },
      leiTingCnTest: {
        evn: a.ENV.leiTingCnTest,
        host: ["https://yanglgygameinner.leiting.com"],
        ugcHost: "https://beta-game-ugc.easygame2021.com",
        ugcResHost: "http://test-static.easygame2021.com/game-ugc-beta/JUGC3CSDBUMWD4MOQPSOT7/",
        cfgHost: "https://cat-match-static.easygame2021.com/",
        socketHost: "wss://yanglgygameinner.leiting.com/gateway/ws",
        pem: "resources/ssl/cacert.pem",
        appId: "3a32e65098c4422ba0a85b8fa52ae770",
        reportServerUrl: "https://shu.easygame2021.com",
        reportPrefix: "leiting_cn_test"
      },
      leiTingCn: {
        evn: a.ENV.leiTingCn,
        host: ["https://cat-match.easygame2021.com", "https://cat-match.jianyou2021.com"],
        ugcHost: "https://joyo-game-ugc.easygame2021.com",
        ugcResHost: "https://incubator-static.easygame2021.com/game-ugc/",
        cfgHost: "https://cat-match-static.easygame2021.com/",
        socketHost: "wss://cat-match.easygame2021.com/gateway/ws",
        pem: "resources/ssl/cacert.pem",
        appId: "3a32e65098c4422ba0a85b8fa52ae770",
        reportServerUrl: "https://shu.easygame2021.com",
        reportPrefix: "leiting_cn"
      },
      onlineOppo: {
        evn: a.ENV.onlineOppo,
        host: ["https://cat-match.easygame2021.com", "https://cat-match.jianyou2021.com"],
        ugcHost: "https://joyo-game-ugc.easygame2021.com",
        ugcResHost: "https://incubator-static.easygame2021.com/game-ugc/",
        cfgHost: "https://cat-match-static.easygame2021.com/",
        socketHost: "wss://cat-match.easygame2021.com/gateway/ws",
        appId: "3a32e65098c4422ba0a85b8fa52ae770",
        reportServerUrl: "https://shu.easygame2021.com",
        reportPrefix: "oppo"
      },
      onlineVivo: {
        evn: a.ENV.onlineVivo,
        host: ["https://cat-match.easygame2021.com", "https://cat-match.jianyou2021.com"],
        ugcHost: "https://joyo-game-ugc.easygame2021.com",
        ugcResHost: "https://incubator-static.easygame2021.com/game-ugc/",
        cfgHost: "https://cat-match-static.easygame2021.com/",
        socketHost: "wss://cat-match.easygame2021.com/gateway/ws",
        appId: "3a32e65098c4422ba0a85b8fa52ae770",
        reportServerUrl: "https://shu.easygame2021.com",
        reportPrefix: "vivo"
      },
      onlineQq: {
        evn: a.ENV.onlineQq,
        host: ["https://cat-match.easygame2021.com", "https://cat-match.jianyou2021.com"],
        ugcHost: "https://joyo-game-ugc.easygame2021.com",
        ugcResHost: "https://incubator-static.easygame2021.com/game-ugc/",
        cfgHost: "https://cat-match-static.easygame2021.com/",
        socketHost: "wss://cat-match.easygame2021.com/gateway/ws",
        reportPrefix: "qq",
        appId: "3a32e65098c4422ba0a85b8fa52ae770",
        reportServerUrl: "https://shu.easygame2021.com"
      },
      onlineKs: {
        evn: a.ENV.onlineKs,
        host: ["https://cat-match.easygame2021.com", "https://cat-match.jianyou2021.com"],
        ugcHost: "https://joyo-game-ugc.easygame2021.com",
        ugcResHost: "https://incubator-static.easygame2021.com/game-ugc/",
        cfgHost: "https://cat-match-static.easygame2021.com/",
        socketHost: "wss://cat-match.easygame2021.com/gateway/ws",
        reportPrefix: "ks",
        appId: "3a32e65098c4422ba0a85b8fa52ae770",
        reportServerUrl: "https://shu.easygame2021.com"
      },
      onlineTt: {
        evn: a.ENV.onlineTt,
        host: ["https://cat-match.easygame2021.com", "https://cat-match.jianyou2021.com"],
        ugcHost: "https://joyo-game-ugc.easygame2021.com",
        ugcResHost: "https://incubator-static.easygame2021.com/game-ugc/",
        cfgHost: "https://cat-match-static.easygame2021.com/",
        socketHost: "wss://cat-match.easygame2021.com/gateway/ws",
        reportPrefix: "tt",
        appId: "3a32e65098c4422ba0a85b8fa52ae770",
        reportServerUrl: "https://shu.easygame2021.com"
      },
      onlineHw: {
        evn: a.ENV.onlineHw,
        host: ["https://cat-match.easygame2021.com", "https://cat-match.jianyou2021.com"],
        ugcHost: "https://joyo-game-ugc.easygame2021.com",
        ugcResHost: "https://incubator-static.easygame2021.com/game-ugc/",
        cfgHost: "https://cat-match-static.easygame2021.com/",
        socketHost: "wss://cat-match.easygame2021.com/gateway/ws",
        reportPrefix: "hw",
        appId: "3a32e65098c4422ba0a85b8fa52ae770",
        reportServerUrl: "https://shu.easygame2021.com"
      },
      onlineAlipay: {
        evn: a.ENV.onlineAlipay,
        host: ["https://cat-match.easygame2021.com", "https://cat-match.jianyou2021.com"],
        ugcHost: "https://joyo-game-ugc.easygame2021.com",
        ugcResHost: "https://incubator-static.easygame2021.com/game-ugc/",
        cfgHost: "https://cat-match-static.easygame2021.com/",
        socketHost: "wss://cat-match.easygame2021.com/gateway/ws",
        reportPrefix: "alipay",
        appId: "3a32e65098c4422ba0a85b8fa52ae770",
        reportServerUrl: "https://shu.easygame2021.com"
      },
      onlineAlipayFarm: {
        evn: a.ENV.onlineAlipayFarm,
        host: ["https://cat-match.easygame2021.com", "https://cat-match.jianyou2021.com"],
        ugcHost: "https://joyo-game-ugc.easygame2021.com",
        ugcResHost: "https://incubator-static.easygame2021.com/game-ugc/",
        cfgHost: "https://cat-match-static.easygame2021.com/",
        socketHost: "wss://cat-match.easygame2021.com/gateway/ws",
        reportPrefix: "alipay-farm",
        appId: "3a32e65098c4422ba0a85b8fa52ae770",
        reportServerUrl: "https://shu.easygame2021.com"
      },
      betaAlipayFarm: {
        evn: a.ENV.beta,
        host: ["https://beta-come-up.easygame2021.com"],
        ugcHost: "https://beta-game-ugc.easygame2021.com",
        ugcResHost: "http://test-static.easygame2021.com/game-ugc-beta/JUGC3CSDBUMWD4MOQPSOT7/",
        cfgHost: "https://cat-match-static.easygame2021.com/",
        socketHost: "wss://beta-come-up.easygame2021.com/gateway/ws",
        pem: "resources/ssl/cacert.pem",
        appId: "3a32e65098c4422ba0a85b8fa52ae770",
        reportPrefix: "beta",
        reportServerUrl: "https://shu.easygame2021.com"
      },
      onlineXhs: {
        evn: a.ENV.onlineXhs,
        host: ["https://cat-match.easygame2021.com", "https://cat-match.jianyou2021.com"],
        ugcHost: "https://joyo-game-ugc.easygame2021.com",
        ugcResHost: "https://incubator-static.easygame2021.com/game-ugc/",
        cfgHost: "https://cat-match-static.easygame2021.com/",
        socketHost: "wss://cat-match.easygame2021.com/gateway/ws",
        pem: "resources/ssl/cacert.pem",
        reportPrefix: "xhs",
        appId: "3a32e65098c4422ba0a85b8fa52ae770",
        reportServerUrl: "https://shu.easygame2021.com"
      },
      testXhs: {
        evn: a.ENV.testXhs,
        host: ["https://beta-sheep-cloud.easygame2021.com"],
        ugcHost: "https://beta-game-ugc.easygame2021.com",
        ugcResHost: "http://test-static.easygame2021.com/game-ugc-beta/JUGC3CSDBUMWD4MOQPSOT7/",
        cfgHost: "https://cat-match-static.easygame2021.com/",
        socketHost: "wss://beta-sheep-cloud.easygame2021.com/gateway/ws",
        pem: "resources/ssl/cacert.pem",
        reportPrefix: "xhs",
        appId: "3a32e65098c4422ba0a85b8fa52ae770",
        reportServerUrl: "https://shu.easygame2021.com"
      },
      onlineJd: {
        evn: a.ENV.onlineJd,
        host: ["https://cat-match.easygame2021.com", "https://cat-match.jianyou2021.com"],
        ugcHost: "https://joyo-game-ugc.easygame2021.com",
        ugcResHost: "https://incubator-static.easygame2021.com/game-ugc/",
        cfgHost: "https://cat-match-static.easygame2021.com/",
        socketHost: "wss://cat-match.easygame2021.com/gateway/ws",
        pem: "resources/ssl/cacert.pem",
        reportPrefix: "jd",
        appId: "3a32e65098c4422ba0a85b8fa52ae770",
        reportServerUrl: "https://shu.easygame2021.com"
      }
    };
    o || (r.default.isPlatform(r.Platform.wx) ? s = a.ENV.onlineWx : r.default.isPlatform(r.Platform.qq) ? s = a.ENV.onlineQq : r.default.isPlatform(r.Platform.ks) ? s = a.ENV.onlineKs : r.default.isPlatform(r.Platform.tt) ? s = a.ENV.onlineTt : r.default.isPlatform(r.Platform.oppo) ? s = a.ENV.onlineOppo : r.default.isPlatform(r.Platform.vivo) ? s = a.ENV.onlineVivo : r.default.isPlatform(r.Platform.hw) ? s = a.ENV.onlineHw : r.default.isPlatform(r.Platform.alipay) ? s = n.isAliFarm() ? a.ENV.onlineAlipayFarm : a.ENV.onlineAlipay : r.default.isPlatform(r.Platform.xhs) ? s = a.ENV.onlineXhs : r.default.isPlatform(r.Platform.android) || r.default.isPlatform(r.Platform.ios) ? s = a.ENV.leiTingCn : r.default.isPlatform(r.Platform.jd) && (s = a.ENV.onlineJd)), i.getEnvConfig = function () {
      return u[s];
    }, i.isAlipayFarmOrTest = function () {
      return [a.ENV.betaAlipayFarm, a.ENV.onlineAlipayFarm].indexOf(s) > -1;
    }, i.checkIsTest = function () {
      return [a.ENV.local, a.ENV.beta, a.ENV.beta3, a.ENV.betaLocal, a.ENV.betaK3s, a.ENV.betaK3s_2, a.ENV.betaPlayer, a.ENV.betaCloud].indexOf(s) > -1;
    }, i.getWssCacert = function () {
      var e = u[s].pem;
      return e && "" != e ? cc.url.raw(e) : "";
    }, i.getLocalEnvConfig = function (e) {
      return u[e];
    }, i.isLeitingCN = function () {
      return i.getEnvConfig().evn == a.ENV.leiTingCn || i.getEnvConfig().evn == a.ENV.leiTingCnTest;
    }, i.isLeitingOS = function () {
      return i.getEnvConfig().evn == a.ENV.leiTing || i.getEnvConfig().evn == a.ENV.leiTingTest;
    }, cc._RF.pop();
  }, {
    "../sdk/platform-utils": "platform-utils",
    "./build-only": "build-only",
    "./data-type": "data-type"
  }],
  "data-type": [function (e, t, i) {
    "use strict";

    cc._RF.push(t, "8cbe9Sgf2lHObO7pL4MBQTS", "data-type"), Object.defineProperty(i, "__esModule", {
      value: !0
    }), i.AppIdType = i.AppIdList = i.BundleName = i.SceneName = i.ENV = void 0, function (e) {
      e.local = "local", e.beta3 = "beta3", e.beta = "beta", e.betaLocal = "betaLocal", e.betaK3s = "betaK3s", e.onlineWx = "onlineWx", e.leiTing = "leiTing", e.leiTingTest = "leiTingTest", e.onlineOppo = "onlineOppo", e.onlineVivo = "onlineVivo", e.onlineQq = "onlineQq", e.onlineKs = "onlineKs", e.onlineTt = "onlineTt", e.onlineXhs = "onlineXhs", e.testXhs = "testXhs", e.leiTingCn = "leiTingCn", e.leiTingCnTest = "leiTingCnTest", e.onlineHw = "onlineHw", e.onlineAlipay = "onlineAlipay", e.onlineAlipayFarm = "onlineAlipayFarm", e.betaAlipayFarm = "betaAlipayFarm", e.betaPlayer = "betaPlayer", e.betaFire = "betaFire", e.betaCloud = "betaCloud", e.betaK3s_2 = "betaK3s_2", e.onlineJd = "onlineJd";
    }(i.ENV || (i.ENV = {})), function (e) {
      e.hotupdate = "hotupdate", e.main = "main", e.game = "game";
    }(i.SceneName || (i.SceneName = {})), function (e) {
      e.none = "none", e.localBundle = "local-bundle", e.scriptBundle = "script-bundle", e.resources = "resources", e.postcardBundle = "postcard-bundle";
    }(i.BundleName || (i.BundleName = {})), function (e) {
      e.beta1 = "wx0ec878b93ec3ee9e", e.beta2 = "wx28c165b3f6d18032", e.beta3 = "wx0df7f60b1fcc71f0", e.beta4 = "wx7f90cc9f7fdb8325", e.beta5 = "wx411b60cbef57d7be";
    }(i.AppIdList || (i.AppIdList = {})), function (e) {
      e[e.beta1 = 1] = "beta1", e[e.beta2 = 2] = "beta2", e[e.beta3 = 3] = "beta3", e[e.beta4 = 4] = "beta4", e[e.beta5 = 5] = "beta5";
    }(i.AppIdType || (i.AppIdType = {})), cc._RF.pop();
  }, {}],
  "main-start": [function (e, t, i) {
    "use strict";

    cc._RF.push(t, "d2102QPKMNPRJKA+uAaghgL", "main-start");
    var a = this && this.__decorate || function (e, t, i, a) {
        var n,
          r = arguments.length,
          s = r < 3 ? t : null === a ? a = Object.getOwnPropertyDescriptor(t, i) : a;
        if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, i, a);else for (var o = e.length - 1; o >= 0; o--) (n = e[o]) && (s = (r < 3 ? n(s) : r > 3 ? n(t, i, s) : n(t, i)) || s);
        return r > 3 && s && Object.defineProperty(t, i, s), s;
      },
      n = this && this.__awaiter || function (e, t, i, a) {
        return new (i || (i = Promise))(function (n, r) {
          function s(e) {
            try {
              c(a.next(e));
            } catch (t) {
              r(t);
            }
          }
          function o(e) {
            try {
              c(a.throw(e));
            } catch (t) {
              r(t);
            }
          }
          function c(e) {
            var t;
            e.done ? n(e.value) : (t = e.value, t instanceof i ? t : new i(function (e) {
              e(t);
            })).then(s, o);
          }
          c((a = a.apply(e, t || [])).next());
        });
      };
    Object.defineProperty(i, "__esModule", {
      value: !0
    });
    var r = e("./sdk/platform-utils"),
      s = e("crc-32"),
      o = e("query-string");
    t.exports = {
      MyCRC32: s,
      QS: o
    }, cc.macro.CLEANUP_IMAGE_CACHE = !1, cc.dynamicAtlasManager.enabled = !0;
    var _cc$_decorator3 = cc._decorator,
      c = _cc$_decorator3.ccclass,
      l = _cc$_decorator3.property;
    var u = /*#__PURE__*/function (_cc$Component3) {
      function u() {
        var _this3;
        _classCallCheck2(this, u);
        _this3 = _callSuper(this, u, arguments), _this3.container = null, _this3.loadProgressBar = null, _this3.descLabel = null, _this3.grass = null, _this3.loadErrorIndex = 0;
        return _this3;
      }
      _inherits2(u, _cc$Component3);
      return _createClass2(u, [{
        key: "start",
        value: function start() {
          this.startLoading(), cc.sys.localStorage.setItem("__start_time__", Date.now());
        }
      }, {
        key: "startLoading",
        value: function startLoading() {
          return n(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime2().mark(function _callee() {
            return _regeneratorRuntime2().wrap(function _callee$(_context) {
              while (1) switch (_context.prev = _context.next) {
                case 0:
                  this.loadProgressBar.progress = 0;
                  this.descLabel.string = "load Bundle start";
                  _context.t0 = r.default.supportSubPackage();
                  if (!_context.t0) {
                    _context.next = 6;
                    break;
                  }
                  _context.next = 6;
                  return this.loadBundle("script-bundle");
                case 6:
                  this.loadProgressBar.progress = .5;
                  this.descLabel.string = "load loadPre start";
                  console.log(" --> loadBundle end  \u5F00\u59CB\u52A0\u8F7D\u767B\u9646\u8282\u70B9");
                  _context.next = 11;
                  return this.loadLoadPre();
                case 11:
                  this.loadProgressBar.progress = 1;
                  this.descLabel.string = "load loadPre end";
                  this.loadProgressBar.node.active = !1;
                  this.descLabel.node.active = !1;
                case 15:
                case "end":
                  return _context.stop();
              }
            }, _callee, this);
          }));
        }
      }, {
        key: "loadLoadPre",
        value: function loadLoadPre() {
          return n(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime2().mark(function _callee2() {
            var e, _t4;
            return _regeneratorRuntime2().wrap(function _callee2$(_context2) {
              while (1) switch (_context2.prev = _context2.next) {
                case 0:
                  _context2.next = 2;
                  return this.loadResourcesAsset("load-prefab/loadLayer", cc.Prefab);
                case 2:
                  e = _context2.sent;
                  if (e) {
                    _t4 = cc.instantiate(e);
                    this.container.addChild(_t4), this.grass.active = !1, console.log(" --\x3e loadLoadPre end ");
                  } else console.log(" --\x3e loadLoadPre err ");
                case 4:
                case "end":
                  return _context2.stop();
              }
            }, _callee2, this);
          }));
        }
      }, {
        key: "loadBundle",
        value: function loadBundle(e) {
          return n(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime2().mark(function _callee3() {
            var t;
            return _regeneratorRuntime2().wrap(function _callee3$(_context3) {
              while (1) switch (_context3.prev = _context3.next) {
                case 0:
                  this.loadErrorIndex = 0, console.log(" --\x3e loadBundle start bundleName=", e);
                  t = function t() {
                    return new Promise(function (t) {
                      cc.assetManager.loadBundle(e, function (i) {
                        i ? t(!1) : (console.log(" --\x3e loadBundle success bundleName=", e), t(!0));
                      });
                    });
                  };
                case 2:
                  _context3.next = 4;
                  return t();
                case 4:
                  if (!_context3.sent) {
                    _context3.next = 6;
                    break;
                  }
                  return _context3.abrupt("return", !0);
                case 6:
                  this.loadErrorIndex += 1;
                  this.descLabel.string = "LoadBundle error ".concat(this.loadErrorIndex);
                  console.log(" --\x3e LoadBundle fail while preloadLoad bundleName=", e);
                  _context3.next = 11;
                  return this.sleep(500);
                case 11:
                  _context3.next = 2;
                  break;
                case 13:
                case "end":
                  return _context3.stop();
              }
            }, _callee3, this);
          }));
        }
      }, {
        key: "sleep",
        value: function sleep(e) {
          return new Promise(function (t) {
            return setTimeout(t, e);
          });
        }
      }, {
        key: "loadResourcesAsset",
        value: function loadResourcesAsset(e, t) {
          return n(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime2().mark(function _callee4() {
            var i, _t5;
            return _regeneratorRuntime2().wrap(function _callee4$(_context4) {
              while (1) switch (_context4.prev = _context4.next) {
                case 0:
                  this.loadErrorIndex = 0, console.log(" --\x3e loadResourcesAsset start path=", e);
                  i = function i() {
                    return new Promise(function (i) {
                      cc.resources.load(e, t, function (t, a) {
                        if (t) return console.error(" --\x3e loadResourcesAsset error:", t), void i(!1);
                        console.log(" --\x3e loadResourcesAsset success path=", e), i(a);
                      });
                    });
                  };
                case 2:
                  _context4.next = 4;
                  return i();
                case 4:
                  _t5 = _context4.sent;
                  if (!_t5) {
                    _context4.next = 7;
                    break;
                  }
                  return _context4.abrupt("return", _t5);
                case 7:
                  this.loadErrorIndex += 1;
                  this.descLabel.string = "loadResourcesAsset error ".concat(this.loadErrorIndex);
                  console.log(" --\x3e loadResourcesAsset fail while preload path=", e);
                  _context4.next = 12;
                  return this.sleep(500);
                case 12:
                  _context4.next = 2;
                  break;
                case 14:
                case "end":
                  return _context4.stop();
              }
            }, _callee4, this);
          }));
        }
      }]);
    }(cc.Component);
    a([l({
      type: cc.Node,
      tooltip: "\u5BB9\u5668"
    })], u.prototype, "container", void 0), a([l({
      type: cc.ProgressBar,
      tooltip: "\u8FDB\u5EA6\u6761"
    })], u.prototype, "loadProgressBar", void 0), a([l({
      type: cc.Label,
      tooltip: "\u63CF\u8FF0 label"
    })], u.prototype, "descLabel", void 0), a([l({
      type: cc.Node,
      tooltip: " load \u8349"
    })], u.prototype, "grass", void 0), u = a([c], u), i.default = u, cc._RF.pop();
  }, {
    "./sdk/platform-utils": "platform-utils",
    "crc-32": 1,
    "query-string": 4
  }],
  "platform-utils": [function (e, t, i) {
    "use strict";

    var _r$platformDetectors, _r$osDetectors;
    var a, n;
    cc._RF.push(t, "e4d932XJzREM5AiK3jBlVry", "platform-utils"), Object.defineProperty(i, "__esModule", {
      value: !0
    }), i.OperatingSystem = i.Platform = void 0, function (e) {
      e[e.invalid = -1] = "invalid", e[e.web = 0] = "web", e[e.android = 1] = "android", e[e.ios = 2] = "ios", e[e.wx = 3] = "wx", e[e.tt = 4] = "tt", e[e.oppo = 5] = "oppo", e[e.vivo = 6] = "vivo", e[e.qq = 7] = "qq", e[e.ks = 8] = "ks", e[e.hw = 9] = "hw", e[e.alipay = 10] = "alipay", e[e.xhs = 11] = "xhs", e[e.alipay_farm = 12] = "alipay_farm", e[e.jd = 14] = "jd";
    }(a = i.Platform || (i.Platform = {})), function (e) {
      e[e.None = 0] = "None", e[e.Android = 1] = "Android", e[e.IOS = 2] = "IOS", e[e.Windows = 3] = "Windows", e[e.Mac = 4] = "Mac", e[e.Ohos = 5] = "Ohos";
    }(n = i.OperatingSystem || (i.OperatingSystem = {}));
    var r = /*#__PURE__*/function () {
      function r() {
        _classCallCheck2(this, r);
      }
      return _createClass2(r, null, [{
        key: "isKsEnv",
        get: function get() {
          return "undefined" != typeof KSGameGlobal;
        }
      }, {
        key: "isQQEnv",
        get: function get() {
          return "undefined" != typeof qq;
        }
      }, {
        key: "isXhsEnv",
        get: function get() {
          return "undefined" != typeof wx && "undefined" != typeof xhs;
        }
      }, {
        key: "isJdEnv",
        get: function get() {
          return "undefined" != typeof wx && "undefined" != typeof jd;
        }
      }, {
        key: "isPlatform",
        value: function isPlatform(e) {
          var t = this.platformDetectors[e];
          return !!t && t();
        }
      }, {
        key: "getPlatform",
        value: function getPlatform() {
          if (this.mCurrentPlatform !== a.invalid) return this.mCurrentPlatform;
          var _iterator2 = _createForOfIteratorHelper2(this.platformPriority),
            _step2;
          try {
            for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
              var _e5 = _step2.value;
              if (this.isPlatform(_e5)) return this.mCurrentPlatform = _e5, _e5;
            }
          } catch (err) {
            _iterator2.e(err);
          } finally {
            _iterator2.f();
          }
          return cc.error("\u83B7\u53D6\u4E0D\u5230\u6B63\u786E\u7684\u5E73\u53F0\u7C7B\u578B, \u5C06\u4F7F\u7528\u9ED8\u8BA4\u7684\u503C Platform.web !!!"), this.mCurrentPlatform = a.web, a.web;
        }
      }, {
        key: "resetPlatformCache",
        value: function resetPlatformCache() {
          this.mCurrentPlatform = a.invalid;
        }
      }, {
        key: "parseOS",
        value: function parseOS(e) {
          if (!e) return n.None;
          var t = e.toLowerCase();
          return "ios" === t || "iphone os" === t ? n.IOS : "android" === t ? n.Android : "windows" === t ? n.Windows : "mac" === t ? n.Mac : "ohos" === t ? n.Ohos : n.None;
        }
      }, {
        key: "getOperatingSystem",
        value: function getOperatingSystem() {
          var e = this.getPlatform(),
            t = this.osDetectors[e];
          if (t) try {
            return t();
          } catch (i) {
            console.warn("[PlatformUtils] Failed to get OS for platform ".concat(e, ":"), i);
          }
          return n.None;
        }
      }, {
        key: "toLowerCase",
        value: function toLowerCase(e) {
          return e.toLowerCase();
        }
      }, {
        key: "canSavePngToAlbum",
        value: function canSavePngToAlbum() {
          return this.isPlatform(a.wx) || this.isPlatform(a.tt) || this.isPlatform(a.qq) || this.isPlatform(a.oppo) || this.isPlatform(a.jd);
        }
      }, {
        key: "isPrivacyUser",
        value: function isPrivacyUser() {
          var _this4 = this;
          return [a.oppo, a.vivo, a.qq, a.android, a.ios, a.hw, a.web].some(function (e) {
            return _this4.isPlatform(e);
          });
        }
      }, {
        key: "isPrivacyUserSet",
        value: function isPrivacyUserSet() {
          return !0;
        }
      }, {
        key: "supportSubPackage",
        value: function supportSubPackage() {
          return this.isPlatform(a.wx) || this.isPlatform(a.vivo) || this.isPlatform(a.oppo) || this.isPlatform(a.tt);
        }
      }]);
    }();
    i.default = r, r.platformDetectors = (_r$platformDetectors = {}, _defineProperty2(_defineProperty2(_defineProperty2(_defineProperty2(_defineProperty2(_defineProperty2(_defineProperty2(_defineProperty2(_defineProperty2(_defineProperty2(_r$platformDetectors, a.invalid, function () {
      return !1;
    }), a.android, function () {
      return cc.sys.isNative && cc.sys.os === cc.sys.OS_ANDROID;
    }), a.ios, function () {
      return cc.sys.isNative && (cc.sys.platform === cc.sys.IPHONE || cc.sys.platform === cc.sys.IPAD);
    }), a.tt, function () {
      return cc.sys.platform === cc.sys.BYTEDANCE_GAME;
    }), a.oppo, function () {
      return cc.sys.platform === cc.sys.OPPO_GAME;
    }), a.vivo, function () {
      return cc.sys.platform === cc.sys.VIVO_GAME;
    }), a.hw, function () {
      return cc.sys.platform === cc.sys.HUAWEI_GAME;
    }), a.alipay, function () {
      return cc.sys.platform === cc.sys.ALIPAY_GAME;
    }), a.alipay_farm, function () {
      return cc.sys.platform === cc.sys.ALIPAY_GAME;
    }), a.ks, function () {
      return r.isKsEnv;
    }), _defineProperty2(_defineProperty2(_defineProperty2(_defineProperty2(_defineProperty2(_r$platformDetectors, a.xhs, function () {
      return r.isXhsEnv;
    }), a.jd, function () {
      return r.isJdEnv;
    }), a.qq, function () {
      return cc.sys.platform === cc.sys.WECHAT_GAME && r.isQQEnv && !r.isKsEnv && !r.isXhsEnv;
    }), a.wx, function () {
      return !(cc.sys.platform !== cc.sys.WECHAT_GAME || r.isQQEnv || r.isKsEnv || r.isXhsEnv || r.isJdEnv);
    }), a.web, function () {
      return cc.sys.isBrowser;
    })), r.platformPriority = [a.android, a.ios, a.tt, a.oppo, a.vivo, a.hw, a.alipay, a.ks, a.xhs, a.jd, a.qq, a.wx, a.web], r.mCurrentPlatform = a.invalid, r.osDetectors = (_r$osDetectors = {}, _defineProperty2(_defineProperty2(_defineProperty2(_defineProperty2(_defineProperty2(_defineProperty2(_defineProperty2(_defineProperty2(_defineProperty2(_defineProperty2(_r$osDetectors, a.hw, function () {
      return n.Android;
    }), a.oppo, function () {
      return n.Android;
    }), a.android, function () {
      return n.Android;
    }), a.ios, function () {
      return n.IOS;
    }), a.tt, function () {
      var e;
      return r.parseOS(null === (e = tt.getSystemInfoSync()) || void 0 === e ? void 0 : e.platform);
    }), a.wx, function () {
      var e, t, i, a;
      return r.parseOS((null === (t = null === (e = wx.getDeviceInfo) || void 0 === e ? void 0 : e.call(wx)) || void 0 === t ? void 0 : t.platform) || (null === (a = null === (i = wx.getSystemInfoSync) || void 0 === i ? void 0 : i.call(wx)) || void 0 === a ? void 0 : a.platform));
    }), a.qq, function () {
      var e;
      return r.parseOS(null === (e = qq.getSystemInfoSync()) || void 0 === e ? void 0 : e.platform);
    }), a.ks, function () {
      var e;
      return r.parseOS(null === (e = ks.getSystemInfoSync()) || void 0 === e ? void 0 : e.platform);
    }), a.vivo, function () {
      var e;
      return r.parseOS(null === (e = qg.getSystemInfoSync()) || void 0 === e ? void 0 : e.osType);
    }), a.alipay, function () {
      var e;
      return r.parseOS(null === (e = my.getSystemInfoSync()) || void 0 === e ? void 0 : e.platform);
    }), _defineProperty2(_defineProperty2(_defineProperty2(_r$osDetectors, a.alipay_farm, function () {
      var e;
      return r.parseOS(null === (e = my.getSystemInfoSync()) || void 0 === e ? void 0 : e.platform);
    }), a.xhs, function () {
      var e;
      return r.parseOS(null === (e = xhs.getSystemInfoSync()) || void 0 === e ? void 0 : e.platform);
    }), a.jd, function () {
      var e;
      return r.parseOS(null === (e = jd.getDeviceInfo()) || void 0 === e ? void 0 : e.platform);
    })), cc._RF.pop();
  }, {}],
  "req-common": [function (e, t, i) {
    "use strict";

    cc._RF.push(t, "29508FPBXVGMb7su+C8wieZ", "req-common");
    var a = this && this.__awaiter || function (e, t, i, a) {
      return new (i || (i = Promise))(function (n, r) {
        function s(e) {
          try {
            c(a.next(e));
          } catch (t) {
            r(t);
          }
        }
        function o(e) {
          try {
            c(a.throw(e));
          } catch (t) {
            r(t);
          }
        }
        function c(e) {
          var t;
          e.done ? n(e.value) : (t = e.value, t instanceof i ? t : new i(function (e) {
            e(t);
          })).then(s, o);
        }
        c((a = a.apply(e, t || [])).next());
      });
    };
    Object.defineProperty(i, "__esModule", {
      value: !0
    }), i.ensureApiSuccess = void 0, i.ensureApiSuccess = function (e) {
      var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 3;
      var i = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 1e3;
      return a(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime2().mark(function _callee5() {
        var a, n;
        return _regeneratorRuntime2().wrap(function _callee5$(_context5) {
          while (1) switch (_context5.prev = _context5.next) {
            case 0:
              a = 0;
              n = -1 === t;
            case 2:
              if (!(n || a < t)) {
                _context5.next = 17;
                break;
              }
              _context5.prev = 3;
              _context5.next = 6;
              return e();
            case 6:
              return _context5.abrupt("return", _context5.sent);
            case 9:
              _context5.prev = 9;
              _context5.t0 = _context5["catch"](3);
              if (!(a++, !(n || a < t))) {
                _context5.next = 13;
                break;
              }
              throw new Error("API call failed after ".concat(t, " attempts. Error: ").concat(_context5.t0));
            case 13:
              _context5.next = 15;
              return new Promise(function (e) {
                return setTimeout(e, i);
              });
            case 15:
              _context5.next = 2;
              break;
            case 17:
              throw new Error("This line should never be reached.");
            case 18:
            case "end":
              return _context5.stop();
          }
        }, _callee5, null, [[3, 9]]);
      }));
    }, cc._RF.pop();
  }, {}],
  setBloackNumPrefab: [function (e, t, i) {
    "use strict";

    cc._RF.push(t, "adc65qZJIVBEbnAGo5PKVIz", "setBloackNumPrefab");
    var a = this && this.__decorate || function (e, t, i, a) {
      var n,
        r = arguments.length,
        s = r < 3 ? t : null === a ? a = Object.getOwnPropertyDescriptor(t, i) : a;
      if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, i, a);else for (var o = e.length - 1; o >= 0; o--) (n = e[o]) && (s = (r < 3 ? n(s) : r > 3 ? n(t, i, s) : n(t, i)) || s);
      return r > 3 && s && Object.defineProperty(t, i, s), s;
    };
    Object.defineProperty(i, "__esModule", {
      value: !0
    });
    var _cc$_decorator4 = cc._decorator,
      n = _cc$_decorator4.ccclass,
      r = _cc$_decorator4.property;
    var s = /*#__PURE__*/function (_cc$Component4) {
      function s() {
        var _this5;
        _classCallCheck2(this, s);
        _this5 = _callSuper(this, s, arguments), _this5.blockImg = null, _this5.typeID = null, _this5.inputBlockNum = null, _this5.blockType = 0, _this5.parentCallbackFunc = null;
        return _this5;
      }
      _inherits2(s, _cc$Component4);
      return _createClass2(s, [{
        key: "start",
        value: function start() {}
      }, {
        key: "initBlockNumNode",
        value: function initBlockNumNode(e, t, i) {
          this.blockType = e, this.parentCallbackFunc = i;
          var a = t[e];
          a && (this.inputBlockNum.string = "" + a);
        }
      }, {
        key: "setBlockNumFun",
        value: function setBlockNumFun() {
          var e = Number(this.inputBlockNum.string);
          this.parentCallbackFunc(this.blockType, e);
        }
      }]);
    }(cc.Component);
    a([r(cc.Node)], s.prototype, "blockImg", void 0), a([r(cc.Label)], s.prototype, "typeID", void 0), a([r({
      type: cc.EditBox,
      tooltip: "\u5757\u7684\u4F7F\u7528\u7EC4\u6570"
    })], s.prototype, "inputBlockNum", void 0), s = a([n], s), i.default = s, cc._RF.pop();
  }, {}],
  "shared-index": [function (e, t) {
    "use strict";

    function i(e, t) {
      for (var i = 0; i < t.length; i++) {
        var a = t[i];
        a.enumerable = a.enumerable || !1, a.configurable = !0, "value" in a && (a.writable = !0), Object.defineProperty(e, a.key, a);
      }
    }
    function a(e, t, a) {
      return t && i(e.prototype, t), a && i(e, a), Object.defineProperty(e, "prototype", {
        writable: !1
      }), e;
    }
    function n(e, t) {
      var i = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
      if (i) return (i = i.call(e)).next.bind(i);
      if (Array.isArray(e) || (i = r(e)) || t && e && "number" == typeof e.length) {
        i && (e = i);
        var a = 0;
        return function () {
          return a >= e.length ? {
            done: !0
          } : {
            done: !1,
            value: e[a++]
          };
        };
      }
      throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
    }
    function r(e, t) {
      if (e) {
        if ("string" == typeof e) return s(e, t);
        var i = Object.prototype.toString.call(e).slice(8, -1);
        return "Object" === i && e.constructor && (i = e.constructor.name), "Map" === i || "Set" === i ? Array.from(e) : "Arguments" === i || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i) ? s(e, t) : void 0;
      }
    }
    function s(e, t) {
      (null == t || t > e.length) && (t = e.length);
      for (var i = 0, a = new Array(t); i < t; i++) a[i] = e[i];
      return a;
    }
    cc._RF.push(t, "6b344L68NpLcIxW+wXWqaqK", "shared-index");
    var o,
      c = Object.defineProperty,
      l = Object.getOwnPropertyDescriptor,
      u = Object.getOwnPropertyNames,
      h = Object.prototype.hasOwnProperty,
      p = {};
    (function (e, t) {
      for (var i in t) c(e, i, {
        get: t[i],
        enumerable: !0
      });
    })(p, {
      BlockCellDimension: function BlockCellDimension() {
        return j;
      },
      BlockCellDimension2d: function BlockCellDimension2d() {
        return D;
      },
      BlockCrushNum: function BlockCrushNum() {
        return x;
      },
      BlockTypeUnknown: function BlockTypeUnknown() {
        return C;
      },
      CrushGameStateOperate: function CrushGameStateOperate() {
        return q;
      },
      EBlockAreaType: function EBlockAreaType() {
        return b;
      },
      EBlockMetaType: function EBlockMetaType() {
        return m;
      },
      EBlockMoldType: function EBlockMoldType() {
        return k;
      },
      ECrushGamePhase: function ECrushGamePhase() {
        return B;
      },
      ECrushModeItemType: function ECrushModeItemType() {
        return I;
      },
      ECrushOperateResultType: function ECrushOperateResultType() {
        return F;
      },
      EEatGrassConfig: function EEatGrassConfig() {
        return J;
      },
      EGameType: function EGameType() {
        return f;
      },
      EUseItemResultType: function EUseItemResultType() {
        return R;
      },
      EatGrassData: function EatGrassData() {
        return G;
      },
      EmptyMoveOutAreaBlocks: function EmptyMoveOutAreaBlocks() {
        return _;
      },
      InvalidBlockId: function InvalidBlockId() {
        return O;
      },
      InvalidBlockSlotIndex: function InvalidBlockSlotIndex() {
        return N;
      },
      JsonToCrushOperateResult: function JsonToCrushOperateResult() {
        return U;
      },
      JsonToFirstGameStateSyncV0: function JsonToFirstGameStateSyncV0() {
        return A;
      },
      JsonToGameStateSyncV0: function JsonToGameStateSyncV0() {
        return w;
      },
      JsonToUseItemResult: function JsonToUseItemResult() {
        return H;
      },
      MaxBlockCanRemove: function MaxBlockCanRemove() {
        return M;
      },
      MaxCrushSlotNum: function MaxCrushSlotNum() {
        return T;
      },
      MaxRemovedSlotNum: function MaxRemovedSlotNum() {
        return E;
      },
      XorShift: function XorShift() {
        return d;
      },
      deepCopyBlockRuntimeData: function deepCopyBlockRuntimeData() {
        return S;
      },
      isValidItemType: function isValidItemType() {
        return P;
      }
    }), t.exports = (o = p, function (e, t, i, a) {
      if (t && "object" == _typeof2(t) || "function" == typeof t) for (var r, s = function s() {
          var n = r.value;
          h.call(e, n) || n === i || c(e, n, {
            get: function get() {
              return t[n];
            },
            enumerable: !(a = l(t, n)) || a.enumerable
          });
        }, o = n(u(t)); !(r = o()).done;) s();
      return e;
    }(c({}, "__esModule", {
      value: !0
    }), o));
    var d = function () {
        function e() {
          this._state0U = 589667220, this._state0L = 4047304004, this._state1U = 62666966, this._state1L = 3333988324;
        }
        var t = e.prototype;
        return t.setSeed = function (e) {
          if (!Array.isArray(e) || 4 !== e.length) throw new TypeError("seed must be an array with 4 numbers");
          this._state0U = 0 | e[0], this._state0L = 0 | e[1], this._state1U = 0 | e[2], this._state1L = 0 | e[3];
        }, t.getSeeds = function () {
          return [this._state0U, this._state0L, this._state1U, this._state1L];
        }, t.randomint = function () {
          var e = this._state0U,
            t = this._state0L,
            i = this._state1U,
            a = this._state1L,
            n = (a >>> 0) + (t >>> 0),
            r = i + e + (n / 2 >>> 31) >>> 0,
            s = n >>> 0;
          this._state0U = i, this._state0L = a;
          var o = 0,
            c = 0;
          return o = (e ^= o = e << 23 | (-512 & t) >>> 9) ^ i, c = (t ^= c = t << 23) ^ a, o ^= e >>> 18, c ^= t >>> 18 | (262143 & e) << 14, o ^= i >>> 5, c ^= a >>> 5 | (31 & i) << 27, this._state1U = o, this._state1L = c, [r, s];
        }, t.random = function () {
          var e = this.randomint();
          return 2.3283064365386963e-10 * e[0] + 2220446049250313e-31 * (e[1] >>> 12);
        }, e;
      }(),
      f = function (e) {
        return e[e.Invalid = -1] = "Invalid", e[e.GameDaily = 3] = "GameDaily", e[e.BigWorld = 6] = "BigWorld", e;
      }(f || {}),
      m = function (e) {
        return e[e.Normal = 0] = "Normal", e[e.ColorFixed = 1] = "ColorFixed", e[e.ColorChangedWhenCrush = 2] = "ColorChangedWhenCrush", e[e.Gold = 3] = "Gold", e;
      }(m || {});
    function g() {
      var e = ["2618562GCmDoA", "join", "612204bEwlbd", "pow", "index", "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$", "260OFrtuT", "102836YXNjBH", "prototype", "call", "145ChWHMv", "charAt", "213571qzRbzB", "7hhjSdQ", "278399iMeLyO", "position", "3047895pZPXgd", "3528102POPaJH", "8XKeWqM", "length", "hasOwnProperty", "push", "fromCharCode", "val", "4yRkYig", "240ADPMGb", "charCodeAt"];
      return (g = function g() {
        return e;
      })();
    }
    function y(e, t) {
      var i = g();
      return (y = function y(e) {
        return i[e -= 461];
      })(e, t);
    }
    (function () {
      for (var e = y, t = g();;) try {
        if (685845 == -parseInt(e(472)) / 1 * (-parseInt(e(484)) / 2) + -parseInt(e(487)) / 3 + parseInt(e(467)) / 4 * (-parseInt(e(470)) / 5) + parseInt(e(477)) / 6 * (parseInt(e(473)) / 7) + parseInt(e(478)) / 8 * (-parseInt(e(476)) / 9) + -parseInt(e(485)) / 10 * (-parseInt(e(474)) / 11) + -parseInt(e(462)) / 12 * (-parseInt(e(466)) / 13)) break;
        t.push(t.shift());
      } catch (i) {
        t.push(t.shift());
      }
    })();
    var v = function () {
        var e = y,
          t = String[e(482)];
        e(465);
        var i = {
          _0x5cc365: function _0x5cc365(e) {
            return null == e ? "" : i._compress(e, 15, function (e) {
              return t(e + 32);
            }) + " ";
          },
          _0x5cc366: function _0x5cc366(t, a) {
            return null == t ? "" : "" == t ? null : (a = a || t[e(479)], i._decompress(a, 16384, function (e) {
              return t.charCodeAt(e) - 32;
            }));
          },
          _compress: function _compress(t, i, a) {
            var n,
              r,
              s = e;
            if (null == t) return "";
            var o,
              c = {},
              l = {},
              u = "",
              h = "",
              p = "",
              d = 2,
              f = 3,
              m = 2,
              g = [],
              y = 0,
              v = 0;
            for (o = 0; o < t[s(479)]; o += 1) if (u = t[s(471)](o), !Object[s(468)].hasOwnProperty[s(469)](c, u) && (c[u] = f++, l[u] = !0), h = p + u, Object.prototype[s(480)].call(c, h)) p = h;else {
              if (Object[s(468)][s(480)].call(l, p)) {
                if (p[s(486)](0) < 256) {
                  for (n = 0; n < m; n++) y <<= 1, v == i - 1 ? (v = 0, g[s(481)](a(y)), y = 0) : v++;
                  for (r = p[s(486)](0), n = 0; n < 8; n++) y = y << 1 | 1 & r, v == i - 1 ? (v = 0, g[s(481)](a(y)), y = 0) : v++, r >>= 1;
                } else {
                  for (r = 1, n = 0; n < m; n++) y = y << 1 | r, v == i - 1 ? (v = 0, g[s(481)](a(y)), y = 0) : v++, r = 0;
                  for (r = p[s(486)](0), n = 0; n < 16; n++) y = y << 1 | 1 & r, v == i - 1 ? (v = 0, g[s(481)](a(y)), y = 0) : v++, r >>= 1;
                }
                0 == --d && (d = Math.pow(2, m), m++), delete l[p];
              } else for (r = c[p], n = 0; n < m; n++) y = y << 1 | 1 & r, v == i - 1 ? (v = 0, g[s(481)](a(y)), y = 0) : v++, r >>= 1;
              0 == --d && (d = Math[s(463)](2, m), m++), c[h] = f++, p = String(u);
            }
            if ("" !== p) {
              if (Object.prototype[s(480)][s(469)](l, p)) {
                if (p[s(486)](0) < 256) {
                  for (n = 0; n < m; n++) y <<= 1, v == i - 1 ? (v = 0, g[s(481)](a(y)), y = 0) : v++;
                  for (r = p[s(486)](0), n = 0; n < 8; n++) y = y << 1 | 1 & r, v == i - 1 ? (v = 0, g[s(481)](a(y)), y = 0) : v++, r >>= 1;
                } else {
                  for (r = 1, n = 0; n < m; n++) y = y << 1 | r, v == i - 1 ? (v = 0, g[s(481)](a(y)), y = 0) : v++, r = 0;
                  for (r = p.charCodeAt(0), n = 0; n < 16; n++) y = y << 1 | 1 & r, v == i - 1 ? (v = 0, g.push(a(y)), y = 0) : v++, r >>= 1;
                }
                0 == --d && (d = Math[s(463)](2, m), m++), delete l[p];
              } else for (r = c[p], n = 0; n < m; n++) y = y << 1 | 1 & r, v == i - 1 ? (v = 0, g.push(a(y)), y = 0) : v++, r >>= 1;
              0 == --d && (d = Math[s(463)](2, m), m++);
            }
            for (r = 2, n = 0; n < m; n++) y = y << 1 | 1 & r, v == i - 1 ? (v = 0, g.push(a(y)), y = 0) : v++, r >>= 1;
            for (;;) {
              if (y <<= 1, v == i - 1) {
                g[s(481)](a(y));
                break;
              }
              v++;
            }
            return g[s(461)]("");
          },
          _decompress: function _decompress(i, a, n) {
            var r,
              s,
              o,
              c,
              l,
              u,
              h,
              p = e,
              d = [],
              f = 4,
              m = 4,
              g = 3,
              y = "",
              v = [],
              b = {
                val: n(0),
                position: a,
                index: 1
              };
            for (r = 0; r < 3; r += 1) d[r] = String(r);
            for (o = 0, l = Math[p(463)](2, 2), u = 1; u != l;) c = b[p(483)] & b[p(475)], b[p(475)] >>= 1, 0 == b[p(475)] && (b[p(475)] = a, b[p(483)] = n(b.index++)), o |= (c > 0 ? 1 : 0) * u, u <<= 1;
            switch (o) {
              case 0:
                for (o = 0, l = Math[p(463)](2, 8), u = 1; u != l;) c = b.val & b[p(475)], b[p(475)] >>= 1, 0 == b[p(475)] && (b[p(475)] = a, b[p(483)] = n(b[p(464)]++)), o |= (c > 0 ? 1 : 0) * u, u <<= 1;
                h = t(o);
                break;
              case 1:
                for (o = 0, l = Math[p(463)](2, 16), u = 1; u != l;) c = b[p(483)] & b.position, b[p(475)] >>= 1, 0 == b[p(475)] && (b[p(475)] = a, b[p(483)] = n(b[p(464)]++)), o |= (c > 0 ? 1 : 0) * u, u <<= 1;
                h = t(o);
                break;
              case 2:
                return "";
            }
            for (d[3] = String(h), s = String(h), v[p(481)](String(h));;) {
              if (b[p(464)] > i) return "";
              for (o = 0, l = Math[p(463)](2, g), u = 1; u != l;) c = b.val & b[p(475)], b[p(475)] >>= 1, 0 == b[p(475)] && (b[p(475)] = a, b[p(483)] = n(b[p(464)]++)), o |= (c > 0 ? 1 : 0) * u, u <<= 1;
              switch (h = o) {
                case 0:
                  for (o = 0, l = Math[p(463)](2, 8), u = 1; u != l;) c = b[p(483)] & b.position, b[p(475)] >>= 1, 0 == b[p(475)] && (b[p(475)] = a, b[p(483)] = n(b.index++)), o |= (c > 0 ? 1 : 0) * u, u <<= 1;
                  d[m++] = t(o), h = m - 1, f--;
                  break;
                case 1:
                  for (o = 0, l = Math[p(463)](2, 16), u = 1; u != l;) c = b[p(483)] & b.position, b.position >>= 1, 0 == b.position && (b.position = a, b[p(483)] = n(b[p(464)]++)), o |= (c > 0 ? 1 : 0) * u, u <<= 1;
                  d[m++] = t(o), h = m - 1, f--;
                  break;
                case 2:
                  return v[p(461)]("");
              }
              if (0 == f && (f = Math[p(463)](2, g), g++), d[h]) y = String(d[h]);else {
                if (h !== m) return null;
                y = s + s[p(471)](0);
              }
              v[p(481)](y), d[m++] = s + y.charAt(0), s = y, 0 == --f && (f = Math[p(463)](2, g), g++);
            }
          }
        };
        return i;
      }(),
      b = function (e) {
        return e[e.Invalid = -1] = "Invalid", e[e.Chessboard = 0] = "Chessboard", e[e.CrushArea = 1] = "CrushArea", e[e.RemoveArea = 2] = "RemoveArea", e[e.Crushed = 3] = "Crushed", e;
      }(b || {}),
      _ = [[], [], []],
      k = function (e) {
        return e[e.normal = 1] = "normal", e[e.randomTypeShow = 2] = "randomTypeShow", e;
      }(k || {});
    function S(e) {
      return {
        type: e.type,
        colNum: e.colNum,
        rowNum: e.rowNum,
        layerNum: e.layerNum,
        blockId: e.blockId,
        metaType: e.metaData,
        metaData: e.metaData,
        AreaType: e.AreaType,
        moldType: e.moldType
      };
    }
    var I = function (e) {
      return e[e.RemoveBlock = -1] = "RemoveBlock", e[e.CancelBlock = -2] = "CancelBlock", e[e.RandomBlocks = -3] = "RandomBlocks", e[e.Relive = -4] = "Relive", e[e.Alien = -5] = "Alien", e;
    }(I || {});
    function P(e) {
      return void 0 !== I[e];
    }
    var C = -1;
    function A(e) {
      return JSON.parse(v._0x5cc366(e));
    }
    function w(e) {
      return JSON.parse(v._0x5cc366(e));
    }
    var O = -1,
      N = -1,
      x = 3,
      T = 7,
      E = 6,
      j = 8,
      D = j * j,
      M = 3,
      L = function () {
        function e() {}
        return e.shuffle = function (e, t, i) {
          void 0 === i && (i = void 0);
          for (var a = e.length - 1; a >= 0; a--) {
            if (void 0 !== i && i-- <= 0) return e;
            var n = t.random(),
              r = Math.floor(n * (a + 1)),
              s = e[r];
            e[r] = e[a], e[a] = s;
          }
          return e;
        }, e.rnd = function (e, t, i) {
          return void 0 === i && (i = t, t = 0), t + Math.floor(e.random() * (i - t + 1));
        }, e;
      }(),
      F = function (e) {
        return e[e.Invalid = -1] = "Invalid", e[e.GamePassed = 1] = "GamePassed", e[e.GameFailed = 2] = "GameFailed", e[e.Relive = 3] = "Relive", e[e.BlockCrushed = 4] = "BlockCrushed", e[e.BlockPlacedInCrushArea = 5] = "BlockPlacedInCrushArea", e[e.NeedFullSync = 6] = "NeedFullSync", e[e.TimeOut = 7] = "TimeOut", e[e.InvalidBlockId = 8] = "InvalidBlockId", e;
      }(F || {});
    function U(e) {
      return JSON.parse(v._0x5cc366(e, e.length - 1));
    }
    var R = function (e) {
      return e[e.Success = 1] = "Success", e[e.InvalidItemType = 2] = "InvalidItemType", e[e.InvalidItemCount = 3] = "InvalidItemCount", e[e.NoBlockCanCanceled = 4] = "NoBlockCanCanceled", e[e.NoBlockCanRemove = 5] = "NoBlockCanRemove", e[e.GameEnded = 10] = "GameEnded", e;
    }(R || {});
    function H(e) {
      return JSON.parse(v._0x5cc366(e));
    }
    var B = function (e) {
        return e[e.InMatching = 0] = "InMatching", e[e.GamePassed = 1] = "GamePassed", e[e.GameFailed = 2] = "GameFailed", e[e.Relive = 3] = "Relive", e;
      }(B || {}),
      q = function () {
        var e = t.prototype;
        function t(e) {
          this.gameState = e;
        }
        return e.getGameState = function () {
          return this.gameState;
        }, e.crushBlock = function (e) {
          var t = {
              resultType: 6
            },
            i = this.allBlockRuntimeData[e];
          if (0 !== i.AreaType && 2 !== i.AreaType) return (void 0).LogError("\u8981\u6D88\u9664\u7684\u7816\u5757(Id: " + e + ") \u533A\u57DF\u4E0D\u5408\u6CD5(" + i.AreaType + ")"), t;
          this.clearLatestInsertBlockInfo();
          var a = this.crushAreaBlocks.length - 1,
            n = !1;
          if (2 === i.AreaType) {
            for (var r = 0; r < this.moveOutAreaBlocks.length; r++) {
              var s = this.moveOutAreaBlocks[r].indexOf(e);
              if (s >= 0) {
                this.latestInsertCardComeFromPos = r, this.moveOutAreaBlocks[r].splice(s, 1);
                break;
              }
            }
            -1 == this.latestInsertCardComeFromPos && (void 0).LogError("\u6D88\u9664\u7816\u5757(" + e + ")\u65F6, \u5B83\u4F4D\u4E8E\u79FB\u9664\u533A\u57DF, \u4F46\u5728\u79FB\u9664\u533A\u57DF\u627E\u4E0D\u5230\u5B83, \u8FD9\u662F\u4E2A\u5927 Bug!!!");
          }
          for (; a >= 0; a--) {
            var o = this.crushAreaBlocks[a],
              c = this.allBlockRuntimeData[o];
            if (c.type === i.type) {
              var l = void 0;
              a - 1 >= 0 && null != (l = this.crushAreaBlocks[a - 1]) && this.allBlockRuntimeData[l].type === i.type ? (i.AreaType = 3, c.AreaType = 3, this.allBlockRuntimeData[l].AreaType = 3, this.crushAreaBlocks.splice(a - 1, 2), t.resultType = 4, t.crushedBlockList = [l, o, e], this.crushedBlockCount = this.crushedBlockCount || 0, this.crushedBlockCount += 3, n = !0) : a++;
              break;
            }
          }
          if (n) this.latestInsertCardComeFromPos = -1;else {
            var u = O;
            -1 == a ? (a = this.crushAreaBlocks.length, this.crushAreaBlocks.length > 0 && (u = this.crushAreaBlocks[a - 1])) : u = this.crushAreaBlocks[a - 1], this.crushAreaBlocks.splice(a, 0, e), this.latestInsertBlockSlotIndex = a, this.latestInsertCardComeFromArea = i.AreaType, i.AreaType = 1, t.resultType = 5, t.crushedBlockList = [u, e];
          }
          return this.crushedBlockCount >= this.allBlockRuntimeData.length ? t.resultType = 1 : this.crushAreaBlocks.length >= T && (this.reliveCount > 0 ? t.resultType = 3 : t.resultType = 2), t;
        }, e.cancelBlock = function () {
          var e = this.gameState,
            t = e.crushAreaBlocks.splice(e.latestInsertBlockSlotIndex, 1)[0],
            i = e.allBlockRuntimeData[t];
          return i.AreaType = e.latestInsertBlockComeFrom.comeFromArea, 2 === i.AreaType && e.moveOutAreaBlocks[e.latestInsertBlockComeFrom.moveOutAreaPos].push(t), this.clearLatestInsertBlockInfo(), t;
        }, e.clearLatestInsertBlockInfo = function () {
          var e = this.gameState;
          e.latestInsertBlockSlotIndex = N, e.latestInsertBlockComeFrom.comeFromArea = -1, e.latestInsertBlockComeFrom.moveOutAreaPos = -1;
        }, e.useRandomItem = function (e, t, i) {
          for (var a = new Array(), n = this.allBlockRuntimeData, r = 0; r < t.length; r++) {
            var s = n[t[r]];
            if (s.type === C) return;
            this.isShuffleBlock(s) && a.push(s.type);
          }
          if (a.length < 1) return new Map();
          L.shuffle(a, e);
          for (var o = new Map(), c = a.length - 1, l = 0; l < t.length; l++) {
            var u = t[l],
              h = n[u];
            if (this.isShuffleBlock(h)) {
              var p = a[c--];
              i && (void 0).LogInformation(u + "[" + p + "]"), h.type !== p && (h.type = p, o.set(u, p));
            }
          }
          return o;
        }, e.isShuffleBlock = function (e) {
          return 0 === e.AreaType && (0 === e.metaType || 1 === e.metaType);
        }, e.getGamePhase = function () {
          return this.crushedBlockCount >= this.allBlockRuntimeData.length ? 1 : this.isCrushAreaFull() ? this.reliveCount > 0 ? 3 : 2 : 0;
        }, e.isGameEnded = function () {
          var e = this.getGamePhase();
          return 2 === e || 1 == e;
        }, e.isCrushAreaFull = function () {
          return this.crushAreaBlocks.length >= T;
        }, a(t, [{
          key: "allBlockRuntimeData",
          get: function get() {
            return this.gameState.allBlockRuntimeData;
          }
        }, {
          key: "moveOutAreaBlocks",
          get: function get() {
            return this.gameState.moveOutAreaBlocks;
          }
        }, {
          key: "crushAreaBlocks",
          get: function get() {
            return this.gameState.crushAreaBlocks;
          }
        }, {
          key: "latestInsertCardComeFromArea",
          get: function get() {
            return this.gameState.latestInsertBlockComeFrom.comeFromArea;
          },
          set: function set(e) {
            this.gameState.latestInsertBlockComeFrom.comeFromArea = e;
          }
        }, {
          key: "latestInsertCardComeFromPos",
          get: function get() {
            return this.gameState.latestInsertBlockComeFrom.moveOutAreaPos;
          },
          set: function set(e) {
            this.gameState.latestInsertBlockComeFrom.moveOutAreaPos = e;
          }
        }, {
          key: "latestInsertBlockSlotIndex",
          get: function get() {
            return this.gameState.latestInsertBlockSlotIndex;
          },
          set: function set(e) {
            this.gameState.latestInsertBlockSlotIndex = e;
          }
        }, {
          key: "crushedBlockCount",
          get: function get() {
            return this.gameState.crushedBlockCount;
          },
          set: function set(e) {
            this.gameState.crushedBlockCount = e;
          }
        }, {
          key: "reliveCount",
          get: function get() {
            return this.gameState.itemsCount[4];
          },
          set: function set(e) {
            this.gameState.itemsCount[4] = e;
          }
        }, {
          key: "removeItemCount",
          get: function get() {
            return this.gameState.itemsCount[1];
          },
          set: function set(e) {
            this.gameState.itemsCount[1] = e;
          }
        }, {
          key: "cancelItemCount",
          get: function get() {
            return this.gameState.itemsCount[2];
          },
          set: function set(e) {
            this.gameState.itemsCount[2] = e;
          }
        }, {
          key: "randomItemCount",
          get: function get() {
            return this.gameState.itemsCount[3];
          },
          set: function set(e) {
            this.gameState.itemsCount[3] = e;
          }
        }, {
          key: "alienItemCount",
          get: function get() {
            return this.gameState.itemsCount[5];
          },
          set: function set(e) {
            this.gameState.itemsCount[5] = e;
          }
        }]), t;
      }(),
      J = function (e) {
        return e[e.ElementTypeCount = 9] = "ElementTypeCount", e[e.RowMax = 16] = "RowMax", e[e.ColMax = 10] = "ColMax", e[e.SameMin = 9] = "SameMin", e[e.SameMax = 25] = "SameMax", e[e.StepSum = 10] = "StepSum", e;
      }(J || {}),
      G = function () {
        function e(e, t, i) {
          this._rowMax = 0, this._colMax = 0, this._xorShift = new d(), this._xorShift.setSeed(e), this._xorShift.random(), this._rowMax = t, this._colMax = i, this.createBoard();
        }
        var t = e.prototype;
        return t.createBoard = function () {
          for (var e = {}, t = [], i = 1; i <= 9; i++) {
            for (var a = 0; a < 9; a++) t.push(i);
            e[i] = 9;
          }
          for (var n = 81; n < this.rowMax * this.colMax; n++) for (var r = 0;;) if (e[r = L.rnd(this._xorShift, 1, 9)] < 25) {
            t.push(r), e[r]++;
            break;
          }
          L.shuffle(t, this._xorShift), this._boardData = [];
          for (var s = 0; s < this._rowMax; s++) this.boardData.push(t.slice(s * this.colMax, (s + 1) * this.colMax));
        }, t.calcAreaScore = function (e) {
          for (var t = 0, i = [], a = e.startRow; a <= e.endRow; a++) for (var n = e.startCol; n <= e.endCol; n++) this._boardData[a][n] > 0 && (t += this._boardData[a][n], i.push({
            row: a,
            col: n
          }));
          return {
            sum: t,
            gridList: i
          };
        }, t.clearGrids = function (e) {
          var t = this;
          e.forEach(function (e) {
            t._boardData[e.row][e.col] = 0;
          });
        }, t.clear = function () {
          this._xorShift = void 0, this._boardData = void 0;
        }, e.stringToGameInfo = function (e) {
          return JSON.parse(v._0x5cc366(e));
        }, a(e, [{
          key: "boardData",
          get: function get() {
            return this._boardData;
          }
        }, {
          key: "colMax",
          get: function get() {
            return this._colMax;
          }
        }, {
          key: "rowMax",
          get: function get() {
            return this._rowMax;
          }
        }]), e;
      }();
    cc._RF.pop();
  }, {}],
  "tdanalytics.mg.cocoscreator.min": [function (e, t) {
    (function (i) {
      "use strict";

      function a(e) {
        return (a = "function" == typeof Symbol && "symbol" == _typeof2(Symbol.iterator) ? function (e) {
          return _typeof2(e);
        } : function (e) {
          return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : _typeof2(e);
        })(e);
      }
      function n(e, t, i, a, n, r, s) {
        try {
          var o = e[r](s),
            c = o.value;
        } catch (e) {
          return void i(e);
        }
        o.done ? t(c) : Promise.resolve(c).then(a, n);
      }
      function r(e, t) {
        if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function");
      }
      function s(e, t) {
        for (var i = 0; i < t.length; i++) {
          var a = t[i];
          a.enumerable = a.enumerable || !1, a.configurable = !0, "value" in a && (a.writable = !0), Object.defineProperty(e, a.key, a);
        }
      }
      function o(e, t, i) {
        return t && s(e.prototype, t), i && s(e, i), e;
      }
      cc._RF.push(t, "fbf447LqBVM/L1k+A3DRayi", "tdanalytics.mg.cocoscreator.min");
      var c = {},
        l = Array.prototype,
        u = Object.prototype,
        h = l.slice,
        p = u.toString,
        d = Object.prototype.hasOwnProperty,
        f = l.forEach,
        m = Array.isArray,
        g = {},
        y = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
      c.each = function (e, t, i) {
        if (null == e) return !1;
        if (f && e.forEach === f) e.forEach(t, i);else if (e.length === +e.length) {
          for (var a = 0, n = e.length; a < n; a++) if (a in e && t.call(i, e[a], a, e) === g) return !1;
        } else for (var r in e) if (d.call(e, r) && t.call(i, e[r], r, e) === g) return !1;
      }, c.extend = function (e) {
        return c.each(h.call(arguments, 1), function (t) {
          for (var i in t) void 0 !== t[i] && (e[i] = t[i]);
        }), e;
      }, c.extend2Layers = function (e) {
        return c.each(h.call(arguments, 1), function (t) {
          for (var i in t) void 0 !== t[i] && (c.isObject(t[i]) && c.isObject(e[i]) ? c.extend(e[i], t[i]) : e[i] = t[i]);
        }), e;
      }, c.isArray = m || function (e) {
        return "[object Array]" === p.call(e);
      }, c.isFunction = function (e) {
        try {
          return "function" == typeof e;
        } catch (e) {
          return !1;
        }
      }, c.isPromise = function (e) {
        return "[object Promise]" === p.call(e) && null != e;
      }, c.isObject = function (e) {
        return "[object Object]" === p.call(e) && null != e;
      }, c.isEmptyObject = function (e) {
        if (c.isObject(e)) {
          for (var t in e) if (d.call(e, t)) return !1;
          return !0;
        }
        return !1;
      }, c.isUndefined = function (e) {
        return void 0 === e;
      }, c.isString = function (e) {
        return "[object String]" === p.call(e);
      }, c.isDate = function (e) {
        return "[object Date]" === p.call(e);
      }, c.isBoolean = function (e) {
        return "[object Boolean]" === p.call(e);
      }, c.isNumber = function (e) {
        return "[object Number]" === p.call(e) && /[\d\.]+/.test(String(e));
      }, c.isJSONString = function (e) {
        try {
          JSON.parse(e);
        } catch (e) {
          return !1;
        }
        return !0;
      }, c.decodeURIComponent = function (e) {
        var t = "";
        try {
          t = decodeURIComponent(e);
        } catch (i) {
          t = e;
        }
        return t;
      }, c.encodeURIComponent = function (e) {
        var t = "";
        try {
          t = encodeURIComponent(e);
        } catch (i) {
          t = e;
        }
        return t;
      }, c.utf8Encode = function (e) {
        for (var t, i = "", a = t = 0, n = (e = (e + "").replace(/\r\n/g, "\n").replace(/\r/g, "\n")).length, r = 0; r < n; r++) {
          var s = e.charCodeAt(r),
            o = null;
          s < 128 ? t++ : o = 127 < s && s < 2048 ? String.fromCharCode(s >> 6 | 192, 63 & s | 128) : String.fromCharCode(s >> 12 | 224, s >> 6 & 63 | 128, 63 & s | 128), null !== o && (a < t && (i += e.substring(a, t)), i += o, a = t = r + 1);
        }
        return a < t && (i += e.substring(a, e.length)), i;
      }, c.base64Encode = function (e) {
        var t,
          i,
          a,
          n,
          r = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",
          s = 0,
          o = 0,
          l = "",
          u = [];
        if (!e) return e;
        for (e = c.utf8Encode(e); t = (n = e.charCodeAt(s++) << 16 | e.charCodeAt(s++) << 8 | e.charCodeAt(s++)) >> 18 & 63, i = n >> 12 & 63, a = n >> 6 & 63, n &= 63, u[o++] = r.charAt(t) + r.charAt(i) + r.charAt(a) + r.charAt(n), s < e.length;);
        switch (l = u.join(""), e.length % 3) {
          case 1:
            l = l.slice(0, -2) + "==";
            break;
          case 2:
            l = l.slice(0, -1) + "=";
        }
        return l;
      }, c.encodeDates = function (e) {
        return c.each(e, function (t, i) {
          if (c.isDate(t)) e[i] = c.formatDate(t);else if (c.isObject(t)) e[i] = c.encodeDates(t);else if (c.isArray(t)) for (var a = 0; a < t.length; a++) c.isDate(t[a]) && (e[i][a] = c.formatDate(t[a]));
        }), e;
      }, c.formatDate = function (e) {
        function t(e) {
          return e < 10 ? "0" + e : e;
        }
        return e.getFullYear() + "-" + t(e.getMonth() + 1) + "-" + t(e.getDate()) + " " + t(e.getHours()) + ":" + t(e.getMinutes()) + ":" + t(e.getSeconds()) + "." + ((i = e.getMilliseconds()) < 100 && 9 < i ? "0" + i : i < 10 ? "00" + i : i);
        var i;
      }, c.formatTimeZone = function (e, t) {
        if ("number" != typeof t) return e;
        var i = e.getTime();
        return e = 6e4 * e.getTimezoneOffset(), new Date(i + e + 36e5 * t);
      }, c.getTimeZone = function (e, t) {
        return "number" == typeof t ? t : 0 - e.getTimezoneOffset() / 60;
      }, c.searchObjDate = function (e, t) {
        try {
          (c.isObject(e) || c.isArray(e)) && c.each(e, function (i, a) {
            c.isObject(i) || c.isArray(i) ? c.searchObjDate(e[a], t) : c.isDate(i) && (e[a] = c.formatDate(c.formatTimeZone(i, t)));
          });
        } catch (i) {
          v.warn(i);
        }
      }, c.UUID = function () {
        var e = new Date().getTime();
        return String(Math.random()).replace(".", "").slice(1, 11) + "-" + e;
      }, c.UUIDv4 = function () {
        return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (e) {
          var t = 16 * Math.random() | 0;
          return ("x" === e ? t : 3 & t | 8).toString(16);
        });
      }, c.setMpPlatform = function (e) {
        c.mpPlatform = e;
      }, c.getMpPlatform = function () {
        return c.mpPlatform;
      }, c.createExtraHeaders = function () {
        return {
          "TA-Integration-Type": "MG",
          "TA-Integration-Version": "3.3.2",
          "TA-Integration-Count": "1",
          "TA-Integration-Extra": c.getMpPlatform()
        };
      }, c.checkAppId = function (e) {
        if (e) return e.replace(/\s+/g, "");
      }, c.checkUrl = function (e) {
        if (e) return e = e.replace(/\s+/g, ""), c.url("basic", e);
      }, c.url = function () {
        function e() {
          return new RegExp(/(.*?)\.?([^.]*?)\.(com|net|org|biz|ws|in|me|co\.uk|co|org\.uk|ltd\.uk|plc\.uk|me\.uk|edu|mil|br\.com|cn\.com|eu\.com|hu\.com|no\.com|qc\.com|sa\.com|se\.com|se\.net|us\.com|uy\.com|ac|co\.ac|gv\.ac|or\.ac|ac\.ac|af|am|as|at|ac\.at|co\.at|gv\.at|or\.at|asn\.au|com\.au|edu\.au|org\.au|net\.au|id\.au|be|ac\.be|adm\.br|adv\.br|am\.br|arq\.br|art\.br|bio\.br|cng\.br|cnt\.br|com\.br|ecn\.br|eng\.br|esp\.br|etc\.br|eti\.br|fm\.br|fot\.br|fst\.br|g12\.br|gov\.br|ind\.br|inf\.br|jor\.br|lel\.br|med\.br|mil\.br|net\.br|nom\.br|ntr\.br|odo\.br|org\.br|ppg\.br|pro\.br|psc\.br|psi\.br|rec\.br|slg\.br|tmp\.br|tur\.br|tv\.br|vet\.br|zlg\.br|br|ab\.ca|bc\.ca|mb\.ca|nb\.ca|nf\.ca|ns\.ca|nt\.ca|on\.ca|pe\.ca|qc\.ca|sk\.ca|yk\.ca|ca|cc|ac\.cn|net\.cn|com\.cn|edu\.cn|gov\.cn|org\.cn|bj\.cn|sh\.cn|tj\.cn|cq\.cn|he\.cn|nm\.cn|ln\.cn|jl\.cn|hl\.cn|js\.cn|zj\.cn|ah\.cn|gd\.cn|gx\.cn|hi\.cn|sc\.cn|gz\.cn|yn\.cn|xz\.cn|sn\.cn|gs\.cn|qh\.cn|nx\.cn|xj\.cn|tw\.cn|hk\.cn|mo\.cn|cn|cx|cz|de|dk|fo|com\.ec|tm\.fr|com\.fr|asso\.fr|presse\.fr|fr|gf|gs|co\.il|net\.il|ac\.il|k12\.il|gov\.il|muni\.il|ac\.in|co\.in|org\.in|ernet\.in|gov\.in|net\.in|res\.in|is|it|ac\.jp|co\.jp|go\.jp|or\.jp|ne\.jp|ac\.kr|co\.kr|go\.kr|ne\.kr|nm\.kr|or\.kr|li|lt|lu|asso\.mc|tm\.mc|com\.mm|org\.mm|net\.mm|edu\.mm|gov\.mm|ms|nl|no|nu|pl|ro|org\.ro|store\.ro|tm\.ro|firm\.ro|www\.ro|arts\.ro|rec\.ro|info\.ro|nom\.ro|nt\.ro|se|si|com\.sg|org\.sg|net\.sg|gov\.sg|sk|st|tf|ac\.th|co\.th|go\.th|mi\.th|net\.th|or\.th|tm|to|com\.tr|edu\.tr|gov\.tr|k12\.tr|net\.tr|org\.tr|com\.tw|org\.tw|net\.tw|ac\.uk|uk\.com|uk\.net|gb\.com|gb\.net|vg|sh|kz|ch|info|ua|gov|name|pro|ie|hk|com\.hk|org\.hk|net\.hk|edu\.hk|us|tk|cd|by|ad|lv|eu\.lv|bz|es|jp|cl|ag|mobi|eu|co\.nz|org\.nz|net\.nz|maori\.nz|iwi\.nz|io|la|md|sc|sg|vc|tw|travel|my|se|tv|pt|com\.pt|edu\.pt|asia|fi|com\.ve|net\.ve|fi|org\.ve|web\.ve|info\.ve|co\.ve|tel|im|gr|ru|net\.ru|org\.ru|hr|com\.hr|ly|xyz)$/);
        }
        function t(e, t) {
          var i = e.charAt(0);
          return t = t.split(i), i === e ? t : t[(e = parseInt(e.substring(1), 10)) < 0 ? t.length + e : e - 1];
        }
        function i(e, t) {
          for (var i, a, n = e.charAt(0), r = t.split("&"), s = [], o = {}, l = e.substring(1), u = 0, h = r.length; u < h; u++) if ("" !== (s = (s = r[u].match(/(.*?)=(.*)/)) || [r[u], r[u], ""])[1].replace(/\s/g, "")) {
            if (s[2] = (a = s[2] || "", c.decodeURIComponent(a.replace(/\+/g, " "))), l === s[1]) return s[2];
            (i = s[1].match(/(.*)\[([0-9]+)\]/)) ? (o[i[1]] = o[i[1]] || [], o[i[1]][i[2]] = s[2]) : o[s[1]] = s[2];
          }
          return n === e ? o : o[l];
        }
        return function (a, n) {
          var r = {};
          if ("tld?" === a) return e();
          if (n = n || window.location.toString(), !a) return n;
          if (a = a.toString(), n.match(/^mailto:([^/].+)/)) s = n.match(/^mailto:([^/].+)/), r.protocol = "mailto", r.email = s[1];else {
            if (n.match(/(.*?)\/#!(.*)/) && (n = (s = n.match(/(.*?)\/#!(.*)/))[1] + s[2]), n.match(/(.*?)#(.*)/) && (s = n.match(/(.*?)#(.*)/), r.hash = s[2], n = s[1]), r.hash && a.match(/^#/)) return i(a, r.hash);
            if (n.match(/(.*?)\?(.*)/) && (s = n.match(/(.*?)\?(.*)/), r.query = s[2], n = s[1]), r.query && a.match(/^\?/)) return i(a, r.query);
            if (n.match(/(.*?):?\/\/(.*)/) && (s = n.match(/(.*?):?\/\/(.*)/), r.protocol = s[1].toLowerCase(), n = s[2]), n.match(/(.*?)(\/.*)/) && (s = n.match(/(.*?)(\/.*)/), r.path = s[2], n = s[1]), r.path = (r.path || "").replace(/^([^/])/, "/$1").replace(/\/$/, ""), a.match(/^[-0-9]+$/) && (a = a.replace(/^([^/])/, "/$1")), a.match(/^\//)) return t(a, r.path.substring(1));
            if ((s = (s = t("/-1", r.path.substring(1))) && s.match(/(.*?)\.(.*)/)) && (r.file = s[0], r.filename = s[1], r.fileext = s[2]), n.match(/(.*):([0-9]+)$/) && (s = n.match(/(.*):([0-9]+)$/), r.port = s[2], n = s[1]), n.match(/(.*?)@(.*)/) && (s = n.match(/(.*?)@(.*)/), r.auth = s[1], n = s[2]), r.auth && (s = r.auth.match(/(.*):(.*)/), r.user = s ? s[1] : r.auth, r.pass = s ? s[2] : void 0), r.hostname = n.toLowerCase(), "." === a.charAt(0)) return t(a, r.hostname);
            e() && (s = r.hostname.match(e())) && (r.tld = s[3], r.domain = s[2] ? s[2] + "." + s[3] : void 0, r.sub = s[1] || void 0);
            var s = r.port ? ":" + r.port : "";
            r.protocol = r.protocol || window.location.protocol.replace(":", ""), r.port = r.port || ("https" === r.protocol ? "443" : "80"), r.protocol = r.protocol || ("443" === r.port ? "https" : "http"), r.basic = r.protocol + "://" + r.hostname + s;
          }
          return a in r ? r[a] : "{}" === a ? r : "";
        };
      }(), c.createString = function (e) {
        for (var t = e, i = Math.random().toString(36).substr(2); i.length < t;) i += Math.random().toString(36).substr(2);
        return i.substr(0, e);
      }, c.createAesKey = function () {
        return c.createString(16);
      }, c.generateEncryptyData = function (e, t) {
        if (void 0 === t) return e;
        var i = t.publicKey,
          a = t.version;
        if (void 0 === i || void 0 === a) return e;
        if ("undefined" == typeof CryptoJS || "undefined" == typeof JSEncrypt) return e;
        var n = c.createAesKey();
        try {
          var r = CryptoJS.enc.Utf8.parse(n),
            s = CryptoJS.enc.Utf8.parse(JSON.stringify(e)),
            o = c.isUndefined(CryptoJS.pad.Pkcs7) ? CryptoJS.pad.PKCS7 : CryptoJS.pad.Pkcs7;
          return r = CryptoJS.AES.encrypt(s, r, {
            mode: CryptoJS.mode.ECB,
            padding: o
          }).toString(), (o = new JSEncrypt()).setPublicKey(i), !1 === (o = o.encrypt(n)) ? (v.warn("Encryption failed, return the original data"), e) : {
            pkv: a,
            ekey: o,
            payload: r
          };
        } catch (e) {
          v.warn("Encryption failed, return the original data: " + e);
        }
        return e;
      }, c.getUtm = function () {
        var e = {};
        return c.each(y, function (t) {
          try {
            var i = c.getQueryParam(location.href, t);
            i.length && (e[t] = i);
          } catch (t) {
            v.warn("get utm fail: " + t);
          }
        }), JSON.stringify(e);
      }, c.getQueryParam = function (e, t) {
        return t = t.replace(/[\[]/, "\\[").replace(/[\]]/, "\\]"), e = c.decodeURIComponent(e), null === (e = new RegExp("[\\?&]" + t + "=([^&#]*)").exec(e)) || e && "string" != typeof e[1] && e[1].length ? "" : c.decodeURIComponent(e[1]);
      }, c.getUtmFromQuery = function (e) {
        var t = {};
        return c.each(y, function (i) {
          e[i] && (t[i] = e[i]);
        }), JSON.stringify(t);
      }, c.indexOf = function (e, t) {
        var i = e.indexOf;
        if (i) return i.call(e, t);
        for (var a = 0; a < e.length; a++) if (t === e[a]) return a;
        return -1;
      }, c.checkCalibration = function (e) {
        return e;
      }, c.isClickType = function (e) {
        return {
          tap: 1,
          longpress: 1,
          longtap: 1
        }[e];
      }, c.getCurrentTimeStamp = function () {
        return Date.now();
      }, c.getCurrentDate = function () {
        return new Date(Date.now());
      };
      var v = "object" === a(v) ? v : {};
      v.info = function () {
        if ("object" === ("undefined" == typeof console ? "undefined" : a(console)) && console.log && v.enabled) try {
          return arguments[0] = "[ThinkingData] Info: " + arguments[0], v.listener && v.listener(arguments[0]), console.log.apply(console, arguments);
        } catch (e) {
          v.listener && v.listener(arguments[0]), console.log("[ThinkingData] Info: " + arguments[0]);
        }
      }, v.warn = function () {
        if ("object" === ("undefined" == typeof console ? "undefined" : a(console)) && console.log && v.enabled) try {
          return arguments[0] = "[ThinkingData] Warning: " + arguments[0], console.warn.apply(console, arguments);
        } catch (e) {
          console.warn("[ThinkingData] Warning: " + arguments[0]);
        }
      };
      var b = function () {
          function e() {
            r(this, e), this.config = {
              persistenceName: "thinkingdata",
              persistenceNameOld: "thinkingdata_mg"
            };
          }
          return o(e, [{
            key: "getConfig",
            value: function value() {
              return this.config;
            }
          }, {
            key: "initSdkConfig",
            value: function value() {}
          }, {
            key: "getStorage",
            value: function value(e, t, i) {
              if (e = localStorage.getItem(e), !t) return c.isJSONString(e) ? JSON.parse(e) : {};
              c.isJSONString(e) ? i(JSON.parse(e)) : i({});
            }
          }, {
            key: "setStorage",
            value: function value(e, t) {
              localStorage.setItem(e, t);
            }
          }, {
            key: "removeStorage",
            value: function value(e) {
              localStorage.removeItem(e);
            }
          }, {
            key: "_setSystemProxy",
            value: function value(e) {
              this._sysCallback = e;
            }
          }, {
            key: "getSystemInfo",
            value: function value(e) {
              var t = {
                mp_platform: "web",
                system: this._getOs(),
                screenWidth: window.screen.width,
                screenHeight: window.screen.height,
                systemLanguage: navigator.language
              };
              this._sysCallback && (t = c.extend(t, this._sysCallback(e))), e.success(t), e.complete();
            }
          }, {
            key: "_getOs",
            value: function value() {
              var e = navigator.userAgent;
              return /Windows/i.test(e) ? /Phone/.test(e) || /WPDesktop/.test(e) ? "Windows Phone" : "Windows" : /(iPhone|iPad|iPod)/.test(e) ? "iOS" : /Android/.test(e) ? "Android" : /(BlackBerry|PlayBook|BB10)/i.test(e) ? "BlackBerry" : /Mac/i.test(e) ? "MacOS" : /Linux/.test(e) ? "Linux" : /CrOS/.test(e) ? "ChromeOS" : "";
            }
          }, {
            key: "getNetworkType",
            value: function value(e) {
              e.complete();
            }
          }, {
            key: "onNetworkStatusChange",
            value: function value() {}
          }, {
            key: "request",
            value: function value(e) {
              var t = {},
                i = new XMLHttpRequest();
              if (i.open(e.method, e.url), e.header) for (var a in e.header) i.setRequestHeader(a, e.header[a]);
              return i.onreadystatechange = function () {
                4 === i.readyState && 200 === i.status ? (t.statusCode = 200, c.isJSONString(i.responseText) && (t.data = JSON.parse(i.responseText)), e.success(t)) : 200 !== i.status && (t.errMsg = "network error", e.fail(t));
              }, i.ontimeout = function () {
                t.errMsg = "timeout", e.fail(t);
              }, i.send(e.data), i;
            }
          }, {
            key: "initAutoTrackInstance",
            value: function value(e, t) {
              this.instance = e, this.autoTrack = t.autoTrack;
              var i = this;
              i.onPageShow(), i.autoTrack.appHide && i.instance.timeEvent("ta_page_hide"), "onvisibilitychange" in document && (document.onvisibilitychange = function () {
                document.hidden ? i.onPageHide(!0) : (i.onPageShow(), i.autoTrack.appHide && i.instance.timeEvent("ta_page_hide"));
              });
            }
          }, {
            key: "setGlobal",
            value: function value(e, t) {
              window[t] = e;
            }
          }, {
            key: "getAppOptions",
            value: function value() {}
          }, {
            key: "showToast",
            value: function value() {}
          }, {
            key: "onPageShow",
            value: function value() {
              var e;
              this.autoTrack.appShow && (e = {}, c.extend(e, this.autoTrack.properties), c.isFunction(this.autoTrack.callback) && c.extend(e, this.autoTrack.callback("appShow")), this.instance._internalTrack("ta_page_show", e));
            }
          }, {
            key: "onPageHide",
            value: function value(e) {
              var t;
              this.autoTrack.appHide && (t = {}, c.extend(t, this.autoTrack.properties), c.isFunction(this.autoTrack.callback) && c.extend(t, this.autoTrack.callback("appHide")), this.instance._internalTrack("ta_page_hide", t, new Date(), null, e));
            }
          }, {
            key: "setGlobalData",
            value: function value() {}
          }], [{
            key: "createInstance",
            value: function value() {
              return new e();
            }
          }]), e;
        }(),
        _ = {
          data: 1,
          onLoad: 1,
          onShow: 1,
          onReady: 1,
          onPullDownRefresh: 1,
          onShareAppMessage: 1,
          onShareTimeline: 1,
          onReachBottom: 1,
          onPageScroll: 1,
          onResize: 1,
          onTabItemTap: 1,
          onHide: 1,
          onUnload: 1,
          onAddToFavorites: 1
        },
        k = function () {
          function e(t, i) {
            r(this, e), this.taInstance = t, this.config = i.autoTrack || {}, this.disablePresetList = i.disablePresetProperties || [], this.referrer = "Directly open", this.config.isPlugin ? (t.App = function () {
              App.apply(this, arguments);
            }, inension(t.Page)) : (t = App, App = this._initAppExtention(t), t = Page, Page = this._initPageExtension(t));
          }
          return o(e, [{
            key: "_initPageExtension",
            value: function value(e) {
              var t = this;
              return function (i) {
                var a = i.onShow,
                  n = i.onShareAppMessage,
                  r = i.onUnload,
                  s = i.onAddToFavorites;
                return i.onShow = function (e) {
                  t.onPageShow(), "function" == typeof a && a.call(this, e);
                }, "function" == typeof n && (i.onShareAppMessage = function (e) {
                  return e = n.call(this, e), t.onPageShare(e);
                }), i.onUnload = function () {
                  t.onPageUnload(), "function" == typeof r && r.call(this);
                }, i.onAddToFavorites = function () {
                  t.onPageAddToFavorites(), "function" == typeof s && s.call(this);
                }, t._handleClickProxy(i), e(i);
              };
            }
          }, {
            key: "_handleClickProxy",
            value: function value(e) {
              if (this.config.mpClick) {
                var t,
                  i = [];
                for (t in e) "function" != typeof e[t] || _[t] || i.push(t);
                for (var a = 0; a < i.length; a++) this.clickMethodProxy(e, i[a]);
              }
            }
          }, {
            key: "clickMethodProxy",
            value: function value(e, t) {
              var i = this,
                a = e[t];
              e[t] = function () {
                var e = a.call(this, arguments),
                  t = arguments[0];
                return c.isObject(t) && i._trackClickEvent(t), e;
              };
            }
          }, {
            key: "_trackClickEvent",
            value: function value(e) {
              var t = e.currentTarget || {},
                i = e.target || {};
              i.id && t.id && i.id !== t.id || (i = {}, (e = e.type) && c.isClickType(e) && (e = t.dataset || {}, this.disablePresetList.includes("#element_id") || (i["#element_id"] = t.id), this.disablePresetList.includes("#element_type") || (i["#element_type"] = e.type), this.disablePresetList.includes("#element_content") || (i["#element_content"] = e.content), this.disablePresetList.includes("#element_name") || (i["#element_name"] = e.name), this.disablePresetList.includes("#url_path") || (i.$url_path = this._getCurrentPath()), c.extend(i, this.config.properties), c.isFunction(this.config.callback) && c.extend(i, this.config.callback("mpClick")), this.taInstance._internalTrack("ta_mp_click", i)));
            }
          }, {
            key: "_initAppExtention",
            value: function value(e) {
              var t = this;
              return function (i) {
                var a = i.onLaunch,
                  n = i.onShow,
                  r = i.onHide;
                return i.onLaunch = function (e) {
                  t.onAppLaunch(e, this), "function" == typeof a && a.call(this, e);
                }, i.onShow = function (e) {
                  t.onAppShow(e), "function" == typeof n && n.call(this, e);
                }, i.onHide = function () {
                  t.onAppHide(), "function" == typeof r && r.call(this);
                }, e(i);
              };
            }
          }, {
            key: "onAppLaunch",
            value: function value(e, t) {
              this._setAutoTrackProperties(e), c.isUndefined(t) || (t[this.taInstance.name] = this.taInstance), this.config.appLaunch && (t = {}, this.disablePresetList.includes("#url_path") || e && e.path && (t["#url_path"] = this._getPath(e.path)), e && (this.disablePresetList.includes("#utm") || e.query && (t["#utm"] = c.getUtmFromQuery(e.query)), this.disablePresetList.includes("#start_reason") || (t["#start_reason"] = JSON.stringify(e))), c.extend(t, this.config.properties), c.isFunction(this.config.callback) && c.extend(t, this.config.callback("appLaunch")), this.taInstance._internalTrack("ta_mp_launch", t));
            }
          }, {
            key: "onAppShow",
            value: function value(e) {
              var t;
              this.config.appHide && this.taInstance.timeEvent("ta_mp_hide"), this._setAutoTrackProperties(e), this.config.appShow && (t = {}, this.disablePresetList.includes("#url_path") || e && e.path && (t["#url_path"] = this._getPath(e.path)), e && (this.disablePresetList.includes("#utm") || e.query && (t["#utm"] = c.getUtmFromQuery(e.query)), this.disablePresetList.includes("#start_reason") || (t["#start_reason"] = JSON.stringify(e))), c.extend(t, this.config.properties), c.isFunction(this.config.callback) && c.extend(t, this.config.callback("appShow")), this.taInstance._internalTrack("ta_mp_show", t));
            }
          }, {
            key: "onAppHide",
            value: function value() {
              var e;
              this.config.appHide && (e = {}, this.disablePresetList.includes("#url_path") || (e["#url_path"] = this._getCurrentPath()), c.extend(e, this.config.properties), c.isFunction(this.config.callback) && c.extend(e, this.config.callback("appHide")), this.taInstance._internalTrack("ta_mp_hide", e), this.taInstance.flush());
            }
          }, {
            key: "_getCurrentPath",
            value: function value() {
              var e = "Not to get";
              try {
                var t = getCurrentPages();
                e = t[t.length - 1].route;
              } catch (e) {
                v.info(e);
              }
              return e;
            }
          }, {
            key: "_setAutoTrackProperties",
            value: function value(e) {
              var t = {};
              this.disablePresetList.includes("#scene") || (t["#scene"] = e.scene), this.taInstance._setAutoTrackProperties(t);
            }
          }, {
            key: "_getPath",
            value: function value(e) {
              return "string" == typeof e ? e.replace(/^\//, "") : "Abnormal values";
            }
          }, {
            key: "_generateShareInfo",
            value: function value() {
              return JSON.stringify({
                distinctId: this.taInstance.getDistinctId()
              });
            }
          }, {
            key: "onPageShare",
            value: function value(e) {
              var t = c.isObject(e) ? e : {};
              return this.config.pageShare && (e = {}, this.disablePresetList.includes("#url_path") || (e["#url_path"] = this._getCurrentPath()), c.extend(e, this.config.properties), c.isFunction(this.config.callback) && c.extend(e, this.config.callback("pageShare")), this.taInstance._internalTrack("ta_mp_share", e), !c.isUndefined(t.path) && "" !== t.path || (t.path = this._getCurrentPath()), c.isString(t.path) && (-1 === t.path.indexOf("?") ? t.path = t.path + "?" : "&" !== t.path.slice(-1) && (t.path = t.path + "&"), t.path = t.path + "tdshare=" + encodeURIComponent(this._generateShareInfo()))), t;
            }
          }, {
            key: "onPageShow",
            value: function value() {
              var e, t;
              this.config.pageLeave && this.taInstance.timeEvent("ta_page_leave"), this.config.pageShow && (e = this._getCurrentPath(), t = {}, this.disablePresetList.includes("#url_path") || (t["#url_path"] = e || "The system did not get a value"), this.disablePresetList.includes("#referrer") || (t["#referrer"] = this.referrer), c.extend(t, this.config.properties), c.isFunction(this.config.callback) && c.extend(t, this.config.callback("pageShow")), this.referrer = e, this.taInstance._internalTrack("ta_mp_view", t));
            }
          }, {
            key: "onPageUnload",
            value: function value() {
              var e, t;
              this.config.pageLeave && (e = this._getCurrentPath(), t = {}, this.disablePresetList.includes("#url_path") || (t["#url_path"] = e || "The system did not get a value"), c.extend(t, this.config.properties), c.isFunction(this.config.callback) && c.extend(t, this.config.callback("pageLeave")), this.taInstance._internalTrack("ta_page_leave", t));
            }
          }, {
            key: "onPageAddToFavorites",
            value: function value() {
              var e, t;
              this.config.mpFavorite && (e = this._getCurrentPath(), t = {}, this.disablePresetList.includes("#url_path") || (t["#url_path"] = e || "The system did not get a value"), c.extend(t, this.config.properties), c.isFunction(this.config.callback) && c.extend(t, this.config.callback("mpFavorite")), this.taInstance._internalTrack("ta_add_favorite", t));
            }
          }]), e;
        }(),
        S = function () {
          function e(t, i, a) {
            var n = this;
            r(this, e), this.taInstance = t, this.config = i.autoTrack || {}, this.disablePresetList = i.disablePresetProperties || [], i = a.getLaunchOptionsSync(), this._onLaunch(i), this._onShow(i), this.startTracked = !0, a.onShow(function (e) {
              n._onShow(e);
            }), a.onHide(function () {
              var e;
              n.startTracked = !1, n.config.appHide && (e = {}, c.extend(e, n.config.properties), c.isFunction(n.config.callback) && c.extend(e, n.config.callback("appHide")), n.taInstance._internalTrack("ta_mg_hide", e), n.taInstance.flush());
            });
          }
          return o(e, [{
            key: "_onLaunch",
            value: function value(e) {
              var t;
              this.disablePresetList.includes("#scene") || e && e.scene && this.taInstance._setAutoTrackProperties({
                "#scene": e.scene
              }), this.config.appLaunch && (t = {}, c.extend(t, this.config.properties), c.isFunction(this.config.callback) && c.extend(t, this.config.callback("appLaunch")), this.disablePresetList.includes("#start_reason") || e && (t["#start_reason"] = JSON.stringify(e)), this.taInstance._internalTrack("ta_mg_launch", t));
            }
          }, {
            key: "_onShow",
            value: function value(e) {
              var t;
              this.startTracked || (this.config.appHide && this.taInstance.timeEvent("ta_mg_hide"), this.config.appShow && (t = {}, c.extend(t, this.config.properties), c.isFunction(this.config.callback) && c.extend(t, this.config.callback("appShow")), this.disablePresetList.includes("#start_reason") || e && (t["#start_reason"] = JSON.stringify(e)), this.taInstance._internalTrack("ta_mg_show", t)));
            }
          }]), e;
        }(),
        I = function () {
          function e(t, i, a) {
            r(this, e), this.api = t, this.config = i, this._config = a;
          }
          return o(e, [{
            key: "getConfig",
            value: function value() {
              return this.config;
            }
          }, {
            key: "initSdkConfig",
            value: function value() {}
          }, {
            key: "getStorage",
            value: function value(e, t, i) {
              if (t) this.api.getStorage({
                key: e,
                success: function success(e) {
                  e = c.isJSONString(e.data) ? JSON.parse(e.data) : {}, i(e);
                },
                fail: function fail() {
                  v.warn("getStorage faild"), i({});
                }
              });else try {
                if ("dd_mp" === this._config.platform || "ali_mp" === this._config.platform || "ali_mg" === this._config.platform) {
                  var a = this.api.getStorageSync({
                    key: e
                  });
                  return c.isJSONString(a.data) ? JSON.parse(a.data) : {};
                }
                return a = this.api.getStorageSync(e), c.isJSONString(a) ? JSON.parse(a) : {};
              } catch (e) {
                return {};
              }
            }
          }, {
            key: "setStorage",
            value: function value(e, t) {
              try {
                "ali_mp" === this._config.platform || "tb_mp" === this._config.platform || "dd_mp" === this._config.platform || "ali_mg" === this._config.platform ? this.api.setStorageSync({
                  key: e,
                  data: t
                }) : this.api.setStorageSync(e, t);
              } catch (e) {}
            }
          }, {
            key: "removeStorage",
            value: function value(e) {
              try {
                c.isFunction(this.api.removeStorage) ? this.api.removeStorage({
                  key: e
                }) : c.isFunction(this.api.deleteStorage) && this.api.deleteStorage({
                  key: e
                });
              } catch (e) {}
            }
          }, {
            key: "_getPlatform",
            value: function value() {
              return "";
            }
          }, {
            key: "getSystemInfo",
            value: function value(e) {
              var t = this._config.mpPlatform,
                i = this;
              this.api.getSystemInfo({
                success: function success(a) {
                  var n;
                  c.isFunction(t) ? a.mp_platform = t(a) : a.mp_platform = t, "ali_mp" !== i._config.platform && "ali_mg" !== i._config.platform && "kuaishou_mp" !== i._config.platform && "kuaishou_mg" !== i._config.platform || (a.system = a.platform + " " + a.system), "wechat_mp" === i._config.platform || "wechat_mg" === i._config.platform ? (n = i.api.getAccountInfoSync(), a.appVersion = n.miniProgram.version) : "tt_mg" !== i._config.platform && "tt_mg" !== i._config.platform || (a.appVersion = i.api.getEnvInfoSync().microapp.mpVersion), e.success(a), "wechat" === t && e.complete();
                },
                complete: function complete() {
                  e.complete();
                }
              });
            }
          }, {
            key: "getNetworkType",
            value: function value(e) {
              c.isFunction(this.api.getNetworkType) ? this.api.getNetworkType({
                success: function success(t) {
                  e.success(t);
                },
                complete: function complete() {
                  e.complete();
                }
              }) : (e.success({}), e.complete());
            }
          }, {
            key: "onNetworkStatusChange",
            value: function value(e) {
              c.isFunction(this.api.onNetworkStatusChange) ? this.api.onNetworkStatusChange(e) : e({});
            }
          }, {
            key: "request",
            value: function value(e) {
              if ("ali_mp" !== this._config.platform && "dd_mp" !== this._config.platform && "ali_mg" !== this._config.platform) return this.api.request(e);
              var t = c.extend({}, e);
              return t.headers = e.header, t.header = void 0, t.success = function (t) {
                t.statusCode = t.status, e.success(t);
              }, t.fail = function (t) {
                t.errMsg = t.errorMessage, e.fail(t);
              }, "dd_mp" === this._config.platform ? this.api.httpRequest(t) : this.api.request(t);
            }
          }, {
            key: "initAutoTrackInstance",
            value: function value(e, t) {
              return c.isObject(t.autoTrack) && (t.autoTrack.isPlugin = t.is_plugin), new (this._config.mp ? k : S)(e, t, this.api);
            }
          }, {
            key: "setGlobal",
            value: function value(e, t) {
              this._config.mp ? v.warn("ThinkingAnalytics: we do not set global name for TA instance when you do not enable auto track.") : "ali_mg" !== this._config.platform && (GameGlobal[t] = e);
            }
          }, {
            key: "getAppOptions",
            value: function value(e) {
              var t = {};
              try {
                t = this.api.getLaunchOptionsSync();
              } catch (e) {
                v.warn("Cannot get launch options.");
              }
              if (c.isFunction(e)) try {
                this._config.mp ? this.api.onAppShow(e) : this.api.onShow(e);
              } catch (e) {
                v.warn("Cannot register onShow callback.");
              }
              return t;
            }
          }, {
            key: "showToast",
            value: function value(e) {
              var t;
              c.isFunction(this.api.showToast) && (t = {
                title: e
              }, "dd_mp" !== this._config.platform && "ali_mp" !== this._config.platform || (t.content = e), this.api.showToast(t));
            }
          }, {
            key: "setGlobalData",
            value: function value(e) {
              "wechat_mg" === this._config.platform ? GameGlobal && (GameGlobal.tdanalytics2024 = e) : "ali_mp" === this._config.platform ? i.tdanalytics2024 = e : "tt_mp" === this._config.platform || "kuaishou_mp" === this._config.platform ? this.api.tdanalytics2024 = e : globalThis.tdanalytics2024 = e;
            }
          }], [{
            key: "createInstance",
            value: function value() {
              return this._createInstance("R_CURRENT_PLATFORM");
            }
          }, {
            key: "_createInstance",
            value: function value(t) {
              switch (t) {
                case "wechat_mp":
                  return new e(wx, {
                    persistenceName: "thinkingdata",
                    persistenceNameOld: "thinkingdata_wechat",
                    plat: "wx"
                  }, {
                    mpPlatform: "wechat",
                    mp: !0,
                    platform: t
                  });
                case "wechat_mg":
                  return new e(wx, {
                    persistenceName: "thinkingdata",
                    persistenceNameOld: "thinkingdata_wechat_game",
                    plat: "wx"
                  }, {
                    mpPlatform: "wechat",
                    platform: t
                  });
                case "qq_mp":
                  return new e(qq, {
                    persistenceName: "thinkingdata",
                    persistenceNameOld: "thinkingdata_qq"
                  }, {
                    mpPlatform: "qq",
                    mp: !0,
                    platform: t
                  });
                case "qq_mg":
                  return new e(qq, {
                    persistenceName: "thinkingdata",
                    persistenceNameOld: "thinkingdata_qq_game"
                  }, {
                    mpPlatform: "qq",
                    platform: t
                  });
                case "baidu_mp":
                  return new e(swan, {
                    persistenceName: "thinkingdata",
                    persistenceNameOld: "thinkingdata_swan"
                  }, {
                    mpPlatform: function mpPlatform(e) {
                      return e.host;
                    },
                    mp: !0,
                    platform: t
                  });
                case "baidu_mg":
                  return new e(swan, {
                    persistenceName: "thinkingdata",
                    persistenceNameOld: "thinkingdata_swan_game"
                  }, {
                    mpPlatform: function mpPlatform(e) {
                      return e.host;
                    },
                    platform: t
                  });
                case "tt_mg":
                  return new e(tt, {
                    persistenceName: "thinkingdata",
                    persistenceNameOld: "thinkingdata_tt_game"
                  }, {
                    mpPlatform: function mpPlatform(e) {
                      return e.appName;
                    },
                    platform: t
                  });
                case "tt_mp":
                  return new e(tt, {
                    persistenceName: "thinkingdata",
                    persistenceNameOld: "thinkingdata_tt"
                  }, {
                    mpPlatform: function mpPlatform(e) {
                      return e.appName;
                    },
                    mp: !0,
                    platform: t
                  });
                case "ali_mp":
                  return new e(my, {
                    persistenceName: "thinkingdata",
                    persistenceNameOld: "thinkingdata_ali"
                  }, {
                    mpPlatform: function mpPlatform(e) {
                      return e.app;
                    },
                    mp: !0,
                    platform: t
                  });
                case "ali_mg":
                  return new e(my, {
                    persistenceName: "thinkingdata",
                    persistenceNameOld: "thinkingdata_ali_game"
                  }, {
                    mpPlatform: function mpPlatform(e) {
                      return e.app;
                    },
                    platform: t
                  });
                case "dd_mp":
                  return new e(dd, {
                    persistenceName: "thinkingdata",
                    persistenceNameOld: "thinkingdata_dd"
                  }, {
                    mpPlatform: "dingding",
                    mp: !0,
                    platform: t
                  });
                case "bl_mg":
                  return new e(bl, {
                    persistenceName: "thinkingdata",
                    persistenceNameOld: "thinkingdata_mg"
                  }, {
                    mpPlatform: "bilibili",
                    platform: t
                  });
                case "kuaishou_mp":
                  return new e(ks, {
                    persistenceName: "thinkingdata",
                    persistenceNameOld: "thinkingdata_kuaishou"
                  }, {
                    mpPlatform: "kuaishou",
                    mp: !0,
                    platform: t
                  });
                case "kuaishou_mg":
                  return new e(ks, {
                    persistenceName: "thinkingdata",
                    persistenceNameOld: "thinkingdata_kuaishou"
                  }, {
                    mpPlatform: "kuaishou",
                    platform: t
                  });
                case "qh360_mg":
                  return new e(qh, {
                    persistenceName: "thinkingdata",
                    persistenceNameOld: "thinkingdata_qh360"
                  }, {
                    mpPlatform: "qh360",
                    platform: t
                  });
                case "tb_mp":
                  return new e(my, {
                    persistenceName: "thinkingdata",
                    persistenceNameOld: "thinkingdata_tb"
                  }, {
                    mpPlatform: "tb",
                    mp: !0,
                    platform: t
                  });
                case "jd_mp":
                  return new e(jd, {
                    persistenceName: "thinkingdata",
                    persistenceNameOld: "thinkingdata_jd"
                  }, {
                    mpPlatform: "jd",
                    mp: !0,
                    platform: t
                  });
                case "qh360_mp":
                  return new e(qh, {
                    persistenceName: "thinkingdata",
                    persistenceNameOld: "thinkingdata_qh360"
                  }, {
                    mpPlatform: "qh360",
                    mp: !0,
                    platform: t
                  });
                case "WEB":
                  return new b.createInstance();
              }
            }
          }]), e;
        }(),
        P = function e(t, i) {
          var a = this;
          r(this, e), this.taInstance = t, this.config = i || {}, this.config.appShow && this.taInstance._internalTrack("ta_mg_show"), this.config.appHide && this.taInstance.timeEvent("ta_mg_hide"), qg.onShow(function () {
            var e;
            a.config.appHide && a.taInstance.timeEvent("ta_mg_hide"), a.config.appShow && (e = {}, c.extend(e, a.config.properties), c.isFunction(a.config.callback) && c.extend(e, a.config.callback("appShow")), a.taInstance._internalTrack("ta_mg_show"));
          }), qg.onHide(function () {
            var e;
            a.config.appHide && (e = {}, c.extend(e, a.config.properties), c.isFunction(a.config.callback) && c.extend(e, a.config.callback("appHide")), a.taInstance._internalTrack("ta_mg_hide"));
          });
        },
        C = function () {
          function e() {
            r(this, e), this.config = {
              persistenceName: "thinkingdata",
              persistenceNameOld: "thinkingdata_qg_vivo_game",
              asyncPersistence: !0
            };
          }
          return o(e, [{
            key: "getConfig",
            value: function value() {
              return this.config || {};
            }
          }, {
            key: "initSdkConfig",
            value: function value() {}
          }, {
            key: "getStorage",
            value: function value(e, t, i) {
              if (!t) return t = qg.getStorageSync({
                key: e
              }), c.isJSONString(t) ? JSON.parse(t) : {};
              qg.getStorage({
                key: e,
                success: function success(e) {
                  e = c.isJSONString(e) ? JSON.parse(e) : {}, i(e);
                },
                fail: function fail() {
                  i({});
                }
              });
            }
          }, {
            key: "setStorage",
            value: function value(e, t) {
              qg.setStorage({
                key: e,
                value: t
              });
            }
          }, {
            key: "removeStorage",
            value: function value(e) {
              qg.deleteStorage({
                key: e
              });
            }
          }, {
            key: "getSystemInfo",
            value: function value(e) {
              qg.getSystemInfo({
                success: function success(t) {
                  var i = t,
                    a = [t.osType, t.osVersionName].join(" ");
                  i.brand = t.manufacturer, i.system = a, i.mp_platform = "vivo_qg", e.success(i);
                },
                complete: function complete() {
                  e.complete();
                }
              });
            }
          }, {
            key: "getNetworkType",
            value: function value(e) {
              qg.getNetworkType({
                success: function success(t) {
                  var i = t;
                  i.networkType = t.type, e.success(i);
                },
                complete: function complete() {
                  e.complete();
                }
              });
            }
          }, {
            key: "onNetworkStatusChange",
            value: function value(e) {
              qg.subscribeNetworkStatus({
                callback: function callback(t) {
                  var i = t;
                  i.networkType = t.type, e(i);
                }
              });
            }
          }, {
            key: "request",
            value: function value(e) {
              return qg.request({
                url: e.url,
                data: e.data,
                method: e.method,
                header: e.header,
                success: function success(t) {
                  e.success(t);
                },
                fail: function fail(t) {
                  e.fail(t);
                }
              });
            }
          }, {
            key: "initAutoTrackInstance",
            value: function value(e, t) {
              return new P(e, t.autoTrack);
            }
          }, {
            key: "setGlobal",
            value: function value(e, t) {
              globalThis[t] = e;
            }
          }, {
            key: "getAppOptions",
            value: function value() {
              return {};
            }
          }, {
            key: "showToast",
            value: function value(e) {
              qg.showToast({
                message: e,
                duration: 0
              });
            }
          }, {
            key: "setGlobalData",
            value: function value() {}
          }], [{
            key: "createInstance",
            value: function value() {
              return new e();
            }
          }]), e;
        }(),
        A = function e(t, i, a) {
          var n = this;
          r(this, e), this.taInstance = t, this.config = i || {}, this.config.appShow && (i = {}, c.extend(i, this.config.properties), c.isFunction(this.config.callback) && c.extend(i, this.config.callback("appShow")), this.taInstance._internalTrack("ta_mg_show", i)), this.config.appHide && this.taInstance.timeEvent("ta_mg_hide"), a.onShow(function () {
            var e;
            n.config.appHide && n.taInstance.timeEvent("ta_mg_hide"), n.config.appShow && (e = {}, c.extend(e, n.config.properties), c.isFunction(n.config.callback) && c.extend(e, n.config.callback("appShow")), n.taInstance._internalTrack("ta_mg_show", e));
          }), a.onHide(function () {
            var e;
            n.config.appHide && (e = {}, c.extend(e, n.config.properties), c.isFunction(n.config.callback) && c.extend(e, n.config.callback("appHide")), n.taInstance._internalTrack("ta_mg_hide", e));
          });
        },
        w = function () {
          function e(t, i, a) {
            r(this, e), this.api = t, this.config = i, this._config = a;
          }
          return o(e, [{
            key: "getConfig",
            value: function value() {
              return this.config || {};
            }
          }, {
            key: "initSdkConfig",
            value: function value() {}
          }, {
            key: "getStorage",
            value: function value(e, t, i) {
              if (e = localStorage.getItem(e), !t) return c.isJSONString(e) ? JSON.parse(e) : {};
              c.isJSONString(e) ? i(JSON.parse(e)) : i({});
            }
          }, {
            key: "setStorage",
            value: function value(e, t) {
              localStorage.setItem(e, t);
            }
          }, {
            key: "removeStorage",
            value: function value(e) {
              localStorage.removeItem(e);
            }
          }, {
            key: "getSystemInfo",
            value: function value(e) {
              var t = this._config.mpPlatform;
              this.api.getSystemInfo({
                success: function success(i) {
                  i.mp_platform = t, e.success(i);
                },
                complete: function complete() {
                  e.complete();
                }
              });
            }
          }, {
            key: "getNetworkType",
            value: function value(e) {
              this.api.getNetworkType({
                success: function success(t) {
                  e.success(t);
                },
                complete: function complete() {
                  e.complete();
                }
              });
            }
          }, {
            key: "onNetworkStatusChange",
            value: function value(e) {
              this.api.onNetworkStatusChange({
                callback: function callback(t) {
                  e(t);
                }
              });
            }
          }, {
            key: "request",
            value: function value(e) {
              var t = {},
                i = new XMLHttpRequest();
              if (i.open(e.method, e.url), e.header) for (var a in e.header) i.setRequestHeader(a, e.header[a]);
              return i.onreadystatechange = function () {
                4 === i.readyState && 200 === i.status ? (t.statusCode = 200, c.isJSONString(i.responseText) && (t.data = JSON.parse(i.responseText)), e.success(t)) : 200 !== i.status && (t.errMsg = "network error", e.fail(t));
              }, i.ontimeout = function () {
                t.errMsg = "timeout", e.fail(t);
              }, i.send(e.data), i;
            }
          }, {
            key: "initAutoTrackInstance",
            value: function value(e, t) {
              return new A(e, t.autoTrack, this.api);
            }
          }, {
            key: "setGlobal",
            value: function value(e, t) {
              globalThis[t] = e;
            }
          }, {
            key: "getAppOptions",
            value: function value() {
              return this.api.getLaunchOptionsSync();
            }
          }, {
            key: "showToast",
            value: function value(e) {
              this.api.showToast({
                title: e,
                icon: "none",
                duration: 2e3
              });
            }
          }, {
            key: "setGlobalData",
            value: function value() {}
          }], [{
            key: "createInstance",
            value: function value() {
              return this._createInstance("R_CURRENT_PLATFORM");
            }
          }, {
            key: "_createInstance",
            value: function value(t) {
              switch (t) {
                case "oppo":
                  return new e(qg, {
                    persistenceName: "thinkingdata",
                    persistenceNameOld: "thinkingdata_qg_oppo_game"
                  }, {
                    mpPlatform: "oppo_qg"
                  });
                case "huawei":
                  return new e(hbs, {
                    persistenceName: "thinkingdata",
                    persistenceNameOld: "thinkingdata_qg_huawei_game"
                  }, {
                    mpPlatform: "huawei_qg"
                  });
                case "mz":
                  return new e(qg, {
                    persistenceName: "thinkingdata",
                    persistenceNameOld: "thinkingdata_qg_mz_game"
                  }, {
                    mpPlatform: "mz"
                  });
                case "xiaomi":
                  return new e(qg, {
                    persistenceName: "thinkingdata",
                    persistenceNameOld: "thinkingdata_qg"
                  }, {
                    mpPlatform: "xiaomi"
                  });
              }
            }
          }]), e;
        }(),
        O = function (e) {
          var t,
            i = Object.prototype,
            a = i.hasOwnProperty,
            n = Object.defineProperty || function (e, t, i) {
              e[t] = i.value;
            },
            r = "function" == typeof Symbol ? Symbol : {},
            s = r.iterator || "@@iterator",
            o = r.asyncIterator || "@@asyncIterator",
            c = r.toStringTag || "@@toStringTag";
          function l(e, t, i) {
            return Object.defineProperty(e, t, {
              value: i,
              enumerable: !0,
              configurable: !0,
              writable: !0
            }), e[t];
          }
          try {
            l({}, "");
          } catch (i) {
            l = function l(e, t, i) {
              return e[t] = i;
            };
          }
          function u(e, i, a, r) {
            var s, o, c, l;
            return i = i && i.prototype instanceof y ? i : y, i = Object.create(i.prototype), r = new A(r || []), n(i, "_invoke", {
              value: (s = e, o = a, c = r, l = p, function (e, i) {
                if (l === f) throw new Error("Generator is already running");
                if (l === m) {
                  if ("throw" === e) throw i;
                  return {
                    value: t,
                    done: !0
                  };
                }
                for (c.method = e, c.arg = i;;) {
                  var a = c.delegate;
                  if (a) {
                    var n = function e(i, a) {
                      var n,
                        r = a.method;
                      return (n = i.iterator[r]) === t ? (a.delegate = null, "throw" === r && i.iterator.return && (a.method = "return", a.arg = t, e(i, a), "throw" === a.method) || "return" !== r && (a.method = "throw", a.arg = new TypeError("The iterator does not provide a '" + r + "' method")), g) : "throw" === (n = h(n, i.iterator, a.arg)).type ? (a.method = "throw", a.arg = n.arg, a.delegate = null, g) : (n = n.arg) ? n.done ? (a[i.resultName] = n.value, a.next = i.nextLoc, "return" !== a.method && (a.method = "next", a.arg = t), a.delegate = null, g) : n : (a.method = "throw", a.arg = new TypeError("iterator result is not an object"), a.delegate = null, g);
                    }(a, c);
                    if (n) {
                      if (n === g) continue;
                      return n;
                    }
                  }
                  if ("next" === c.method) c.sent = c._sent = c.arg;else if ("throw" === c.method) {
                    if (l === p) throw l = m, c.arg;
                    c.dispatchException(c.arg);
                  } else "return" === c.method && c.abrupt("return", c.arg);
                  if (l = f, "normal" === (n = h(s, o, c)).type) {
                    if (l = c.done ? m : d, n.arg !== g) return {
                      value: n.arg,
                      done: c.done
                    };
                  } else "throw" === n.type && (l = m, c.method = "throw", c.arg = n.arg);
                }
              })
            }), i;
          }
          function h(e, t, i) {
            try {
              return {
                type: "normal",
                arg: e.call(t, i)
              };
            } catch (e) {
              return {
                type: "throw",
                arg: e
              };
            }
          }
          e.wrap = u;
          var p = "suspendedStart",
            d = "suspendedYield",
            f = "executing",
            m = "completed",
            g = {};
          function y() {}
          function v() {}
          function b() {}
          var _ = {};
          l(_, s, function () {
            return this;
          }), (r = (r = Object.getPrototypeOf) && r(r(w([])))) && r !== i && a.call(r, s) && (_ = r);
          var k = b.prototype = y.prototype = Object.create(_);
          function S(e) {
            ["next", "throw", "return"].forEach(function (t) {
              l(e, t, function (e) {
                return this._invoke(t, e);
              });
            });
          }
          function I(e, t) {
            var i;
            n(this, "_invoke", {
              value: function value(n, r) {
                function s() {
                  return new t(function (i, s) {
                    !function i(n, r, s, o) {
                      if ("throw" !== (n = h(e[n], e, r)).type) {
                        var c = n.arg;
                        return (r = c.value) && "object" == _typeof2(r) && a.call(r, "__await") ? t.resolve(r.__await).then(function (e) {
                          i("next", e, s, o);
                        }, function (e) {
                          i("throw", e, s, o);
                        }) : t.resolve(r).then(function (e) {
                          c.value = e, s(c);
                        }, function (e) {
                          return i("throw", e, s, o);
                        });
                      }
                      o(n.arg);
                    }(n, r, i, s);
                  });
                }
                return i = i ? i.then(s, s) : s();
              }
            });
          }
          function P(e) {
            var t = {
              tryLoc: e[0]
            };
            1 in e && (t.catchLoc = e[1]), 2 in e && (t.finallyLoc = e[2], t.afterLoc = e[3]), this.tryEntries.push(t);
          }
          function C(e) {
            var t = e.completion || {};
            t.type = "normal", delete t.arg, e.completion = t;
          }
          function A(e) {
            this.tryEntries = [{
              tryLoc: "root"
            }], e.forEach(P, this), this.reset(!0);
          }
          function w(e) {
            if (null != e) {
              if (i = e[s]) return i.call(e);
              if ("function" == typeof e.next) return e;
              if (!isNaN(e.length)) {
                var i,
                  n = -1;
                return (i = function i() {
                  for (; ++n < e.length;) if (a.call(e, n)) return i.value = e[n], i.done = !1, i;
                  return i.value = t, i.done = !0, i;
                }).next = i;
              }
            }
            throw new TypeError(_typeof2(e) + " is not iterable");
          }
          return n(k, "constructor", {
            value: v.prototype = b,
            configurable: !0
          }), n(b, "constructor", {
            value: v,
            configurable: !0
          }), v.displayName = l(b, c, "GeneratorFunction"), e.isGeneratorFunction = function (e) {
            return !!(e = "function" == typeof e && e.constructor) && (e === v || "GeneratorFunction" === (e.displayName || e.name));
          }, e.mark = function (e) {
            return Object.setPrototypeOf ? Object.setPrototypeOf(e, b) : (e.__proto__ = b, l(e, c, "GeneratorFunction")), e.prototype = Object.create(k), e;
          }, e.awrap = function (e) {
            return {
              __await: e
            };
          }, S(I.prototype), l(I.prototype, o, function () {
            return this;
          }), e.AsyncIterator = I, e.async = function (t, i, a, n, r) {
            void 0 === r && (r = Promise);
            var s = new I(u(t, i, a, n), r);
            return e.isGeneratorFunction(i) ? s : s.next().then(function (e) {
              return e.done ? e.value : s.next();
            });
          }, S(k), l(k, c, "Generator"), l(k, s, function () {
            return this;
          }), l(k, "toString", function () {
            return "[object Generator]";
          }), e.keys = function (e) {
            var t,
              i = Object(e),
              a = [];
            for (t in i) a.push(t);
            return a.reverse(), function e() {
              for (; a.length;) {
                var t = a.pop();
                if (t in i) return e.value = t, e.done = !1, e;
              }
              return e.done = !0, e;
            };
          }, e.values = w, A.prototype = {
            constructor: A,
            reset: function reset(e) {
              if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(C), !e) for (var i in this) "t" === i.charAt(0) && a.call(this, i) && !isNaN(+i.slice(1)) && (this[i] = t);
            },
            stop: function stop() {
              this.done = !0;
              var e = this.tryEntries[0].completion;
              if ("throw" === e.type) throw e.arg;
              return this.rval;
            },
            dispatchException: function dispatchException(e) {
              if (this.done) throw e;
              var i = this;
              function n(a, n) {
                return o.type = "throw", o.arg = e, i.next = a, n && (i.method = "next", i.arg = t), !!n;
              }
              for (var r = this.tryEntries.length - 1; 0 <= r; --r) {
                var s = this.tryEntries[r],
                  o = s.completion;
                if ("root" === s.tryLoc) return n("end");
                if (s.tryLoc <= this.prev) {
                  var c = a.call(s, "catchLoc"),
                    l = a.call(s, "finallyLoc");
                  if (c && l) {
                    if (this.prev < s.catchLoc) return n(s.catchLoc, !0);
                    if (this.prev < s.finallyLoc) return n(s.finallyLoc);
                  } else if (c) {
                    if (this.prev < s.catchLoc) return n(s.catchLoc, !0);
                  } else {
                    if (!l) throw new Error("try statement without catch or finally");
                    if (this.prev < s.finallyLoc) return n(s.finallyLoc);
                  }
                }
              }
            },
            abrupt: function abrupt(e, t) {
              for (var i = this.tryEntries.length - 1; 0 <= i; --i) {
                var n = this.tryEntries[i];
                if (n.tryLoc <= this.prev && a.call(n, "finallyLoc") && this.prev < n.finallyLoc) {
                  var r = n;
                  break;
                }
              }
              r && ("break" === e || "continue" === e) && r.tryLoc <= t && t <= r.finallyLoc && (r = null);
              var s = r ? r.completion : {};
              return s.type = e, s.arg = t, r ? (this.method = "next", this.next = r.finallyLoc, g) : this.complete(s);
            },
            complete: function complete(e, t) {
              if ("throw" === e.type) throw e.arg;
              return "break" === e.type || "continue" === e.type ? this.next = e.arg : "return" === e.type ? (this.rval = this.arg = e.arg, this.method = "return", this.next = "end") : "normal" === e.type && t && (this.next = t), g;
            },
            finish: function finish(e) {
              for (var t = this.tryEntries.length - 1; 0 <= t; --t) {
                var i = this.tryEntries[t];
                if (i.finallyLoc === e) return this.complete(i.completion, i.afterLoc), C(i), g;
              }
            },
            catch: function _catch(e) {
              for (var t = this.tryEntries.length - 1; 0 <= t; --t) {
                var i = this.tryEntries[t];
                if (i.tryLoc === e) {
                  var a,
                    n = i.completion;
                  return "throw" === n.type && (a = n.arg, C(i)), a;
                }
              }
              throw new Error("illegal catch attempt");
            },
            delegateYield: function delegateYield(e, i, a) {
              return this.delegate = {
                iterator: w(e),
                resultName: i,
                nextLoc: a
              }, "next" === this.method && (this.arg = t), g;
            }
          }, e;
        }("object" == _typeof2(t) ? t.exports : {});
      try {
        regeneratorRuntime = O;
      } catch (K) {
        "object" == (typeof globalThis === "undefined" ? "undefined" : _typeof2(globalThis)) && (globalThis.regeneratorRuntime = O);
      }
      var N = function () {
          function t() {
            r(this, t), this.config = {
              persistenceName: "thinkingdata",
              persistenceNameOld: "thinkingdata_tt_game"
            };
            var i = e("@tbmp/mp-cloud-sdk");
            this.cloud = new i.Cloud();
          }
          var i, a;
          return o(t, [{
            key: "initSdkConfig",
            value: function value(e) {
              this.initConfig = e, this.cloud.init({
                env: this.initConfig.cloudEnv
              });
            }
          }, {
            key: "getConfig",
            value: function value() {
              return this.config || {};
            }
          }, {
            key: "getStorage",
            value: function value(e, t, i) {
              if (!t) return t = my.getStorageSync({
                key: e
              }), c.isObject(t) && t.data ? JSON.parse(t.data) : {};
              my.getStorage({
                key: e,
                success: function success(e) {
                  e = c.isJSONString(e) ? JSON.parse(e) : {}, i(e);
                },
                fail: function fail() {
                  i({});
                }
              });
            }
          }, {
            key: "setStorage",
            value: function value(e, t) {
              try {
                my.setStorageSync({
                  key: e,
                  data: t
                });
              } catch (e) {}
            }
          }, {
            key: "removeStorage",
            value: function value(e) {
              try {
                my.removeStorage({
                  key: e
                });
              } catch (e) {}
            }
          }, {
            key: "getSystemInfo",
            value: function value(e) {
              my.getSystemInfo({
                success: function success(t) {
                  t.system = t.system + " " + t.version, t.systemLanguage = t.language, t.mp_platform = "tb", e.success(t);
                },
                complete: function complete() {
                  e.complete();
                }
              });
            }
          }, {
            key: "getNetworkType",
            value: function value(e) {
              my.getNetworkType({
                success: function success(t) {
                  e.success(t);
                },
                complete: function complete() {
                  e.complete();
                }
              });
            }
          }, {
            key: "onNetworkStatusChange",
            value: function value(e) {
              my.onNetworkStatusChange(e);
            }
          }, {
            key: "request",
            value: (a = _regeneratorRuntime2().mark(function e(t) {
              var i;
              return _regeneratorRuntime2().wrap(function (e) {
                for (;;) switch (e.prev = e.next) {
                  case 0:
                    return e.prev = 0, (i = {}).path = this.getUrlPath(t.url), i.method = t.method, i.headers = t.header, i.exts = {
                      cloudAppId: this.initConfig.cloudAppId,
                      domain: this.initConfig.serverUrl
                    }, "GET" === t.method ? i.params = {
                      appid: this.initConfig.appId
                    } : "POST" === t.method && (i.body = t.data), e.next = 9, this.cloud.application.httpRequest(i);
                  case 9:
                    (i = e.sent) ? t.success(JSON.parse(i)) : t.fail({
                      errMsg: "error"
                    }), e.next = 16;
                    break;
                  case 13:
                    e.prev = 13, e.t0 = e.catch(0), t.fail({
                      errMsg: e.t0
                    });
                  case 16:
                  case "end":
                    return e.stop();
                }
              }, e, this, [[0, 13]]);
            }), i = function i() {
              var e = this,
                t = arguments;
              return new Promise(function (i, r) {
                var s = a.apply(e, t);
                function o(e) {
                  n(s, i, r, o, c, "next", e);
                }
                function c(e) {
                  n(s, i, r, o, c, "throw", e);
                }
                o(void 0);
              });
            }, function (e) {
              return i.apply(this, arguments);
            })
          }, {
            key: "getUrlPath",
            value: function value(e) {
              return e.includes("sync_xcx") ? "/sync_xcx" : e.includes("data_debug") ? "/data_debug" : e.includes("config") ? "/config" : void 0;
            }
          }, {
            key: "initAutoTrackInstance",
            value: function value() {}
          }, {
            key: "setGlobal",
            value: function value() {}
          }, {
            key: "getAppOptions",
            value: function value() {
              return {};
            }
          }, {
            key: "showToast",
            value: function value(e) {
              my.showToast({
                content: e,
                duration: 3e3
              });
            }
          }, {
            key: "setGlobalData",
            value: function value() {}
          }], [{
            key: "createInstance",
            value: function value() {
              return new t();
            }
          }]), t;
        }(),
        x = function () {
          function e() {
            r(this, e);
          }
          return o(e, null, [{
            key: "createInstance",
            value: function value() {
              var e = Object.freeze({
                WECHAT_GAME: 104,
                QQ_PLAY: 105,
                BAIDU_GAME: 107,
                VIVO_GAME: 108,
                OPPO_GAME: 109,
                HUAWEI_GAME: 110,
                XIAOMI_GAME: 111,
                BYTEDANCE_GAME: 117,
                QTT_GAME: 116,
                LINKSURE: 119,
                ALI_GAME: 113,
                WECHAT_MINI_GAME: "WECHAT_GAME",
                BAIDU_MINI_GAME: "BAIDU_MINI_GAME",
                XIAOMI_QUICK_GAME: "XIAOMI_QUICK_GAME",
                OPPO_MINI_GAME: "OPPO_MINI_GAME",
                VIVO_MINI_GAME: "VIVO_MINI_GAME",
                HUAWEI_QUICK_GAME: "HUAWEI_QUICK_GAME",
                BYTEDANCE_MINI_GAME: "BYTEDANCE_MINI_GAME",
                QTT_MINI_GAME: "QTT_MINI_GAME",
                LINKSURE_MINI_GAME: "LINKSURE_MINI_GAME",
                ALIPAY_MINI_GAME: "ALIPAY_MINI_GAME",
                TAOBAO_MINI_GAME: "TAOBAO_MINI_GAME"
              });
              if (cc.sys.platform === e.WECHAT_GAME || cc.sys.platform === e.WECHAT_MINI_GAME) return I._createInstance("wechat_mg");
              if (cc.sys.platform === e.BAIDU_GAME || cc.sys.platform === e.BAIDU_MIN_GAME) return I._createInstance("baidu_mg");
              if (cc.sys.platform === e.VIVO_GAME || cc.sys.platform === e.VIVO_MINI_GAME) return C.createInstance();
              if (cc.sys.platform === e.QQ_PLAY) return I._createInstance("qq_mg");
              if (cc.sys.platform === e.OPPO_GAME || cc.sys.platform === e.OPPO_MINI_GAME) return w._createInstance("oppo");
              if (cc.sys.platform === e.HUAWEI_GAME || cc.sys.platform === e.HUAWEI_QUICK_GAME) return w._createInstance("huawei");
              if (cc.sys.platform === e.XIAOMI_GAME || cc.sys.platform === e.XIAOMI_QUICK_GAME) return w._createInstance("xiaomi");
              if (cc.sys.platform === e.BYTEDANCE_GAME || cc.sys.platform === e.BYTEDANCE_MINI_GAME) return I._createInstance("tt_mg");
              if (cc.sys.platform === e.ALI_GAME || cc.sys.platform === e.ALIPAY_MINI_GAME) return I._createInstance("ali_mg");
              if (cc.sys.platform === e.TAOBAO_MINI_GAME) return N.createInstance();
              var t = b.createInstance();
              return t._sysCallback = function () {
                return {
                  system: cc.sys.os.replace(" ", "") + " " + cc.sys.osVersion
                };
              }, t.getNetworkType = function (e) {
                var t = {};
                switch (cc.sys.getNetworkType()) {
                  case cc.sys.NetworkType.LAN:
                    t.networkType = "WIFI";
                    break;
                  case cc.sys.NetworkType.WWAN:
                    t.networkType = "WWAN";
                    break;
                  default:
                    t.networkType = "NONE";
                }
                e.success(t), e.complete();
              }, t.getSystemInfo = function (e) {
                var i = {
                  mp_platform: cc.sys.platform.toString(),
                  system: t._getOs(),
                  screenWidth: window.screen.width,
                  screenHeight: window.screen.height
                };
                t._sysCallback && (i = c.extend(i, t._sysCallback(e))), e.success(i), e.complete();
              }, t;
            }
          }]), e;
        }(),
        T = function () {
          function e() {
            r(this, e);
          }
          return o(e, null, [{
            key: "_getCurrentPlatform",
            value: function value() {
              return this.currentPlatform || (this.currentPlatform = x.createInstance());
            }
          }, {
            key: "getConfig",
            value: function value() {
              return this._getCurrentPlatform().getConfig();
            }
          }, {
            key: "initConfig",
            value: function value(e) {
              this._getCurrentPlatform().initSdkConfig(e);
            }
          }, {
            key: "isWxPlat",
            value: function value() {
              return "wx" === this.getConfig().plat;
            }
          }, {
            key: "getStorage",
            value: function value(e, t, i) {
              return this._getCurrentPlatform().getStorage(e, t, i);
            }
          }, {
            key: "setStorage",
            value: function value(e, t) {
              return this._getCurrentPlatform().setStorage(e, t);
            }
          }, {
            key: "removeStorage",
            value: function value(e) {
              return this._getCurrentPlatform().removeStorage(e);
            }
          }, {
            key: "getSystemInfo",
            value: function value(e) {
              return this._getCurrentPlatform().getSystemInfo(e);
            }
          }, {
            key: "getNetworkType",
            value: function value(e) {
              return this._getCurrentPlatform().getNetworkType(e);
            }
          }, {
            key: "onNetworkStatusChange",
            value: function value(e) {
              this._getCurrentPlatform().onNetworkStatusChange(e);
            }
          }, {
            key: "request",
            value: function value(e) {
              return this._getCurrentPlatform().request(e);
            }
          }, {
            key: "initAutoTrackInstance",
            value: function value(e, t) {
              return this._getCurrentPlatform().initAutoTrackInstance(e, t);
            }
          }, {
            key: "setGlobal",
            value: function value(e, t) {
              e && t && this._getCurrentPlatform().setGlobal(e, t);
            }
          }, {
            key: "getAppOptions",
            value: function value(e) {
              return this._getCurrentPlatform().getAppOptions(e);
            }
          }, {
            key: "showDebugToast",
            value: function value(e) {
              this._getCurrentPlatform().showToast(e);
            }
          }, {
            key: "setGlobalData",
            value: function value(e) {
              this._getCurrentPlatform().setGlobalData(e);
            }
          }]), e;
        }(),
        E = /^[a-zA-Z][a-zA-Z0-9_]{0,49}$/,
        j = function () {
          function e() {
            r(this, e);
          }
          return o(e, null, [{
            key: "stripProperties",
            value: function value(e) {
              return c.isObject(e) && c.each(e, function (e, t) {
                c.isString(e) || c.isNumber(e) || c.isDate(e) || c.isBoolean(e) || c.isArray(e) || c.isObject(e) || v.warn("Your data -", t, e, "- format does not meet requirements and may not be stored correctly. Attribute values only support String, Number, Date, Boolean, Array, Object");
              }), e;
            }
          }, {
            key: "_checkPropertiesKey",
            value: function value(e) {
              var t = !0;
              return c.each(e, function (e, i) {
                E.test(i) || (v.warn("Invalid KEY: " + i), t = !1);
              }), t;
            }
          }, {
            key: "event",
            value: function value(e) {
              return !(!c.isString(e) || !E.test(e)) || (v.warn("Check the parameter format. The eventName must start with an English letter and contain no more than 50 characters including letters, digits, and underscores: " + e), !1);
            }
          }, {
            key: "propertyName",
            value: function value(e) {
              return !(!c.isString(e) || !E.test(e)) || (v.warn("Check the parameter format. PropertyName must start with a letter and contain letters, digits, and underscores (_). The value is a string of no more than 50 characters: " + e), !1);
            }
          }, {
            key: "properties",
            value: function value(e) {
              return this.stripProperties(e), !(e && (c.isObject(e) ? !this._checkPropertiesKey(e) && (v.warn("Check the parameter format. The properties key must start with a letter, contain digits, letters, and underscores (_), and contain a maximum of 50 characters"), 1) : (v.warn("properties can be none, but it must be an object"), 1)));
            }
          }, {
            key: "propertiesMust",
            value: function value(e) {
              return this.stripProperties(e), void 0 === e || !c.isObject(e) || c.isEmptyObject(e) ? (v.warn("properties must be an object with a value"), !1) : !!this._checkPropertiesKey(e) || (v.warn("Check the parameter format. The properties key must start with a letter, contain digits, letters, and underscores (_), and contain a maximum of 50 characters"), !1);
            }
          }, {
            key: "userId",
            value: function value(e) {
              return !(!c.isString(e) || !/^.{1,64}$/.test(e)) || (v.warn("The user ID must be a string of less than 64 characters and cannot be null"), !1);
            }
          }, {
            key: "userAddProperties",
            value: function value(e) {
              if (!this.propertiesMust(e)) return !1;
              for (var t in e) if (!c.isNumber(e[t])) return v.warn("The attributes of userAdd need to be Number"), !1;
              return !0;
            }
          }, {
            key: "userAppendProperties",
            value: function value(e) {
              if (!this.propertiesMust(e)) return !1;
              for (var t in e) if (!c.isArray(e[t])) return v.warn("The attribute of userAppend must be Array"), !1;
              return !0;
            }
          }]), e;
        }(),
        D = function () {
          function e(t, i, a, n, s) {
            r(this, e), this.data = t, this.serverUrl = i, this.callback = s, this.tryCount = c.isNumber(a) ? a : 1, this.timeout = c.isNumber(n) ? n : 3e3, this.taClassName = "HttpTask";
          }
          return o(e, [{
            key: "run",
            value: function value() {
              var e = this,
                t = c.createExtraHeaders();
              t["content-type"] = "application/json", this.runTime = c.getCurrentTimeStamp(), T.request({
                url: this.serverUrl,
                method: "POST",
                data: this.data,
                header: t,
                success: function success(t) {
                  e.onSuccess(t);
                },
                fail: function fail(t) {
                  e.onFailed(t);
                }
              });
            }
          }, {
            key: "onSuccess",
            value: function value(e) {
              if (!this.sendTimeout()) if (c.isObject(e) && 200 === e.statusCode) {
                var t;
                switch ((c.isUndefined(e.data) || c.isUndefined(e.data.code)) && (e.data = {
                  code: 0
                }), e.data.code) {
                  case 0:
                    t = "success";
                    break;
                  case -1:
                    t = "invalid data";
                    break;
                  case -2:
                    t = "invalid APP ID";
                    break;
                  default:
                    t = "Unknown return code";
                }
                this.callback({
                  code: e.data.code,
                  msg: t
                });
              } else this.callback({
                code: -3,
                msg: c.isObject(e) ? e.statusCode : "Unknown error"
              });
            }
          }, {
            key: "onFailed",
            value: function value(e) {
              this.sendTimeout() || (0 < --this.tryCount ? this.run() : this.callback({
                code: -3,
                msg: c.isObject(e) ? e.errMsg : "Unknown error"
              }));
            }
          }, {
            key: "sendTimeout",
            value: function value() {
              return c.getCurrentTimeStamp() - this.runTime > this.timeout;
            }
          }]), e;
        }(),
        M = function () {
          function e(t, i, a, n, s, o, l) {
            r(this, e), this.data = t, this.serverDebugUrl = i, this.callback = l, this.tryCount = c.isNumber(a) ? a : 1, this.timeout = c.isNumber(n) ? n : 3e3, this.dryrun = s, this.deviceId = o, this.taClassName = "HttpTaskDebug";
          }
          return o(e, [{
            key: "run",
            value: function value() {
              var e = this,
                t = "appid=" + this.data["#app_id"] + "&source=client&dryRun=" + this.dryrun + "&deviceId=" + this.deviceId + "&data=" + encodeURIComponent(JSON.stringify(this.data.data[0])),
                i = c.createExtraHeaders();
              i["content-type"] = "application/x-www-form-urlencoded";
              var a = T.request({
                  url: this.serverDebugUrl,
                  method: "POST",
                  data: t,
                  header: i,
                  success: function success(t) {
                    e.onSuccess(t), clearTimeout(n);
                  },
                  fail: function fail(t) {
                    e.onFailed(t), clearTimeout(n);
                  }
                }),
                n = setTimeout(function () {
                  (c.isObject(a) || c.isPromise(a)) && c.isFunction(a.abort) && a.abort();
                }, this.timeout);
            }
          }, {
            key: "onSuccess",
            value: function value(e) {
              if (c.isObject(e) && 200 === e.statusCode) {
                var t;
                if ((c.isUndefined(e.data) || c.isUndefined(e.data.errorLevel)) && (e.data = {
                  errorLevel: 0
                }), 0 === e.data.errorLevel) t = "Verify data success.";else if (1 === e.data.errorLevel) {
                  for (var i = e.data.errorProperties, a = "", n = 0; n < i.length; n++) {
                    var r = i[n].errorReason;
                    a = a + " propertyName:" + i[n].propertyName + " errorReasons:" + r + "\n";
                  }
                  t = "Debug data error. errorLevel:" + e.data.errorLevel + " reason:" + a;
                } else 2 !== e.data.errorLevel && -1 !== e.data.errorLevel || (t = "Debug data error. errorLevel:" + e.data.errorLevel + " reason:" + e.data.errorReasons);
                v.info(t), this.callback({
                  code: e.data.errorLevel,
                  msg: t
                });
              } else this.callback({
                code: -3,
                msg: c.isObject(e) ? e.statusCode : "Unknown error"
              });
            }
          }, {
            key: "onFailed",
            value: function value(e) {
              0 < --this.tryCount ? this.run() : this.callback({
                code: -3,
                msg: c.isObject(e) ? e.errMsg : "Unknown error"
              });
            }
          }]), e;
        }(),
        L = new (function () {
          function e() {
            r(this, e), this.items = [], this.isRunning = !1, this.showDebug = !1;
          }
          return o(e, [{
            key: "enqueue",
            value: function value(e, t, i, a) {
              var n = this,
                r = (a = !(3 < arguments.length && void 0 !== a) || a, this);
              t = "debug" === i.debugMode ? new M(e, t, i.maxRetries, i.sendTimeout, 0, i.deviceId, function (e) {
                r.isRunning = !1, delete n.runTime, c.isFunction(i.callback) && i.callback(e), r._runNext(), !1 === r.showDebug && (0 !== e.code && 1 !== e.code && 2 !== e.code || (r.showDebug = !0, c.isFunction(T.showDebugToast) && T.showDebugToast("The current mode is Debug")));
              }) : "debugOnly" === i.debugMode ? new M(e, t, i.maxRetries, i.sendTimeout, 1, i.deviceId, function (e) {
                r.isRunning = !1, delete n.runTime, c.isFunction(i.callback) && i.callback(e), r._runNext(), !1 === r.showDebug && (0 !== e.code && 1 !== e.code && 2 !== e.code || (r.showDebug = !0, c.isFunction(T.showDebugToast) && T.showDebugToast("The current mode is debugOnly")));
              }) : new D(JSON.stringify(e), t, i.maxRetries, i.sendTimeout, function (e) {
                r.isRunning = !1, delete n.runTime, c.isFunction(i.callback) && i.callback(e), r._runNext();
              }), !0 === a ? (this.items.push(t), this._runNext()) : t.run();
            }
          }, {
            key: "_dequeue",
            value: function value() {
              return this.items.shift();
            }
          }, {
            key: "_runNext",
            value: function value() {
              if (0 < this.items.length && !this.isRunning) if (this.isRunning = !0, this.runTime = c.getCurrentDate(), "HttpTask" !== this.items[0].taClassName) this._dequeue().run();else {
                var e = this.items.splice(0, this.items.length),
                  t = e[0],
                  i = JSON.parse(t.data),
                  a = i["#app_id"],
                  n = [];
                n.push(t.callback);
                for (var r = 1; r < e.length; r++) {
                  var s = e[r],
                    o = JSON.parse(s.data);
                  o["#app_id"] === a && t.serverUrl === s.serverUrl ? (i.data = i.data.concat(o.data), n.push(s.callback)) : this.items.push(s);
                }
                var l = c.getCurrentTimeStamp();
                i["#flush_time"] = l, new D(JSON.stringify(i), t.serverUrl, t.tryCount, t.timeout, function (e) {
                  for (var t in n) Object.hasOwnProperty.call(n, t) && (0, n[t])(e);
                }).run();
              }
            }
          }, {
            key: "runTimeout",
            value: function value(e) {
              return !!(c.isDate(this.runTime) && c.getCurrentDate().getTime() - this.runTime.getTime() > e);
            }
          }, {
            key: "resetTimeout",
            value: function value() {
              this.isRunning = !1, delete this.runTime;
            }
          }]), e;
        }())(),
        F = {
          name: "thinkingdata",
          is_plugin: !1,
          maxRetries: 3,
          sendTimeout: 3e3,
          enablePersistence: !0,
          asyncPersistence: !1,
          enableLog: !0,
          strict: !1,
          debugMode: "none",
          enableCalibrationTime: !1,
          enableBatch: !1,
          disablePresetProperties: [],
          cloudEnv: "online",
          reportingToTencentSdk: 3
        },
        U = {
          properties: {},
          disableList: [],
          initDisableList: function initDisableList(e) {
            this.disableList = e, this.disableList.includes("#lib") || (this.properties["#lib"] = "MG"), this.disableList.includes("#lib_version") || (this.properties["#lib_version"] = "3.3.2");
          },
          initDeviceId: function initDeviceId(e) {
            c.isString(e) && (this.disableList.includes("#device_id") || (this.properties["#device_id"] = e));
          },
          getSystemInfo: function getSystemInfo(e) {
            var t = this;
            T.onNetworkStatusChange(function (e) {
              t.disableList.includes("#network_type") || (t.properties["#network_type"] = e.networkType);
            }), T.getNetworkType({
              success: function success(e) {
                t.disableList.includes("#network_type") || (t.properties["#network_type"] = e.networkType);
              },
              complete: function complete() {
                T.getSystemInfo({
                  success: function success(e) {
                    var i = e.system ? e.system.replace(/\s+/g, " ").split(" ") : [],
                      a = {};
                    t.disableList.includes("#manufacturer") || (a["#manufacturer"] = e.brand), t.disableList.includes("#device_model") || (a["#device_model"] = e.model), t.disableList.includes("#screen_width") || (a["#screen_width"] = Number(e.screenWidth)), t.disableList.includes("#screen_height") || (a["#screen_height"] = Number(e.screenHeight)), t.disableList.includes("#os") || (a["#os"] = i[0]), t.disableList.includes("#os_version") || (a["#os_version"] = i[1]), t.disableList.includes("#mp_platform") || (a["#mp_platform"] = e.mp_platform), t.disableList.includes("#system_language") || (a["#system_language"] = e.systemLanguage), t.disableList.includes("#app_version") || (a["#app_version"] = e.appVersion), c.extend(t.properties, a), c.setMpPlatform(e.mp_platform);
                  },
                  complete: function complete() {
                    e();
                  }
                });
              }
            });
          }
        },
        R = function () {
          function e(t, i) {
            var a = this;
            r(this, e), this.enabled = t.enablePersistence, this.enabled ? (t.isChildInstance ? (this.name = t.persistenceName + "_" + t.name, this.nameOld = t.persistenceNameOld + "_" + t.name) : (this.name = t.persistenceName, this.nameOld = t.persistenceNameOld), t.asyncPersistence ? (this._state = {}, T.getStorage(this.name, !0, function (e) {
              c.isEmptyObject(e) ? T.getStorage(a.nameOld, !0, function (e) {
                a._state = c.extend2Layers({}, e, a._state), a._init(t, i), a._save();
              }) : (a._state = c.extend2Layers({}, e, a._state), a._init(t, i), a._save());
            })) : (this._state = T.getStorage(this.name) || {}, c.isEmptyObject(this._state) && (this._state = T.getStorage(this.nameOld) || {}), this._init(t, i))) : (this._state = {}, this._init(t, i));
          }
          return o(e, [{
            key: "_init",
            value: function value(e, t) {
              this.getDistinctId() || this.setDistinctId(c.UUID()), e.isChildInstance || (this.getDeviceId() || this._setDeviceId(c.UUID()), U.initDeviceId(this.getDeviceId())), this.initComplete = !0, "function" == typeof t && t(), this._save();
            }
          }, {
            key: "_save",
            value: function value() {
              this.enabled && this.initComplete && T.setStorage(this.name, JSON.stringify(this._state));
            }
          }, {
            key: "_set",
            value: function value(e, t) {
              var i,
                n = this;
              "string" == typeof e ? (i = {})[e] = t : "object" === a(e) && (i = e), c.each(i, function (e, t) {
                n._state[t] = e;
              }), this._save();
            }
          }, {
            key: "_get",
            value: function value(e) {
              return this._state[e];
            }
          }, {
            key: "setEventTimer",
            value: function value(e, t) {
              var i = this._state.event_timers || {};
              i[e] = t, this._set("event_timers", i);
            }
          }, {
            key: "removeEventTimer",
            value: function value(e) {
              var t = (this._state.event_timers || {})[e];
              return c.isUndefined(t) || (delete this._state.event_timers[e], this._save()), t;
            }
          }, {
            key: "getDeviceId",
            value: function value() {
              return this._state.device_id;
            }
          }, {
            key: "_setDeviceId",
            value: function value(e) {
              this.getDeviceId() ? v.warn("cannot modify the device id.") : this._set("device_id", e);
            }
          }, {
            key: "getDistinctId",
            value: function value() {
              return this._state.distinct_id;
            }
          }, {
            key: "setDistinctId",
            value: function value(e) {
              this._set("distinct_id", e);
            }
          }, {
            key: "getAccountId",
            value: function value() {
              return this._state.account_id;
            }
          }, {
            key: "setAccountId",
            value: function value(e) {
              this._set("account_id", e);
            }
          }, {
            key: "getSuperProperties",
            value: function value() {
              return this._state.props || {};
            }
          }, {
            key: "setSuperProperties",
            value: function value(e, t) {
              e = t ? e : c.extend(this.getSuperProperties(), e), this._set("props", e);
            }
          }]), e;
        }(),
        H = "ta_mpsdk_",
        B = "tab_tampsdk_",
        q = function () {
          function e(t, i) {
            r(this, e), this.config = t, this.ta = i, this.timer = null, this.batchConfig = c.extend({
              size: 6,
              interval: 6e3,
              maxLimit: 500
            }, this.config.batchConfig), this.batchConfig.size < 1 && (this.batchConfig.size = 1), 30 < this.batchConfig.size && (this.batchConfig.size = 30), this.storageKey = H + this.config.appId, this.maxLimit = this.batchConfig.maxLimit, this.batchList = [], i = T.getStorage(this.storageKey), c.isArray(i) && (this.batchList = i), i = B + this.config.appId;
            var a = T.getStorage(i);
            if (c.isArray(a)) {
              for (var n = 0; n < a.length; n++) {
                var s = T.getStorage(a[n]);
                this.batchList.push(s), T.removeStorage(a[n]);
              }
              T.removeStorage(i);
            }
            this.dataHasChange = !1, this.dataSendTimeStamp = 0;
          }
          return o(e, [{
            key: "batchInterval",
            value: function value() {
              this.loopWrite(), this.loopSend();
            }
          }, {
            key: "loopWrite",
            value: function value() {
              var e = this;
              setTimeout(function () {
                e.batchWrite(), e.loopWrite();
              }, 500);
            }
          }, {
            key: "batchWrite",
            value: function value() {
              this.dataHasChange && (this.dataHasChange = !1, T.setStorage(this.storageKey, JSON.stringify(this.batchList)));
            }
          }, {
            key: "loopSend",
            value: function value() {
              var e = this;
              e.timer = setTimeout(function () {
                e.batchSend(), clearTimeout(e.timer), e.loopSend();
              }, this.batchConfig.interval);
            }
          }, {
            key: "add",
            value: function value(e) {
              this.batchList.length > this.maxLimit && this.batchList.shift(), this.batchList.push(e), this.dataHasChange = !0, this.batchList.length > this.batchConfig.size && this.batchSend();
            }
          }, {
            key: "flush",
            value: function value() {
              clearTimeout(this.timer), this.batchSend(), this.loopSend();
            }
          }, {
            key: "batchSend",
            value: function value() {
              var e,
                t,
                i,
                a = c.getCurrentTimeStamp();
              0 !== this.dataSendTimeStamp && a - this.dataSendTimeStamp < this.config.sendTimeout + 500 || (this.dataSendTimeStamp = c.getCurrentTimeStamp(), 0 < (e = (a = 30 < this.batchList.length ? this.batchList.slice(0, 30) : this.batchList).length) && ((t = {}).data = a, t["#app_id"] = this.config.appId, t["#flush_time"] = c.getCurrentTimeStamp(), i = this, L.enqueue(t, this.ta.serverUrl, {
                maxRetries: 1,
                sendTimeout: this.config.sendTimeout,
                callback: function callback(a) {
                  0 === a.code && (v.info("Flush success: " + JSON.stringify(t, null, 4)), i.batchRemove(e));
                },
                debugMode: this.config.debugMode,
                deviceId: this.ta.getDeviceId()
              }, !1)));
            }
          }, {
            key: "batchRemove",
            value: function value(e) {
              this.dataSendTimeStamp = 0, this.batchList.splice(0, e), this.dataHasChange = !0, this.batchWrite();
            }
          }]), e;
        }(),
        J = function () {
          function e(t) {
            if (r(this, e), t) {
              if (!T.isWxPlat() || 1 !== t.reportingToTencentSdk && 2 !== t.reportingToTencentSdk || (i = t.tgaInitParams.tgaSDK, t.tgaInitParams && i && ("debug" !== t.debugMode && "debugOnly" !== t.debugMode || i.setDebug(!0), this.wxSdk = new i({
                user_action_set_id: t.tgaInitParams.user_action_set_id,
                secret_key: t.tgaInitParams.secret_key,
                appid: t.tgaInitParams.appid
              }), t.tgaInitParams.openId ? this.wxSdk.setOpenId(t.tgaInitParams.openId) : t.tgaInitParams.unionId && this.wxSdk.setUnionId(t.tgaInitParams.unionId))), this.isTADisable = 1 === t.reportingToTencentSdk, t.appId = t.appId ? c.checkAppId(t.appId) : c.checkAppId(t.appid), t.serverUrl = t.serverUrl ? c.checkUrl(t.serverUrl) : c.checkUrl(t.server_url), !t.appId || !t.serverUrl) throw new Error("appId or serverUrl can not be empty");
              var i = c.extend({}, F, T.getConfig());
              c.isObject(t) ? this.config = c.extend(i, t) : this.config = i, this._init(this.config);
            }
          }
          return o(e, [{
            key: "_init",
            value: function value(e) {
              var t = this;
              this.name = e.name, this.appId = e.appId || e.appid;
              var i = e.serverUrl || e.server_url;
              this.serverUrl = i + "/sync_xcx", this.serverDebugUrl = i + "/data_debug", this.configUrl = i + "/config", this.autoTrackProperties = {}, T.initConfig(e), this._queue = [], this.observers = [], this.updateConfig(this.configUrl, this.appId), e.isChildInstance ? this._state = {} : (v.enabled = e.enableLog, this.instances = [], this._state = {
                getSystemInfo: !1,
                initComplete: !1
              }, T.setGlobal(this, this.name)), U.initDisableList(this.config.disablePresetProperties), this.store = new R(e, function () {
                t.config.asyncPersistence && c.isFunction(t.config.persistenceComplete) && t.config.persistenceComplete(t), t._updateState();
              }), this.enabled = !c.isBoolean(this.store._get("ta_enabled")) || this.store._get("ta_enabled"), this.isOptOut = !!c.isBoolean(this.store._get("ta_isOptOut")) && this.store._get("ta_isOptOut"), !e.isChildInstance && e.autoTrack && (this.autoTrack = T.initAutoTrackInstance(this, e)), void 0 !== this.config.enableBatch && !1 !== this.config.enableBatch && (this.batchConsumer = new q(this.config, this), this.batchConsumer.batchInterval());
            }
          }, {
            key: "initSystemInfo",
            value: function value() {
              var e = this;
              this.config.isChildInstance || U.getSystemInfo(function () {
                e._updateState({
                  getSystemInfo: !0
                });
              });
            }
          }, {
            key: "updateConfig",
            value: function value(e, t) {
              var i = this,
                a = c.createExtraHeaders();
              a["content-type"] = "application/json";
              var n = T.request({
                url: e + "?appid=" + t,
                method: "GET",
                header: a,
                success: function success(e) {
                  c.isUndefined(e) || c.isUndefined(e.data) || (v.info("Get remote config success(" + t + ") :" + JSON.stringify(e.data)), c.isUndefined(e.data.data) || (i.config.syncBatchSize = e.data.data.sync_batch_size, i.config.syncInterval = e.data.data.sync_interval, i.config.disableEventList = e.data.data.disable_event_list, c.isUndefined(e.data.data.secret_key) || (e = e.data.data.secret_key, i.config.secretKey = {
                    publicKey: e.key,
                    version: e.version
                  })));
                },
                fail: function fail(e) {
                  v.info("Get remote config fail(" + t + ") :" + e.errMsg);
                }
              });
              setTimeout(function () {
                (c.isObject(n) || c.isPromise(n)) && c.isFunction(n.abort) && n.abort();
              }, 3e3);
            }
          }, {
            key: "initInstance",
            value: function value(t, i) {
              if (!T.isWxPlat() || !this.isTADisable) if (this.config.isChildInstance) v.warn("initInstance() cannot be called on child instance");else {
                if (c.isString(t) && t !== this.name && c.isUndefined(this[t])) return i = new e(c.extend({}, this.config, {
                  enablePersistence: !1,
                  isChildInstance: !0,
                  name: t
                }, i)), this[t] = i, this.instances.push(t), this[t]._state = this._state, i;
                v.warn("initInstance() failed due to the name is invalid: " + t);
              }
            }
          }, {
            key: "lightInstance",
            value: function value(e) {
              if (!T.isWxPlat() || !this.isTADisable) return this[e];
            }
          }, {
            key: "_setAutoTrackProperties",
            value: function value(e) {
              c.extend(this.autoTrackProperties, e);
            }
          }, {
            key: "init",
            value: function value() {
              if (!T.isWxPlat() || !this.isTADisable) {
                if (this.initSystemInfo(), this._state.initComplete) return !1;
                this._updateState({
                  initComplete: !0
                }), v.info("TDAnalytics SDK initialize success, AppId = " + this.config.appId + ", ServerUrl = " + this.config.serverUrl + ", Mode = " + this.config.model + ", DeviceId = " + this.getDeviceId() + ", Lib = MG, LibVersion = 3.3.2");
              }
            }
          }, {
            key: "_isReady",
            value: function value() {
              return this._state.getSystemInfo && this._state.initComplete && this.store.initComplete;
            }
          }, {
            key: "_updateState",
            value: function value(e) {
              var t = this;
              c.isObject(e) && c.extend(this._state, e), this._onStateChange(), c.each(this.instances, function (e) {
                t[e]._onStateChange();
              });
            }
          }, {
            key: "_onStateChange",
            value: function value() {
              var e = this;
              this._isReady() && this._queue && 0 < this._queue.length && (c.each(this._queue, function (t) {
                e[t[0]].apply(e, h.call(t[1]));
              }), this._queue = []);
            }
          }, {
            key: "_hasDisabled",
            value: function value() {
              var e = !this.enabled || this.isOptOut;
              return e && v.info("SDK is Pause or Stop!"), e;
            }
          }, {
            key: "_sendRequest",
            value: function value(e, t, i) {
              if (!this._hasDisabled()) if (c.isUndefined(this.config.disableEventList) || !this.config.disableEventList.includes(e.eventName)) {
                t = c.isDate(t) ? t : c.getCurrentDate();
                var a = {
                  data: [{
                    "#type": e.type,
                    "#time": c.formatDate(c.formatTimeZone(t, this.config.zoneOffset)),
                    "#distinct_id": this.store.getDistinctId()
                  }]
                };
                if (this.store.getAccountId() && (a.data[0]["#account_id"] = this.store.getAccountId()), "track" === e.type || "track_update" === e.type || "track_overwrite" === e.type ? (a.data[0]["#event_name"] = e.eventName, "track_update" === e.type || "track_overwrite" === e.type ? a.data[0]["#event_id"] = e.extraId : e.firstCheckId && (a.data[0]["#first_check_id"] = e.firstCheckId), a.data[0].properties = c.extend({
                  "#zone_offset": c.getTimeZone(t, this.config.zoneOffset)
                }, U.properties, this.autoTrackProperties, this.store.getSuperProperties(), this.dynamicProperties ? this.dynamicProperties() : {}), t = this.store.removeEventTimer(e.eventName), c.isUndefined(t) || (n = c.getCurrentTimeStamp() - t, 86400 < (n = parseFloat((n / 1e3).toFixed(3))) ? n = 86400 : n < 0 && (n = 0), a.data[0].properties["#duration"] = n)) : a.data[0].properties = {}, c.isObject(e.properties) && !c.isEmptyObject(e.properties) && c.extend(a.data[0].properties, e.properties), c.searchObjDate(a.data[0], this.config.zoneOffset), 1 < this.config.maxRetries && (a.data[0]["#uuid"] = c.UUIDv4()), a["#app_id"] = this.appId, this.notifyAllObserver("onDataEnqueue", {
                  appId: this.appId,
                  event: a.data[0]
                }), v.info("Enqueue data, " + JSON.stringify(a, null, 4)), "debug" === e.debugMode || "debugOnly" === e.debugMode) return L.runTimeout(this.config.sendTimeout) && L.resetTimeout(), void L.enqueue(a, this.serverDebugUrl, {
                  maxRetries: this.config.maxRetries,
                  sendTimeout: this.config.sendTimeout,
                  callback: e.onComplete,
                  debugMode: e.debugMode,
                  deviceId: this.getDeviceId()
                });
                var n = "debug" === this.config.debugMode || "debugOnly" === this.config.debugMode ? this.serverDebugUrl : this.serverUrl;
                if (c.isBoolean(this.config.enableEncrypt) && !0 === this.config.enableEncrypt && (a.data[0] = c.generateEncryptyData(a.data[0], this.config.secretKey)), this.batchConsumer && "none" === this.config.debugMode && !i) return this.batchConsumer.add(a.data[0]), void (c.isFunction(e.onComplete) && e.onComplete({
                  code: 0,
                  msg: "success"
                }));
                i ? (i = new FormData(), "debug" === this.config.debugMode || "debugOnly" === this.config.debugMode ? (i.append("source", "client"), i.append("appid", this.appId), i.append("dryRun", "debugOnly" === this.config.debugMode ? 1 : 0), i.append("deviceId", this.getDeviceId()), i.append("data", JSON.stringify(a.data[0])), navigator.sendBeacon(n, i)) : (i = c.getCurrentTimeStamp(), a["#flush_time"] = i, navigator.sendBeacon(n, JSON.stringify(a))), c.isFunction(e.onComplete) && e.onComplete({
                  statusCode: 200
                })) : (L.runTimeout(this.config.sendTimeout) && L.resetTimeout(), L.enqueue(a, n, {
                  maxRetries: this.config.maxRetries,
                  sendTimeout: this.config.sendTimeout,
                  callback: e.onComplete,
                  debugMode: this.config.debugMode,
                  deviceId: this.getDeviceId()
                }));
              } else v.info("Disabled Event : " + e.eventName);
            }
          }, {
            key: "_isObjectParams",
            value: function value(e) {
              return c.isObject(e) && c.isFunction(e.onComplete);
            }
          }, {
            key: "track",
            value: function value(e, t, i, a) {
              var n;
              T.isWxPlat() && (this.wxSdk && (t = t || {}, this.wxSdk.track(e, t)), this.isTADisable) || this._hasDisabled() || (this._isObjectParams(e) && (e = (n = e).eventName, t = n.properties, i = n.time, a = n.onComplete), j.event(e) && j.properties(t) || !this.config.strict ? this._internalTrack(e, t, i, a, !1, !0) : c.isFunction(a) && a({
                code: -1,
                msg: "invalid parameters"
              }));
            }
          }, {
            key: "trackInternal",
            value: function value(e) {
              this._hasDisabled() || this._internalTrack(e.eventName, e.properties, e.time, e.onComplete, !1, !0, e.debugMode);
            }
          }, {
            key: "trackUpdate",
            value: function value(e) {
              var t, i;
              T.isWxPlat() && this.isTADisable || this._hasDisabled() || (e && e.eventId && (j.event(e.eventName) && j.properties(e.properties) || !this.config.strict) ? this._isReady() ? (t = c.checkCalibration(e.properties, e.time, this.config.enableCalibrationTime), i = c.isDate(e.time) ? e.time : c.getCurrentDate(), this._sendRequest({
                type: "track_update",
                eventName: e.eventName,
                properties: t,
                onComplete: e.onComplete,
                extraId: e.eventId
              }, i)) : this._queue.push(["trackUpdate", [e]]) : (v.warn("Invalide parameter for trackUpdate: you should pass an object contains eventId to trackUpdate()"), c.isFunction(e.onComplete) && e.onComplete({
                code: -1,
                msg: "invalid parameters"
              })));
            }
          }, {
            key: "trackOverwrite",
            value: function value(e) {
              var t, i;
              T.isWxPlat() && this.isTADisable || this._hasDisabled() || (e && e.eventId && (j.event(e.eventName) && j.properties(e.properties) || !this.config.strict) ? this._isReady() ? (t = c.checkCalibration(e.properties, e.time, this.config.enableCalibrationTime), i = c.isDate(e.time) ? e.time : c.getCurrentDate(), this._sendRequest({
                type: "track_overwrite",
                eventName: e.eventName,
                properties: t,
                onComplete: e.onComplete,
                extraId: e.eventId
              }, i)) : this._queue.push(["trackOverwrite", [e]]) : (v.warn("Invalide parameter for trackOverwrite: you should pass an object contains eventId to trackOverwrite()"), c.isFunction(e.onComplete) && e.onComplete({
                code: -1,
                msg: "invalid parameters"
              })));
            }
          }, {
            key: "trackFirstEvent",
            value: function value(e) {
              var t, i;
              T.isWxPlat() && this.isTADisable || this._hasDisabled() || (e && e.eventName && (j.event(e.eventName) && j.properties(e.properties) || !this.config.strict) ? this._isReady() ? (t = c.checkCalibration(e.properties, e.time, this.config.enableCalibrationTime), i = c.isDate(e.time) ? e.time : c.getCurrentDate(), this._sendRequest({
                type: "track",
                eventName: e.eventName,
                properties: t,
                onComplete: e.onComplete,
                firstCheckId: e.firstCheckId || this.getDeviceId()
              }, i)) : this._queue.push(["trackFirstEvent", [e]]) : (v.warn("Invalide parameter for trackFirstEvent: you should pass an object contains eventName to trackFirstEvent()"), c.isFunction(e.onComplete) && e.onComplete({
                code: -1,
                msg: "invalid parameters"
              })));
            }
          }, {
            key: "_internalTrack",
            value: function value(e, t, i, a, n, r, s) {
              !r && (this.wxSdk && ((t = t || {}).trackBy = "ThinkingData", this.wxSdk.track(e, t)), this.isTADisable) || this._hasDisabled() || (r = c.checkCalibration(t, i, this.config.enableCalibrationTime), i = c.isDate(i) ? i : c.getCurrentDate(), this._isReady() ? this._sendRequest({
                type: "track",
                eventName: e,
                debugMode: s,
                properties: r,
                onComplete: a
              }, i, n) : this._queue.push(["_internalTrack", [e, t, i, a, n, !0]]));
            }
          }, {
            key: "userSet",
            value: function value(e, t, i) {
              var a;
              T.isWxPlat() && this.isTADisable || this._hasDisabled() || (this._isObjectParams(e) && (e = (a = e).properties, t = a.time, i = a.onComplete), j.propertiesMust(e) || !this.config.strict ? (t = c.isDate(t) ? t : c.getCurrentDate(), this._isReady() ? this._sendRequest({
                type: "user_set",
                properties: e,
                onComplete: i
              }, t) : this._queue.push(["userSet", [e, t, i]])) : (v.warn("calling userSet failed due to invalid arguments"), c.isFunction(i) && i({
                code: -1,
                msg: "invalid parameters"
              })));
            }
          }, {
            key: "userSetOnce",
            value: function value(e, t, i) {
              var a;
              T.isWxPlat() && this.isTADisable || this._hasDisabled() || (this._isObjectParams(e) && (e = (a = e).properties, t = a.time, i = a.onComplete), j.propertiesMust(e) || !this.config.strict ? (t = c.isDate(t) ? t : c.getCurrentDate(), this._isReady() ? this._sendRequest({
                type: "user_setOnce",
                properties: e,
                onComplete: i
              }, t) : this._queue.push(["userSetOnce", [e, t, i]])) : (v.warn("calling userSetOnce failed due to invalid arguments"), c.isFunction(i) && i({
                code: -1,
                msg: "invalid parameters"
              })));
            }
          }, {
            key: "userUnset",
            value: function value(e, t, i) {
              var a;
              T.isWxPlat() && this.isTADisable || this._hasDisabled() || (this._isObjectParams(a) && (e = a.property, t = a.time, i = a.onComplete), j.propertyName(e) || !this.config.strict ? (t = c.isDate(t) ? t : c.getCurrentDate(), this._isReady() ? ((a = {})[e] = 0, this._sendRequest({
                type: "user_unset",
                properties: a,
                onComplete: i
              }, t)) : this._queue.push(["userUnset", [e, i, t]])) : (v.warn("calling userUnset failed due to invalid arguments"), c.isFunction(i) && i({
                code: -1,
                msg: "invalid parameters"
              })));
            }
          }, {
            key: "userDel",
            value: function value(e, t) {
              var i;
              T.isWxPlat() && this.isTADisable || this._hasDisabled() || (this._isObjectParams(e) && (e = (i = e).time, t = i.onComplete), e = c.isDate(e) ? e : c.getCurrentDate(), this._isReady() ? this._sendRequest({
                type: "user_del",
                onComplete: t
              }, e) : this._queue.push(["userDel", [e, t]]));
            }
          }, {
            key: "userAdd",
            value: function value(e, t, i) {
              var a;
              T.isWxPlat() && this.isTADisable || this._hasDisabled() || (this._isObjectParams(e) && (e = (a = e).properties, t = a.time, i = a.onComplete), j.userAddProperties(e) || !this.config.strict ? (t = c.isDate(t) ? t : c.getCurrentDate(), this._isReady() ? this._sendRequest({
                type: "user_add",
                properties: e,
                onComplete: i
              }, t) : this._queue.push(["userAdd", [e, t, i]])) : (v.warn("calling userAdd failed due to invalid arguments"), c.isFunction(i) && i({
                code: -1,
                msg: "invalid parameters"
              })));
            }
          }, {
            key: "userAppend",
            value: function value(e, t, i) {
              var a;
              T.isWxPlat() && this.isTADisable || this._hasDisabled() || (this._isObjectParams(e) && (e = (a = e).properties, t = a.time, i = a.onComplete), j.userAppendProperties(e) || !this.config.strict ? (t = c.isDate(t) ? t : c.getCurrentDate(), this._isReady() ? this._sendRequest({
                type: "user_append",
                properties: e,
                onComplete: i
              }, t) : this._queue.push(["userAppend", [e, t, i]])) : (v.warn("calling userAppend failed due to invalid arguments"), c.isFunction(i) && i({
                code: -1,
                msg: "invalid parameters"
              })));
            }
          }, {
            key: "userUniqAppend",
            value: function value(e, t, i) {
              var a;
              T.isWxPlat() && this.isTADisable || this._hasDisabled() || (this._isObjectParams(e) && (e = (a = e).properties, t = a.time, i = a.onComplete), j.userAppendProperties(e) || !this.config.strict ? (t = c.isDate(t) ? t : c.getCurrentDate(), this._isReady() ? this._sendRequest({
                type: "user_uniq_append",
                properties: e,
                onComplete: i
              }, t) : this._queue.push(["userUniqAppend", [e, t, i]])) : (v.warn("calling userAppend failed due to invalid arguments"), c.isFunction(i) && i({
                code: -1,
                msg: "invalid parameters"
              })));
            }
          }, {
            key: "flush",
            value: function value() {
              T.isWxPlat() && this.isTADisable || this.batchConsumer && "none" === this.config.debugMode && this.batchConsumer.flush();
            }
          }, {
            key: "authorizeOpenID",
            value: function value(e) {
              this.identify(e);
            }
          }, {
            key: "identify",
            value: function value(e) {
              if (!(T.isWxPlat() && this.isTADisable || this._hasDisabled() || void 0 === e || "" === e.trim())) {
                if ("number" == typeof e) e = String(e);else if ("string" != typeof e) return !1;
                this.store.setDistinctId(e), v.info("Setting distinct ID, DistinctId = " + e), this.notifyAllObserver("onAccountChanged", {
                  accountId: this.getAccountId(),
                  distinctId: e
                });
              }
            }
          }, {
            key: "getDistinctId",
            value: function value() {
              return T.isWxPlat() && this.isTADisable ? "" : this.store.getDistinctId();
            }
          }, {
            key: "login",
            value: function value(e) {
              if (!(T.isWxPlat() && this.isTADisable || this._hasDisabled() || void 0 === e || "" === e.trim())) {
                if ("number" == typeof e) e = String(e);else if ("string" != typeof e) return !1;
                this.store.setAccountId(e), v.info("Login SDK, AccountId = " + e), this.notifyAllObserver("onAccountChanged", {
                  accountId: e,
                  distinctId: this.getDistinctId()
                });
              }
            }
          }, {
            key: "getAccountId",
            value: function value() {
              return T.isWxPlat() && this.isTADisable ? "" : this.store.getAccountId();
            }
          }, {
            key: "logout",
            value: function value() {
              T.isWxPlat() && this.isTADisable || this._hasDisabled() || (this.store.setAccountId(null), v.info("Logout SDK"), this.notifyAllObserver("onAccountChanged", {
                accountId: "",
                distinctId: this.getDistinctId()
              }));
            }
          }, {
            key: "notifyAllObserver",
            value: function value(e, t) {
              for (var i = 0; i < this.observers.length; i++) this.observers[i](e, t);
            }
          }, {
            key: "setSuperProperties",
            value: function value(e) {
              T.isWxPlat() && this.isTADisable || this._hasDisabled() || (j.propertiesMust(e) || !this.config.strict ? this.store.setSuperProperties(e) : v.warn("setSuperProperties parameter must be a valid property value"));
            }
          }, {
            key: "clearSuperProperties",
            value: function value() {
              T.isWxPlat() && this.isTADisable || this._hasDisabled() || this.store.setSuperProperties({}, !0);
            }
          }, {
            key: "unsetSuperProperty",
            value: function value(e) {
              var t;
              T.isWxPlat() && this.isTADisable || this._hasDisabled() || c.isString(e) && (delete (t = this.getSuperProperties())[e], this.store.setSuperProperties(t, !0));
            }
          }, {
            key: "getSuperProperties",
            value: function value() {
              return T.isWxPlat() && this.isTADisable ? {} : this.store.getSuperProperties();
            }
          }, {
            key: "getPresetProperties",
            value: function value() {
              if (T.isWxPlat() && this.isTADisable) return {};
              var e,
                t,
                i,
                a = U.properties,
                n = {};
              this.config.disablePresetProperties.includes("#os") || (e = a["#os"], n.os = c.isUndefined(e) ? "" : e), this.config.disablePresetProperties.includes("#screen_width") || (e = a["#screen_width"], n.screenWidth = c.isUndefined(e) ? 0 : e), this.config.disablePresetProperties.includes("#screen_height") || (t = a["#screen_height"], n.screenHeight = c.isUndefined(t) ? 0 : t), this.config.disablePresetProperties.includes("#network_type") || (t = a["#network_type"], n.networkType = c.isUndefined(t) ? "" : t), this.config.disablePresetProperties.includes("#device_model") || (i = a["#device_model"], n.deviceModel = c.isUndefined(i) ? "" : i), this.config.disablePresetProperties.includes("#os_version") || (i = a["#os_version"], n.osVersion = c.isUndefined(i) ? "" : i), this.config.disablePresetProperties.includes("#device_id") || (n.deviceId = this.getDeviceId());
              var r = c.getTimeZone(c.getCurrentDate(), this.config.zoneOffset);
              return n.zoneOffset = r, this.config.disablePresetProperties.includes("#manufacturer") || (a = a["#manufacturer"], n.manufacturer = c.isUndefined(a) ? "" : a), n.toEventPresetProperties = function () {
                var e = {};
                return n.deviceModel && (e["#device_model"] = n.deviceModel), n.deviceId && (e["#device_id"] = n.deviceId), n.screenWidth && (e["#screen_width"] = n.screenWidth), n.screenHeight && (e["#screen_height"] = n.screenHeight), n.os && (e["#os"] = n.os), n.osVersion && (e["#os_version"] = n.osVersion), n.networkType && (e["#network_type"] = n.networkType), e["#zone_offset"] = r, n.manufacturer && (e["#manufacturer"] = n.manufacturer), e;
              }, n;
            }
          }, {
            key: "setDynamicSuperProperties",
            value: function value(e) {
              if (T.isWxPlat() && this.isTADisable) return {};
              this._hasDisabled() || ("function" == typeof e ? j.properties(e()) || !this.config.strict ? this.dynamicProperties = e : v.warn("A dynamic public property must return a valid property value") : v.warn("setDynamicSuperProperties parameter must be a function type"));
            }
          }, {
            key: "registerAnalyticsObserver",
            value: function value(e) {
              this._hasDisabled() || ("function" == typeof e ? this.observers.push(e) : v.warn("registerAnalyticsObserver parameter must be a function type"));
            }
          }, {
            key: "timeEvent",
            value: function value(e, t) {
              if (T.isWxPlat() && this.isTADisable) return {};
              this._hasDisabled() || (t = c.isDate(t) ? t : c.getCurrentDate(), this._isReady() ? j.event(e) || !this.config.strict ? this.store.setEventTimer(e, t.getTime()) : v.warn("calling timeEvent failed due to invalid eventName: " + e) : this._queue.push(["timeEvent", [e, t]]));
            }
          }, {
            key: "getDeviceId",
            value: function value() {
              return T.isWxPlat() && this.isTADisable ? "" : U.properties["#device_id"];
            }
          }, {
            key: "enableTracking",
            value: function value(e) {
              T.isWxPlat() && this.isTADisable || (this.enabled = e, this.store._set("ta_enabled", e));
            }
          }, {
            key: "optOutTracking",
            value: function value() {
              T.isWxPlat() && this.isTADisable || (this.store.setSuperProperties({}, !0), this.store.setDistinctId(c.UUID()), this.store.setAccountId(null), this._queue.splice(0, this._queue.length), this.isOptOut = !0, this.store._set("ta_isOptOut", !0));
            }
          }, {
            key: "optOutTrackingAndDeleteUser",
            value: function value() {
              var e;
              T.isWxPlat() && this.isTADisable || (e = c.getCurrentDate(), this._sendRequest({
                type: "user_del"
              }, e), this.optOutTracking());
            }
          }, {
            key: "optInTracking",
            value: function value() {
              T.isWxPlat() && this.isTADisable || (this.isOptOut = !1, this.store._set("ta_isOptOut", !1));
            }
          }, {
            key: "setTrackStatus",
            value: function value(e) {
              if (!T.isWxPlat() || !this.isTADisable) {
                switch (e) {
                  case "PAUSE":
                    this.eventSaveOnly = !1, this.optInTracking(), this.enableTracking(!1);
                    break;
                  case "STOP":
                    this.eventSaveOnly = !1, this.optOutTracking(!0);
                    break;
                  case "SAVE_ONLY":
                    break;
                  case "NORMAL":
                  default:
                    this.eventSaveOnly = !1, this.optInTracking(), this.enableTracking(!0);
                }
                v.info("Change Status to " + e);
              }
            }
          }]), e;
        }(),
        G = {
          name: "thinkingdata",
          enableLog: !0,
          enableNative: !1
        },
        V = function () {
          function e(t) {
            r(this, e), t.appId = t.appId ? c.checkAppId(t.appId) : c.checkAppId(t.appid), t.serverUrl = t.serverUrl ? c.checkUrl(t.serverUrl) : c.checkUrl(t.server_url);
            var i = c.extend({}, G, T.getConfig());
            c.isObject(t) ? this.config = c.extend(i, t) : this.config = i, this._init(this.config);
          }
          return o(e, [{
            key: "_isNativePlatform",
            value: function value() {
              return !(!(this._isIOS() || this._isAndroid() || this._isOpenHarmony()) || !this.config.enableNative);
            }
          }, {
            key: "_isIOS",
            value: function value() {
              return !(!cc.sys.isNative || "iOS" !== cc.sys.os);
            }
          }, {
            key: "_isAndroid",
            value: function value() {
              return !(!cc.sys.isNative || "Android" !== cc.sys.os);
            }
          }, {
            key: "_isOpenHarmony",
            value: function value() {
              return !(!cc.sys.isNative || "OpenHarmony" !== cc.sys.os);
            }
          }, {
            key: "_init",
            value: function value(e) {
              this.name = e.name, this.appId = e.appId || e.appid, this._isNativePlatform() ? (this.initInstanceForNative(e), this._readStorage(e)) : this.taJs = new J(e);
            }
          }, {
            key: "_readStorage",
            value: function value(e) {
              var t = this,
                i = e.persistenceName,
                a = e.persistenceNameOld;
              e.isChildInstance && (i = e.persistenceName + "_" + e.name, a = e.persistenceNameOld + "_" + e.name), this._state = T.getStorage(i) || {}, c.isEmptyObject(this._state) && (this._state = T.getStorage(a) || {}), c.isEmptyObject(this._state) ? T.getStorage(i, !0, function (e) {
                c.isEmptyObject(e) ? T.getStorage(a, !0, function (e) {
                  t._state = c.extend2Layers({}, e, t._state);
                }) : t._state = c.extend2Layers({}, e, t._state), t._state.distinct_id && t.identifyForNative(t._state.distinct_id), t._state.account_id && t.loginForNative(t._state.account_id);
              }) : (this._state.distinct_id && this.identifyForNative(this._state.distinct_id), this._state.account_id && this.loginForNative(this._state.account_id));
            }
          }, {
            key: "initInstance",
            value: function value(e, t) {
              return this._isNativePlatform() ? c.isUndefined(t) ? this[e] = new ThinkingAnalyticsAPI(this.config) : this[e] = new ThinkingAnalyticsAPI(t) : this[e] = this.taJs.initInstance(e, t), this[e];
            }
          }, {
            key: "lightInstance",
            value: function value() {
              return this._isNativePlatform() ? this.lightInstanceForNative(this.appId) : this;
            }
          }, {
            key: "init",
            value: function value() {
              if (this._isNativePlatform()) {
                var e = window,
                  t = this;
                return e.__autoTrackCallback = function (e) {
                  return c.isFunction(t.config.autoTrack.callback) ? (e = t.config.autoTrack.callback(e), JSON.stringify(e)) : "{}";
                }, void this.startThinkingAnalyticsForNative(this.appId);
              }
              this.taJs.init();
            }
          }, {
            key: "track",
            value: function value(e, t, i, a) {
              this._isNativePlatform() ? this.trackForNative(e, t, i, this.appId) : this.taJs.track(e, t, i, a);
            }
          }, {
            key: "trackUpdate",
            value: function value(e) {
              this._isNativePlatform() ? this.trackUpdateForNative(e, this.appId) : this.taJs.trackUpdate(e);
            }
          }, {
            key: "trackOverwrite",
            value: function value(e) {
              this._isNativePlatform() ? this.trackOverwriteForNative(e, this.appId) : this.taJs.trackOverwrite(e);
            }
          }, {
            key: "trackFirstEvent",
            value: function value(e) {
              this._isNativePlatform() ? this.trackFirstEventForNative(e, this.appId) : this.taJs.trackFirstEvent(e);
            }
          }, {
            key: "userSet",
            value: function value(e, t, i) {
              this._isNativePlatform() ? this.userSetForNative(e, this.appId) : this.taJs.userSet(e, t, i);
            }
          }, {
            key: "userSetOnce",
            value: function value(e, t, i) {
              this._isNativePlatform() ? this.userSetOnceForNative(e, this.appId) : this.taJs.userSetOnce(e, t, i);
            }
          }, {
            key: "userUnset",
            value: function value(e, t, i) {
              this._isNativePlatform() ? this.userUnsetForNative(e, this.appId) : this.taJs.userUnset(e, t, i);
            }
          }, {
            key: "userDel",
            value: function value(e, t) {
              this._isNativePlatform() ? this.userDelForNative(this.appId) : this.taJs.userDel(e, t);
            }
          }, {
            key: "userAdd",
            value: function value(e, t, i) {
              this._isNativePlatform() ? this.userAddForNative(e, this.appId) : this.taJs.userAdd(e, t, i);
            }
          }, {
            key: "userAppend",
            value: function value(e, t, i) {
              this._isNativePlatform() ? this.userAppendForNative(e, this.appId) : this.taJs.userAppend(e, t, i);
            }
          }, {
            key: "userUniqAppend",
            value: function value(e, t, i) {
              this._isNativePlatform() ? this.userUniqAppendForNative(e, this.appId) : this.taJs.userUniqAppend(e, t, i);
            }
          }, {
            key: "flush",
            value: function value() {
              this._isNativePlatform() ? this.flushForNative(this.appId) : this.taJs.flush();
            }
          }, {
            key: "authorizeOpenID",
            value: function value(e) {
              this.identify(e);
            }
          }, {
            key: "identify",
            value: function value(e) {
              this._isNativePlatform() ? this.identifyForNative(e, this.appId) : this.taJs.identify(e);
            }
          }, {
            key: "getDistinctId",
            value: function value() {
              return this._isNativePlatform() ? this.getDistinctIdForNative(this.appId) : this.taJs.getDistinctId();
            }
          }, {
            key: "login",
            value: function value(e) {
              this._isNativePlatform() ? this.loginForNative(e, this.appId) : this.taJs.login(e);
            }
          }, {
            key: "getAccountId",
            value: function value() {
              return this._isNativePlatform() ? this.getAccountIdForNative(this.appId) : this.taJs.getAccountId();
            }
          }, {
            key: "logout",
            value: function value() {
              this._isNativePlatform() ? this.logoutForNative(this.appId) : this.taJs.logout();
            }
          }, {
            key: "setSuperProperties",
            value: function value(e) {
              this._isNativePlatform() ? this.setSuperPropertiesForNative(e, this.appId) : this.taJs.setSuperProperties(e);
            }
          }, {
            key: "clearSuperProperties",
            value: function value() {
              this._isNativePlatform() ? this.clearSuperPropertiesForNative(this.appId) : this.taJs.clearSuperProperties();
            }
          }, {
            key: "unsetSuperProperty",
            value: function value(e) {
              this._isNativePlatform() ? this.unsetSuperPropertyForNative(e, this.appId) : this.taJs.unsetSuperProperty(e);
            }
          }, {
            key: "getSuperProperties",
            value: function value() {
              return this._isNativePlatform() ? this.getSuperPropertiesForNative(this.appId) : this.taJs.getSuperProperties();
            }
          }, {
            key: "getPresetProperties",
            value: function value() {
              if (this._isNativePlatform()) {
                var e = this.getPresetPropertiesForNative(this.appId),
                  t = {},
                  i = e["#os"];
                t.os = c.isUndefined(i) ? "" : i, i = e["#screen_width"], t.screenWidth = c.isUndefined(i) ? 0 : i, i = e["#screen_height"], t.screenHeight = c.isUndefined(i) ? 0 : i, i = e["#network_type"], t.networkType = c.isUndefined(i) ? "" : i, i = e["#device_model"], t.deviceModel = c.isUndefined(i) ? "" : i, i = e["#os_version"], t.osVersion = c.isUndefined(i) ? "" : i, t.deviceId = this.getDeviceId();
                var a = 0 - new Date().getTimezoneOffset() / 60;
                return t.zoneOffset = a, e = e["#manufacturer"], t.manufacturer = c.isUndefined(e) ? "" : e, t.toEventPresetProperties = function () {
                  return {
                    "#device_model": t.deviceModel,
                    "#device_id": t.deviceId,
                    "#screen_width": t.screenWidth,
                    "#screen_height": t.screenHeight,
                    "#os": t.os,
                    "#os_version": t.osVersion,
                    "#network_type": t.networkType,
                    "#zone_offset": a,
                    "#manufacturer": t.manufacturer
                  };
                }, t;
              }
              return this.taJs.getPresetProperties();
            }
          }, {
            key: "setDynamicSuperProperties",
            value: function value(e) {
              this._isNativePlatform() ? "function" == typeof e ? (this.dynamicProperties = e, window.__dynamicPropertiesForNative = function (t) {
                return console.log("__dynamicPropertiesForNative: native msg: ", t), t = e(), t = c.encodeDates(t), JSON.stringify(t);
              }, this.setDynamicSuperPropertiesForNative("__dynamicPropertiesForNative")) : logger.warn("setDynamicSuperProperties parameter must be a function type") : this.taJs.setDynamicSuperProperties(e);
            }
          }, {
            key: "timeEvent",
            value: function value(e, t) {
              return this._isNativePlatform() ? this.timeEventForNative(e, this.appId) : this.taJs.timeEvent(e, t);
            }
          }, {
            key: "getDeviceId",
            value: function value() {
              return this._isNativePlatform() ? this.getDeviceIdForNative(this.appId) : this.taJs.getDeviceId();
            }
          }, {
            key: "enableTracking",
            value: function value(e) {
              this._isNativePlatform() ? this.enableTrackingForNative(e, this.appId) : this.taJs.enableTracking(e);
            }
          }, {
            key: "optOutTracking",
            value: function value() {
              this._isNativePlatform() ? this.optOutTrackingForNative(this.appId) : this.taJs.optOutTracking();
            }
          }, {
            key: "optOutTrackingAndDeleteUser",
            value: function value() {
              this._isNativePlatform() ? this.optOutTrackingAndDeleteUserForNative(this.appId) : this.taJs.optOutTrackingAndDeleteUser();
            }
          }, {
            key: "optInTracking",
            value: function value() {
              this._isNativePlatform() ? this.optInTrackingForNative(this.appId) : this.taJs.optInTracking();
            }
          }, {
            key: "setTrackStatus",
            value: function value(e) {
              this._isNativePlatform() ? this.setTrackStatusForNative(e, this.appId) : this.taJs.setTrackStatus(e);
            }
          }, {
            key: "trackForNative",
            value: function value(e, t, i, a) {
              i = c.isDate(i) ? c.formatDate(i) : "", c.isUndefined(t) && (t = {}), t = c.extend(t, this.dynamicProperties ? this.dynamicProperties() : {}), t = c.encodeDates(t), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "track", "(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V", e, JSON.stringify(t), i, a) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "track:properties:time:appId:", e, JSON.stringify(t), i, a) : this._isOpenHarmony() && jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "track", JSON.stringify({
                eventName: e,
                properties: t,
                appId: a
              }), !0);
            }
          }, {
            key: "trackUpdateForNative",
            value: function value(e, t) {
              e.properties = c.extend(c.isUndefined(e.properties) ? {} : e.properties, this.dynamicProperties ? this.dynamicProperties() : {}), e = c.encodeDates(e), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "trackUpdate", "(Ljava/lang/String;Ljava/lang/String;)V", JSON.stringify(e), t) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "trackUpdate:appId:", JSON.stringify(e), t) : this._isOpenHarmony() && jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "trackUpdate", JSON.stringify({
                event: e,
                appId: t
              }), !0);
            }
          }, {
            key: "trackFirstEventForNative",
            value: function value(e, t) {
              e.properties = c.extend(c.isUndefined(e.properties) ? {} : e.properties, this.dynamicProperties ? this.dynamicProperties() : {}), e = c.encodeDates(e), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "trackFirstEvent", "(Ljava/lang/String;Ljava/lang/String;)V", JSON.stringify(e), t) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "trackFirstEvent:appId:", JSON.stringify(e), t) : this._isOpenHarmony() && jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "trackFirst", JSON.stringify({
                event: e,
                appId: t
              }), !0);
            }
          }, {
            key: "trackOverwriteForNative",
            value: function value(e, t) {
              e.properties = c.extend(c.isUndefined(e.properties) ? {} : e.properties, this.dynamicProperties ? this.dynamicProperties() : {}), e = c.encodeDates(e), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "trackOverwrite", "(Ljava/lang/String;Ljava/lang/String;)V", JSON.stringify(e), t) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "trackOverwrite:appId:", JSON.stringify(e), t) : this._isOpenHarmony() && jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "trackOverwrite", JSON.stringify({
                event: e,
                appId: t
              }), !0);
            }
          }, {
            key: "timeEventForNative",
            value: function value(e, t) {
              this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "timeEvent", "(Ljava/lang/String;Ljava/lang/String;)V", e, t) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "timeEvent:appId:", e, t) : this._isOpenHarmony() && jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "timeEvent", JSON.stringify({
                eventName: e,
                appId: t
              }), !0);
            }
          }, {
            key: "loginForNative",
            value: function value(e, t) {
              this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "login", "(Ljava/lang/String;Ljava/lang/String;)V", e, t) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "login:appId:", e, t) : this._isOpenHarmony() && jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "login", JSON.stringify({
                accountId: e,
                appId: t
              }), !0);
            }
          }, {
            key: "logoutForNative",
            value: function value(e) {
              this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "logout", "(Ljava/lang/String;)V", e) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "logout:", e) : this._isOpenHarmony() && jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "logout", e, !0);
            }
          }, {
            key: "setSuperPropertiesForNative",
            value: function value(e, t) {
              e = c.encodeDates(e), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "setSuperProperties", "(Ljava/lang/String;Ljava/lang/String;)V", JSON.stringify(e), t) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "setSuperProperties:appId:", JSON.stringify(e), t) : this._isOpenHarmony() && jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "setSuperProperties", JSON.stringify({
                properties: e,
                appId: t
              }), !0);
            }
          }, {
            key: "getSuperPropertiesForNative",
            value: function value(e) {
              var t = "{}";
              return this._isAndroid() ? t = jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "getSuperProperties", "(Ljava/lang/String;)Ljava/lang/String;", e) : this._isIOS() ? t = jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "getSuperProperties:", e) : this._isOpenHarmony() && (t = jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "getSuperProperties", e, !0)), JSON.parse(t);
            }
          }, {
            key: "unsetSuperPropertyForNative",
            value: function value(e, t) {
              this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "unsetSuperProperty", "(Ljava/lang/String;Ljava/lang/String;)V", e, t) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "unsetSuperProperty:appId:", e, t) : this._isOpenHarmony() && jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "unsetSuperProperty", JSON.stringify({
                property: e,
                appId: t
              }), !0);
            }
          }, {
            key: "clearSuperPropertiesForNative",
            value: function value(e) {
              this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "clearSuperProperties", "(Ljava/lang/String;)V", e) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "clearSuperProperties:", e) : this._isOpenHarmony() && jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "clearSuperProperties", e, !0);
            }
          }, {
            key: "userSetForNative",
            value: function value(e, t) {
              e = c.encodeDates(e), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "userSet", "(Ljava/lang/String;Ljava/lang/String;)V", JSON.stringify(e), t) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "userSet:appId:", JSON.stringify(e), t) : this._isOpenHarmony() && jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "userSet", JSON.stringify({
                properties: e,
                appId: t
              }), !0);
            }
          }, {
            key: "userSetOnceForNative",
            value: function value(e, t) {
              e = c.encodeDates(e), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "userSetOnce", "(Ljava/lang/String;Ljava/lang/String;)V", JSON.stringify(e), t) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "userSetOnce:appId:", JSON.stringify(e), t) : this._isOpenHarmony() && jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "userSetOnce", JSON.stringify({
                properties: e,
                appId: t
              }), !0);
            }
          }, {
            key: "userAppendForNative",
            value: function value(e, t) {
              e = c.encodeDates(e), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "userAppend", "(Ljava/lang/String;Ljava/lang/String;)V", JSON.stringify(e), t) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "userAppend:appId:", JSON.stringify(e), t) : this._isOpenHarmony() && jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "userAppend", JSON.stringify({
                properties: e,
                appId: t
              }), !0);
            }
          }, {
            key: "userUniqAppendForNative",
            value: function value(e, t) {
              e = c.encodeDates(e), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "userUniqAppend", "(Ljava/lang/String;Ljava/lang/String;)V", JSON.stringify(e), t) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "userUniqAppend:appId:", JSON.stringify(e), t) : this._isOpenHarmony() && jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "userUniqAppend", JSON.stringify({
                properties: e,
                appId: t
              }), !0);
            }
          }, {
            key: "userAddForNative",
            value: function value(e, t) {
              e = c.encodeDates(e), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "userAdd", "(Ljava/lang/String;Ljava/lang/String;)V", JSON.stringify(e), t) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "userAdd:appId:", JSON.stringify(e), t) : this._isOpenHarmony() && jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "userAdd", JSON.stringify({
                properties: e,
                appId: t
              }), !0);
            }
          }, {
            key: "userUnsetForNative",
            value: function value(e, t) {
              this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "userUnset", "(Ljava/lang/String;Ljava/lang/String;)V", e, t) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "userUnset:appId:", e, t) : this._isOpenHarmony() && jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "userUnset", JSON.stringify({
                property: e,
                appId: t
              }), !0);
            }
          }, {
            key: "userDelForNative",
            value: function value(e) {
              this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "userDel", "(Ljava/lang/String;)V", e) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "userDel:", e) : this._isOpenHarmony() && jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "userDel", e, !0);
            }
          }, {
            key: "flushForNative",
            value: function value(e) {
              this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "flush", "(Ljava/lang/String;)V", e) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "flush:", e) : this._isOpenHarmony() && jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "flush", e, !0);
            }
          }, {
            key: "authorizeOpenIDForNative",
            value: function value(e, t) {
              this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "authorizeOpenID", "(Ljava/lang/String;Ljava/lang/String;)V", e, t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "authorizeOpenID:appId:", e, t);
            }
          }, {
            key: "identifyForNative",
            value: function value(e, t) {
              this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "identify", "(Ljava/lang/String;Ljava/lang/String;)V", e, t) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "identify:appId:", e, t) : this._isOpenHarmony() && jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "setDistinctId", JSON.stringify({
                distinctId: e,
                appId: t
              }), !0);
            }
          }, {
            key: "initInstanceForNative",
            value: function value(e) {
              this._isAndroid() ? (jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "setCustomerLibInfo", "(Ljava/lang/String;Ljava/lang/String;)V", "MG", "3.3.2"), jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "initWithConfig", "(Ljava/lang/String;)V", JSON.stringify(e))) : this._isIOS() ? (jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "setCustomerLibInfoWithLibName:libVersion:", "MG", "3.3.2"), jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "initWithConfig:", JSON.stringify(e))) : this._isOpenHarmony() && (jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "setCustomerLibInfo", JSON.stringify({
                lib: "MG",
                version: "3.3.2"
              }), !0), jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "initWithConfig", JSON.stringify(e), !0));
            }
          }, {
            key: "lightInstanceForNative",
            value: function value(e) {
              return this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "lightInstance", "(Ljava/lang/String;)Ljava/lang/String;", e) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "lightInstance:", e) : void 0;
            }
          }, {
            key: "startThinkingAnalyticsForNative",
            value: function value(e) {
              this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "startThinkingAnalytics", "(Ljava/lang/String;)V", e) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "startThinkingAnalytics:", e);
            }
          }, {
            key: "setDynamicSuperPropertiesForNative",
            value: function value(e, t) {
              this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "setDynamicSuperProperties", "(Ljava/lang/String;Ljava/lang/String;)V", e, t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "setDynamicSuperProperties:appId:", e, t);
            }
          }, {
            key: "getDeviceIdForNative",
            value: function value(e) {
              return this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "getDeviceId", "(Ljava/lang/String;)Ljava/lang/String;", e) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "getDeviceId:", e) : this._isOpenHarmony() ? jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "getDeviceId", e, !0) : void 0;
            }
          }, {
            key: "getDistinctIdForNative",
            value: function value(e) {
              return this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "getDistinctId", "(Ljava/lang/String;)Ljava/lang/String;", e) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "getDistinctId:", e) : this._isOpenHarmony() ? jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "getDistinctId", e, !0) : void 0;
            }
          }, {
            key: "getAccountIdForNative",
            value: function value(e) {
              return this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "getAccountId", "(Ljava/lang/String;)Ljava/lang/String;", e) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "getAccountId:", e) : this._isOpenHarmony() ? jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "getAccountId", e, !0) : void 0;
            }
          }, {
            key: "getPresetPropertiesForNative",
            value: function value(e) {
              var t = "{}";
              return this._isAndroid() ? t = jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "getPresetProperties", "(Ljava/lang/String;)Ljava/lang/String;", e) : this._isIOS() ? t = jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "getPresetProperties:", e) : this._isOpenHarmony() && (t = jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "getPresetProperties", e, !0)), JSON.parse(t);
            }
          }, {
            key: "enableTrackingForNative",
            value: function value(e, t) {
              this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "enableTracking", "(Ljava/lang/String;Ljava/lang/String;)V", e.toString(), t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "enableTracking:appId:", e.toString(), t);
            }
          }, {
            key: "optOutTrackingForNative",
            value: function value(e) {
              this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "optOutTracking", "(Ljava/lang/String;)V", e) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "optOutTracking:", e);
            }
          }, {
            key: "optOutTrackingAndDeleteUserForNative",
            value: function value(e) {
              this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "optOutTrackingAndDeleteUser", "(Ljava/lang/String;)V", e) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "optOutTrackingAndDeleteUser:", e);
            }
          }, {
            key: "optInTrackingForNative",
            value: function value(e) {
              this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "optInTracking", "(Ljava/lang/String;)V", e) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "optInTracking:", e);
            }
          }, {
            key: "setTrackStatusForNative",
            value: function value(e, t) {
              this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "setTrackStatus", "(Ljava/lang/String;Ljava/lang/String;)V", e, t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "setTrackStatus:appId:", e, t);
            }
          }]), e;
        }();
      window.ThinkingAnalyticsAPI = V;
      var W = function () {
        function e() {
          r(this, e);
        }
        return o(e, null, [{
          key: "_shareInstance",
          value: function value(e) {
            return void 0 !== this._instanceMaps[e] ? this._instanceMaps[e] : void 0 !== this._defaultInstance ? this._defaultInstance : void 0;
          }
        }, {
          key: "init",
          value: function value(e) {
            var t = new V(e);
            t.init(), void 0 !== t && (void 0 === this._defaultInstance && (this._defaultInstance = t, this._instanceMaps = {}), this._instanceMaps[e.appId] = t);
          }
        }, {
          key: "lightInstance",
          value: function value(e) {
            return this._shareInstance(e).lightInstance();
          }
        }, {
          key: "track",
          value: function value(e, t) {
            e = 0 < arguments.length && void 0 !== e ? e : {}, t = 1 < arguments.length && void 0 !== t ? t : "", this._shareInstance(t).track(e.eventName, e.properties, e.time, e.onComplete);
          }
        }, {
          key: "trackFirst",
          value: function value(e, t) {
            e = 0 < arguments.length && void 0 !== e ? e : {}, t = 1 < arguments.length && void 0 !== t ? t : "", this._shareInstance(t).trackFirstEvent(e);
          }
        }, {
          key: "trackUpdate",
          value: function value(e, t) {
            e = 0 < arguments.length && void 0 !== e ? e : {}, t = 1 < arguments.length && void 0 !== t ? t : "", this._shareInstance(t).trackUpdate(e);
          }
        }, {
          key: "trackOverwrite",
          value: function value(e, t) {
            e = 0 < arguments.length && void 0 !== e ? e : {}, t = 1 < arguments.length && void 0 !== t ? t : "", this._shareInstance(t).trackOverwrite(e);
          }
        }, {
          key: "timeEvent",
          value: function value(e, t) {
            e = 0 < arguments.length && void 0 !== e ? e : {}, t = 1 < arguments.length && void 0 !== t ? t : "", this._shareInstance(t).timeEvent(e.eventName, e.time);
          }
        }, {
          key: "userSet",
          value: function value(e, t) {
            e = 0 < arguments.length && void 0 !== e ? e : {}, t = 1 < arguments.length && void 0 !== t ? t : "", this._shareInstance(t).userSet(e.properties, e.time, e.onComplete);
          }
        }, {
          key: "userSetOnce",
          value: function value(e, t) {
            e = 0 < arguments.length && void 0 !== e ? e : {}, t = 1 < arguments.length && void 0 !== t ? t : "", this._shareInstance(t).userSetOnce(e.properties, e.time, e.onComplete);
          }
        }, {
          key: "userUnset",
          value: function value(e, t) {
            e = 0 < arguments.length && void 0 !== e ? e : {}, t = 1 < arguments.length && void 0 !== t ? t : "", this._shareInstance(t).userUnset(e.property, e.time, e.onComplete);
          }
        }, {
          key: "userAdd",
          value: function value(e, t) {
            e = 0 < arguments.length && void 0 !== e ? e : {}, t = 1 < arguments.length && void 0 !== t ? t : "", this._shareInstance(t).userAdd(e.properties, e.time, e.onComplete);
          }
        }, {
          key: "userAppend",
          value: function value(e, t) {
            e = 0 < arguments.length && void 0 !== e ? e : {}, t = 1 < arguments.length && void 0 !== t ? t : "", this._shareInstance(t).userAppend(e.properties, e.time, e.onComplete);
          }
        }, {
          key: "userUniqAppend",
          value: function value(e, t) {
            e = 0 < arguments.length && void 0 !== e ? e : {}, t = 1 < arguments.length && void 0 !== t ? t : "", this._shareInstance(t).userUniqAppend(e.properties, e.time, e.onComplete);
          }
        }, {
          key: "userDelete",
          value: function value(e, t) {
            e = 0 < arguments.length && void 0 !== e ? e : {}, t = 1 < arguments.length && void 0 !== t ? t : "", this._shareInstance(t).userDel(e.time, e.onComplete);
          }
        }, {
          key: "setSuperProperties",
          value: function value(e, t) {
            t = 1 < arguments.length && void 0 !== t ? t : "", this._shareInstance(t).setSuperProperties(e);
          }
        }, {
          key: "unsetSuperProperty",
          value: function value(e, t) {
            t = 1 < arguments.length && void 0 !== t ? t : "", this._shareInstance(t).unsetSuperProperty(e);
          }
        }, {
          key: "clearSuperProperties",
          value: function value(e) {
            this._shareInstance(e).clearSuperProperties();
          }
        }, {
          key: "getSuperProperties",
          value: function value(e) {
            return this._shareInstance(e).getSuperProperties();
          }
        }, {
          key: "setDynamicSuperProperties",
          value: function value(e, t) {
            t = 1 < arguments.length && void 0 !== t ? t : "", this._shareInstance(t).setDynamicSuperProperties(e);
          }
        }, {
          key: "getPresetProperties",
          value: function value(e) {
            return this._shareInstance(e).getPresetProperties();
          }
        }, {
          key: "login",
          value: function value(e, t) {
            t = 1 < arguments.length && void 0 !== t ? t : "", this._shareInstance(t).login(e);
          }
        }, {
          key: "logout",
          value: function value(e) {
            this._shareInstance(e).logout();
          }
        }, {
          key: "setDistinctId",
          value: function value(e, t) {
            t = 1 < arguments.length && void 0 !== t ? t : "", this._shareInstance(t).identify(e);
          }
        }, {
          key: "getDistinctId",
          value: function value(e) {
            return this._shareInstance(e).getDistinctId();
          }
        }, {
          key: "getAccountId",
          value: function value(e) {
            return this._shareInstance(e).getAccountId();
          }
        }, {
          key: "getSDKVersion",
          value: function value() {
            return "1.0.0";
          }
        }, {
          key: "getDeviceId",
          value: function value(e) {
            return this._shareInstance(e).getDeviceId();
          }
        }, {
          key: "flush",
          value: function value(e) {
            this._shareInstance(e).flush();
          }
        }, {
          key: "setTrackStatus",
          value: function value(e, t) {
            t = 1 < arguments.length && void 0 !== t ? t : "", this._shareInstance(t).setTrackStatus(e);
          }
        }, {
          key: "ThinkingDataAPI",
          value: function value() {
            return V;
          }
        }]), e;
      }();
      window.TDAnalytics = W, t.exports = W, cc._RF.pop();
    }).call(this, "undefined" != typeof global ? global : "undefined" != typeof self ? self : "undefined" != typeof window ? window : {});
  }, {
    "@tbmp/mp-cloud-sdk": void 0
  }]
}, {}, ["SpinePreviewMode", "blockEditorPrefab", "setBloackNumPrefab", "shared-index", "main-start", "build-only", "client-event-key", "data-env", "data-type", "tdanalytics.mg.cocoscreator.min", "req-common", "platform-utils"]);
//# sourceMappingURL=index.js.map 
 			});
 		define("ccRequire.js", function(require, module, exports){ 			
"use strict";

var moduleMap = {
  'src/assets/script-bundle/tools/lib/audio_extend.js': function src_assets_scriptBundle_tools_lib_audio_extendJs() {
    return require('src/assets/script-bundle/tools/lib/audio_extend.js');
  },
  'src/assets/script-bundle/tools/lib/runtime.js': function src_assets_scriptBundle_tools_lib_runtimeJs() {
    return require('src/assets/script-bundle/tools/lib/runtime.js');
  },
  'assets/internal/index.js': function assets_internal_indexJs() {
    return require('assets/internal/index.js');
  },
  'src/scripts/postcard-bundle/index.js': function src_scripts_postcardBundle_indexJs() {
    return require('src/scripts/postcard-bundle/index.js');
  },
  'src/scripts/resources/index.js': function src_scripts_resources_indexJs() {
    return require('src/scripts/resources/index.js');
  },
  'assets/start-scene/index.js': function assets_startScene_indexJs() {
    return require('assets/start-scene/index.js');
  },
  'src/scripts/main/index.js': function src_scripts_main_indexJs() {
    return require('src/scripts/main/index.js');
  } // tail
};
window.__cocos_require__ = function (moduleName) {
  var func = moduleMap[moduleName];
  if (!func) {
    throw new Error("cannot find module ".concat(moduleName));
  }
  return func();
}; 
 			});
 		define("long.js", function(require, module, exports){ 			
"use strict"; 
 			});
 		define("main.js", function(require, module, exports){ 			
"use strict";

window.boot = function () {
  var settings = window._CCSettings;
  window._CCSettings = undefined;
  var onStart = function onStart() {
    cc.view.enableRetina(true);
    cc.view.resizeWithBrowserSize(true);
    var launchScene = settings.launchScene; // load scene

    cc.director.loadScene(launchScene, null, function () {
      console.log('Success to load scene: ' + launchScene);
    });
  };
  var isSubContext = cc.sys.platform === cc.sys.WECHAT_GAME_SUB;
  var option = {
    id: 'GameCanvas',
    debugMode: settings.debug ? cc.debug.DebugMode.INFO : cc.debug.DebugMode.ERROR,
    showFPS: !isSubContext && settings.debug,
    frameRate: 60,
    groupList: settings.groupList,
    collisionMatrix: settings.collisionMatrix
  };
  cc.assetManager.init({
    bundleVers: settings.bundleVers,
    subpackages: settings.subpackages,
    remoteBundles: settings.remoteBundles,
    server: settings.server,
    subContextRoot: settings.subContextRoot
  });
  var RESOURCES = cc.AssetManager.BuiltinBundleName.RESOURCES;
  var INTERNAL = cc.AssetManager.BuiltinBundleName.INTERNAL;
  var MAIN = cc.AssetManager.BuiltinBundleName.MAIN;
  var START_SCENE = cc.AssetManager.BuiltinBundleName.START_SCENE;
  var bundleRoot = [INTERNAL];
  settings.hasResourcesBundle && bundleRoot.push(RESOURCES);
  settings.hasStartSceneBundle && bundleRoot.push(MAIN);
  var count = 0;
  function cb(err) {
    if (err) return console.error(err.message, err.stack);
    count++;
    if (count === bundleRoot.length + 1) {
      // if there is start-scene bundle. should load start-scene bundle in the last stage
      // Otherwise the main bundle should be the last
      cc.assetManager.loadBundle(settings.hasStartSceneBundle ? START_SCENE : MAIN, function (err) {
        if (!err) cc.game.run(option, onStart);
      });
    }
  } // load plugins

  cc.assetManager.loadScript(settings.jsList.map(function (x) {
    return 'src/' + x;
  }), cb); // load bundles

  for (var i = 0; i < bundleRoot.length; i++) {
    cc.assetManager.loadBundle(bundleRoot[i], cb);
  }
}; 
 			});
 		define("src/assets/script-bundle/tools/lib/audio_extend.js", function(require, module, exports){ 			
"use strict";

(function () {
  if (cc.sys.platform !== cc.sys.ALIPAY_GAME) return;
  console.warn("alipay run audio_extend.js");
  var n = cc.audioEngine.play;
  cc.audioEngine.play = function (i, c, d) {
    var o = n(i, c, d);
    return null != o && cc.audioEngine._id2audio && cc.audioEngine._id2audio[o] && (cc.audioEngine._id2audio[o]._shouldRecycleOnEnded = !1), o;
  };
})(); 
 			});
 		define("src/assets/script-bundle/tools/lib/runtime.js", function(require, module, exports){ 			
"use strict";

var _typeof2 = require("../../../../../@babel/runtime/helpers/typeof");
(function () {
  if (cc.sys.platform === cc.sys.ALIPAY_GAME) {
    console.warn("alipay run runtime.js");
    var t = function (t) {
      "use strict";

      var r,
        e = Object.prototype,
        n = e.hasOwnProperty,
        o = Object.defineProperty || function (t, r, e) {
          t[r] = e.value;
        },
        i = "function" == typeof Symbol ? Symbol : {},
        a = i.iterator || "@@iterator",
        c = i.asyncIterator || "@@asyncIterator",
        u = i.toStringTag || "@@toStringTag";
      function h(t, r, e) {
        return Object.defineProperty(t, r, {
          value: e,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }), t[r];
      }
      try {
        h({}, "");
      } catch (S) {
        h = function h(t, r, e) {
          return t[r] = e;
        };
      }
      function l(t, r, e, n) {
        var i = r && r.prototype instanceof d ? r : d,
          a = Object.create(i.prototype),
          c = new P(n || []);
        return o(a, "_invoke", {
          value: O(t, e, c)
        }), a;
      }
      function f(t, r, e) {
        try {
          return {
            type: "normal",
            arg: t.call(r, e)
          };
        } catch (S) {
          return {
            type: "throw",
            arg: S
          };
        }
      }
      t.wrap = l;
      var s = "suspendedStart",
        p = "suspendedYield",
        y = "executing",
        v = "completed",
        g = {};
      function d() {}
      function m() {}
      function w() {}
      var b = {};
      h(b, a, function () {
        return this;
      });
      var L = Object.getPrototypeOf,
        x = L && L(L(T([])));
      x && x !== e && n.call(x, a) && (b = x);
      var E = w.prototype = d.prototype = Object.create(b);
      function j(t) {
        ["next", "throw", "return"].forEach(function (r) {
          h(t, r, function (t) {
            return this._invoke(r, t);
          });
        });
      }
      function _(t, r) {
        function e(o, i, a, c) {
          var u = f(t[o], t, i);
          if ("throw" !== u.type) {
            var h = u.arg,
              l = h.value;
            return l && "object" == _typeof2(l) && n.call(l, "__await") ? r.resolve(l.__await).then(function (t) {
              e("next", t, a, c);
            }, function (t) {
              e("throw", t, a, c);
            }) : r.resolve(l).then(function (t) {
              h.value = t, a(h);
            }, function (t) {
              return e("throw", t, a, c);
            });
          }
          c(u.arg);
        }
        var i;
        o(this, "_invoke", {
          value: function value(t, n) {
            function o() {
              return new r(function (r, o) {
                e(t, n, r, o);
              });
            }
            return i = i ? i.then(o, o) : o();
          }
        });
      }
      function O(t, r, e) {
        var n = s;
        return function (o, i) {
          if (n === y) throw new Error("Generator is already running");
          if (n === v) {
            if ("throw" === o) throw i;
            return F();
          }
          for (e.method = o, e.arg = i;;) {
            var a = e.delegate;
            if (a) {
              var c = G(a, e);
              if (c) {
                if (c === g) continue;
                return c;
              }
            }
            if ("next" === e.method) e.sent = e._sent = e.arg;else if ("throw" === e.method) {
              if (n === s) throw n = v, e.arg;
              e.dispatchException(e.arg);
            } else "return" === e.method && e.abrupt("return", e.arg);
            n = y;
            var u = f(t, r, e);
            if ("normal" === u.type) {
              if (n = e.done ? v : p, u.arg === g) continue;
              return {
                value: u.arg,
                done: e.done
              };
            }
            "throw" === u.type && (n = v, e.method = "throw", e.arg = u.arg);
          }
        };
      }
      function G(t, e) {
        var n = e.method,
          o = t.iterator[n];
        if (o === r) return e.delegate = null, "throw" === n && t.iterator.return && (e.method = "return", e.arg = r, G(t, e), "throw" === e.method) ? g : ("return" !== n && (e.method = "throw", e.arg = new TypeError("The iterator does not provide a '" + n + "' method")), g);
        var i = f(o, t.iterator, e.arg);
        if ("throw" === i.type) return e.method = "throw", e.arg = i.arg, e.delegate = null, g;
        var a = i.arg;
        return a ? a.done ? (e[t.resultName] = a.value, e.next = t.nextLoc, "return" !== e.method && (e.method = "next", e.arg = r), e.delegate = null, g) : a : (e.method = "throw", e.arg = new TypeError("iterator result is not an object"), e.delegate = null, g);
      }
      function k(t) {
        var r = {
          tryLoc: t[0]
        };
        1 in t && (r.catchLoc = t[1]), 2 in t && (r.finallyLoc = t[2], r.afterLoc = t[3]), this.tryEntries.push(r);
      }
      function N(t) {
        var r = t.completion || {};
        r.type = "normal", delete r.arg, t.completion = r;
      }
      function P(t) {
        this.tryEntries = [{
          tryLoc: "root"
        }], t.forEach(k, this), this.reset(!0);
      }
      function T(t) {
        if (t) {
          var e = t[a];
          if (e) return e.call(t);
          if ("function" == typeof t.next) return t;
          if (!isNaN(t.length)) {
            var o = -1,
              i = function e() {
                for (; ++o < t.length;) if (n.call(t, o)) return e.value = t[o], e.done = !1, e;
                return e.value = r, e.done = !0, e;
              };
            return i.next = i;
          }
        }
        return {
          next: F
        };
      }
      function F() {
        return {
          value: r,
          done: !0
        };
      }
      return m.prototype = w, o(E, "constructor", {
        value: w,
        configurable: !0
      }), o(w, "constructor", {
        value: m,
        configurable: !0
      }), m.displayName = h(w, u, "GeneratorFunction"), t.isGeneratorFunction = function (t) {
        var r = "function" == typeof t && t.constructor;
        return !!r && (r === m || "GeneratorFunction" === (r.displayName || r.name));
      }, t.mark = function (t) {
        return Object.setPrototypeOf ? Object.setPrototypeOf(t, w) : (t.__proto__ = w, h(t, u, "GeneratorFunction")), t.prototype = Object.create(E), t;
      }, t.awrap = function (t) {
        return {
          __await: t
        };
      }, j(_.prototype), h(_.prototype, c, function () {
        return this;
      }), t.AsyncIterator = _, t.async = function (r, e, n, o, i) {
        void 0 === i && (i = Promise);
        var a = new _(l(r, e, n, o), i);
        return t.isGeneratorFunction(e) ? a : a.next().then(function (t) {
          return t.done ? t.value : a.next();
        });
      }, j(E), h(E, u, "Generator"), h(E, a, function () {
        return this;
      }), h(E, "toString", function () {
        return "[object Generator]";
      }), t.keys = function (t) {
        var r = Object(t),
          e = [];
        for (var n in r) e.push(n);
        return e.reverse(), function t() {
          for (; e.length;) {
            var n = e.pop();
            if (n in r) return t.value = n, t.done = !1, t;
          }
          return t.done = !0, t;
        };
      }, t.values = T, P.prototype = {
        constructor: P,
        reset: function reset(t) {
          if (this.prev = 0, this.next = 0, this.sent = this._sent = r, this.done = !1, this.delegate = null, this.method = "next", this.arg = r, this.tryEntries.forEach(N), !t) for (var e in this) "t" === e.charAt(0) && n.call(this, e) && !isNaN(+e.slice(1)) && (this[e] = r);
        },
        stop: function stop() {
          this.done = !0;
          var t = this.tryEntries[0].completion;
          if ("throw" === t.type) throw t.arg;
          return this.rval;
        },
        dispatchException: function dispatchException(t) {
          if (this.done) throw t;
          var e = this;
          function o(n, o) {
            return c.type = "throw", c.arg = t, e.next = n, o && (e.method = "next", e.arg = r), !!o;
          }
          for (var i = this.tryEntries.length - 1; i >= 0; --i) {
            var a = this.tryEntries[i],
              c = a.completion;
            if ("root" === a.tryLoc) return o("end");
            if (a.tryLoc <= this.prev) {
              var u = n.call(a, "catchLoc"),
                h = n.call(a, "finallyLoc");
              if (u && h) {
                if (this.prev < a.catchLoc) return o(a.catchLoc, !0);
                if (this.prev < a.finallyLoc) return o(a.finallyLoc);
              } else if (u) {
                if (this.prev < a.catchLoc) return o(a.catchLoc, !0);
              } else {
                if (!h) throw new Error("try statement without catch or finally");
                if (this.prev < a.finallyLoc) return o(a.finallyLoc);
              }
            }
          }
        },
        abrupt: function abrupt(t, r) {
          for (var e = this.tryEntries.length - 1; e >= 0; --e) {
            var o = this.tryEntries[e];
            if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) {
              var i = o;
              break;
            }
          }
          i && ("break" === t || "continue" === t) && i.tryLoc <= r && r <= i.finallyLoc && (i = null);
          var a = i ? i.completion : {};
          return a.type = t, a.arg = r, i ? (this.method = "next", this.next = i.finallyLoc, g) : this.complete(a);
        },
        complete: function complete(t, r) {
          if ("throw" === t.type) throw t.arg;
          return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && r && (this.next = r), g;
        },
        finish: function finish(t) {
          for (var r = this.tryEntries.length - 1; r >= 0; --r) {
            var e = this.tryEntries[r];
            if (e.finallyLoc === t) return this.complete(e.completion, e.afterLoc), N(e), g;
          }
        },
        catch: function _catch(t) {
          for (var r = this.tryEntries.length - 1; r >= 0; --r) {
            var e = this.tryEntries[r];
            if (e.tryLoc === t) {
              var n = e.completion;
              if ("throw" === n.type) {
                var o = n.arg;
                N(e);
              }
              return o;
            }
          }
          throw new Error("illegal catch attempt");
        },
        delegateYield: function delegateYield(t, e, n) {
          return this.delegate = {
            iterator: T(t),
            resultName: e,
            nextLoc: n
          }, "next" === this.method && (this.arg = r), g;
        }
      }, t;
    }("object" == (typeof module === "undefined" ? "undefined" : _typeof2(module)) ? module.exports : {});
    try {
      regeneratorRuntime = t;
    } catch (r) {
      "object" == (typeof globalThis === "undefined" ? "undefined" : _typeof2(globalThis)) ? globalThis.regeneratorRuntime = t : Function("n", "regeneratorRuntime=n")(t);
    }
  }
})(); 
 			});
 		define("src/scripts/main/index.js", function(require, module, exports){ 			
"use strict";

(function r(e, n, t) {
  function i(u, f) {
    if (!n[u]) {
      if (!e[u]) {
        var _ = u.split("/");
        if (_ = _[_.length - 1], !e[_]) {
          var p = "function" == typeof __require && __require;
          if (!f && p) return p(_, !0);
          if (o) return o(_, !0);
          throw new Error("Cannot find module '" + u + "'");
        }
        u = _;
      }
      var a = n[u] = {
        exports: {}
      };
      e[u][0].call(a.exports, function (r) {
        return i(e[u][1][r] || r);
      }, a, a.exports, r, e, n, t);
    }
    return n[u].exports;
  }
  for (var o = "function" == typeof __require && __require, u = 0; u < t.length; u++) i(t[u]);
  return i;
})({}, {}, []);
//# sourceMappingURL=index.js.map 
 			});
 		define("src/scripts/postcard-bundle/index.js", function(require, module, exports){ 			
"use strict";

(function r(e, n, t) {
  function i(u, f) {
    if (!n[u]) {
      if (!e[u]) {
        var _ = u.split("/");
        if (_ = _[_.length - 1], !e[_]) {
          var p = "function" == typeof __require && __require;
          if (!f && p) return p(_, !0);
          if (o) return o(_, !0);
          throw new Error("Cannot find module '" + u + "'");
        }
        u = _;
      }
      var a = n[u] = {
        exports: {}
      };
      e[u][0].call(a.exports, function (r) {
        return i(e[u][1][r] || r);
      }, a, a.exports, r, e, n, t);
    }
    return n[u].exports;
  }
  for (var o = "function" == typeof __require && __require, u = 0; u < t.length; u++) i(t[u]);
  return i;
})({}, {}, []);
//# sourceMappingURL=index.js.map 
 			});
 		define("src/scripts/resources/index.js", function(require, module, exports){ 			
"use strict";

(function r(e, n, t) {
  function i(u, f) {
    if (!n[u]) {
      if (!e[u]) {
        var _ = u.split("/");
        if (_ = _[_.length - 1], !e[_]) {
          var p = "function" == typeof __require && __require;
          if (!f && p) return p(_, !0);
          if (o) return o(_, !0);
          throw new Error("Cannot find module '" + u + "'");
        }
        u = _;
      }
      var a = n[u] = {
        exports: {}
      };
      e[u][0].call(a.exports, function (r) {
        return i(e[u][1][r] || r);
      }, a, a.exports, r, e, n, t);
    }
    return n[u].exports;
  }
  for (var o = "function" == typeof __require && __require, u = 0; u < t.length; u++) i(t[u]);
  return i;
})({}, {}, []);
//# sourceMappingURL=index.js.map 
 			});
 		define("src/settings.js", function(require, module, exports){ 			
"use strict";

window._CCSettings = {
  platform: "wechatgame",
  groupList: ["default", "groupRender", "activity"],
  collisionMatrix: [[true], [false, false], [false, false, false]],
  hasResourcesBundle: true,
  hasStartSceneBundle: true,
  remoteBundles: ["postcard-bundle", "resources", "main"],
  subpackages: ["script-bundle"],
  launchScene: "db://assets/scene/main.fire",
  orientation: "portrait",
  server: "https://cat-match-static.easygame2021.com/catMatch/sheep_wx/",
  jsList: ["assets/script-bundle/tools/lib/audio_extend.js", "assets/script-bundle/tools/lib/runtime.js"],
  bundleVers: {
    internal: "e6604",
    "postcard-bundle": "cacfd",
    resources: "a5a03",
    "script-bundle": "0bb83",
    "start-scene": "0bb46",
    main: "50b05"
  }
}; 
 			});
 		var global = (function () { return this })();	if (!global && typeof GameGlobal !== 'undefined') global = GameGlobal;	var pluginInfoMap = {};	;	global.requirePlugin = global.requirePlugin || function(path) {		    var position = path.indexOf('/');    		var alias = '';    		var pagePath = '';    		if (position !== -1) {    		    alias = path.substr(0, position);    		    pagePath = path.substr(position + 1, path.length);    		}    		else {    		    alias = path;    		}    		if (pluginInfoMap.hasOwnProperty(alias)) {    		    var realPath = '';    		    if (pagePath.length === 0) {    		        realPath =  '__plugin__/' + pluginInfoMap[alias].appid;    		        return require(realPath);    		    } else {    		        realPath = '__plugin__/' + pluginInfoMap[alias].appid + '/' + pagePath;    		        return require(realPath);    		    }    		}    		else {    		    console.error('not found alias: ', alias);    		    throw new Error('Plugin ' + alias + ' is not defined.')    		}	};	define("game.js", function(require, module, exports){ 			
"use strict";

require('adapter-min.js');
__globalAdapter.init();
requirePlugin('cocos');
__globalAdapter.adaptEngine();
require('./ccRequire');
require('./src/settings'); // Introduce Cocos Service here

require('./main'); // TODO: move to common
// Adjust devicePixelRatio

cc.view._maxPixelRatio = 4;
if (cc.sys.platform !== cc.sys.WECHAT_GAME_SUB) {
  // Release Image objects after uploaded gl texture
  cc.macro.CLEANUP_IMAGE_CACHE = true;
}
window.boot(); 
 			}); 	require("game.js");
 	