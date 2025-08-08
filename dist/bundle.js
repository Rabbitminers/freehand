(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a3, b4) => {
    for (var prop in b4 || (b4 = {}))
      if (__hasOwnProp.call(b4, prop))
        __defNormalProp(a3, prop, b4[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b4)) {
        if (__propIsEnum.call(b4, prop))
          __defNormalProp(a3, prop, b4[prop]);
      }
    return a3;
  };
  var __spreadProps = (a3, b4) => __defProps(a3, __getOwnPropDescs(b4));
  var __markAsModule = (target) => __defProp(target, "__esModule", { value: true });
  var __objRest = (source, exclude) => {
    var target = {};
    for (var prop in source)
      if (__hasOwnProp.call(source, prop) && exclude.indexOf(prop) < 0)
        target[prop] = source[prop];
    if (source != null && __getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(source)) {
        if (exclude.indexOf(prop) < 0 && __propIsEnum.call(source, prop))
          target[prop] = source[prop];
      }
    return target;
  };
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[Object.keys(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };
  var __export = (target, all) => {
    __markAsModule(target);
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __reExport = (target, module, desc) => {
    if (module && typeof module === "object" || typeof module === "function") {
      for (let key of __getOwnPropNames(module))
        if (!__hasOwnProp.call(target, key) && key !== "default")
          __defProp(target, key, { get: () => module[key], enumerable: !(desc = __getOwnPropDesc(module, key)) || desc.enumerable });
    }
    return target;
  };
  var __toModule = (module) => {
    return __reExport(__markAsModule(__defProp(module != null ? __create(__getProtoOf(module)) : {}, "default", module && module.__esModule && "default" in module ? { get: () => module.default, enumerable: true } : { value: module, enumerable: true })), module);
  };

  // node_modules/react/cjs/react.production.min.js
  var require_react_production_min = __commonJS({
    "node_modules/react/cjs/react.production.min.js"(exports) {
      "use strict";
      var l5 = Symbol.for("react.element");
      var n3 = Symbol.for("react.portal");
      var p3 = Symbol.for("react.fragment");
      var q = Symbol.for("react.strict_mode");
      var r4 = Symbol.for("react.profiler");
      var t6 = Symbol.for("react.provider");
      var u3 = Symbol.for("react.context");
      var v2 = Symbol.for("react.forward_ref");
      var w3 = Symbol.for("react.suspense");
      var x3 = Symbol.for("react.memo");
      var y2 = Symbol.for("react.lazy");
      var z = Symbol.iterator;
      function A2(a3) {
        if (a3 === null || typeof a3 !== "object")
          return null;
        a3 = z && a3[z] || a3["@@iterator"];
        return typeof a3 === "function" ? a3 : null;
      }
      var B3 = { isMounted: function() {
        return false;
      }, enqueueForceUpdate: function() {
      }, enqueueReplaceState: function() {
      }, enqueueSetState: function() {
      } };
      var C2 = Object.assign;
      var D2 = {};
      function E2(a3, b4, e8) {
        this.props = a3;
        this.context = b4;
        this.refs = D2;
        this.updater = e8 || B3;
      }
      E2.prototype.isReactComponent = {};
      E2.prototype.setState = function(a3, b4) {
        if (typeof a3 !== "object" && typeof a3 !== "function" && a3 != null)
          throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
        this.updater.enqueueSetState(this, a3, b4, "setState");
      };
      E2.prototype.forceUpdate = function(a3) {
        this.updater.enqueueForceUpdate(this, a3, "forceUpdate");
      };
      function F() {
      }
      F.prototype = E2.prototype;
      function G2(a3, b4, e8) {
        this.props = a3;
        this.context = b4;
        this.refs = D2;
        this.updater = e8 || B3;
      }
      var H = G2.prototype = new F();
      H.constructor = G2;
      C2(H, E2.prototype);
      H.isPureReactComponent = true;
      var I2 = Array.isArray;
      var J = Object.prototype.hasOwnProperty;
      var K3 = { current: null };
      var L2 = { key: true, ref: true, __self: true, __source: true };
      function M2(a3, b4, e8) {
        var d3, c = {}, k = null, h4 = null;
        if (b4 != null)
          for (d3 in b4.ref !== void 0 && (h4 = b4.ref), b4.key !== void 0 && (k = "" + b4.key), b4)
            J.call(b4, d3) && !L2.hasOwnProperty(d3) && (c[d3] = b4[d3]);
        var g2 = arguments.length - 2;
        if (g2 === 1)
          c.children = e8;
        else if (1 < g2) {
          for (var f3 = Array(g2), m4 = 0; m4 < g2; m4++)
            f3[m4] = arguments[m4 + 2];
          c.children = f3;
        }
        if (a3 && a3.defaultProps)
          for (d3 in g2 = a3.defaultProps, g2)
            c[d3] === void 0 && (c[d3] = g2[d3]);
        return { $$typeof: l5, type: a3, key: k, ref: h4, props: c, _owner: K3.current };
      }
      function N(a3, b4) {
        return { $$typeof: l5, type: a3.type, key: b4, ref: a3.ref, props: a3.props, _owner: a3._owner };
      }
      function O(a3) {
        return typeof a3 === "object" && a3 !== null && a3.$$typeof === l5;
      }
      function escape(a3) {
        var b4 = { "=": "=0", ":": "=2" };
        return "$" + a3.replace(/[=:]/g, function(a4) {
          return b4[a4];
        });
      }
      var P2 = /\/+/g;
      function Q2(a3, b4) {
        return typeof a3 === "object" && a3 !== null && a3.key != null ? escape("" + a3.key) : b4.toString(36);
      }
      function R3(a3, b4, e8, d3, c) {
        var k = typeof a3;
        if (k === "undefined" || k === "boolean")
          a3 = null;
        var h4 = false;
        if (a3 === null)
          h4 = true;
        else
          switch (k) {
            case "string":
            case "number":
              h4 = true;
              break;
            case "object":
              switch (a3.$$typeof) {
                case l5:
                case n3:
                  h4 = true;
              }
          }
        if (h4)
          return h4 = a3, c = c(h4), a3 = d3 === "" ? "." + Q2(h4, 0) : d3, I2(c) ? (e8 = "", a3 != null && (e8 = a3.replace(P2, "$&/") + "/"), R3(c, b4, e8, "", function(a4) {
            return a4;
          })) : c != null && (O(c) && (c = N(c, e8 + (!c.key || h4 && h4.key === c.key ? "" : ("" + c.key).replace(P2, "$&/") + "/") + a3)), b4.push(c)), 1;
        h4 = 0;
        d3 = d3 === "" ? "." : d3 + ":";
        if (I2(a3))
          for (var g2 = 0; g2 < a3.length; g2++) {
            k = a3[g2];
            var f3 = d3 + Q2(k, g2);
            h4 += R3(k, b4, e8, f3, c);
          }
        else if (f3 = A2(a3), typeof f3 === "function")
          for (a3 = f3.call(a3), g2 = 0; !(k = a3.next()).done; )
            k = k.value, f3 = d3 + Q2(k, g2++), h4 += R3(k, b4, e8, f3, c);
        else if (k === "object")
          throw b4 = String(a3), Error("Objects are not valid as a React child (found: " + (b4 === "[object Object]" ? "object with keys {" + Object.keys(a3).join(", ") + "}" : b4) + "). If you meant to render a collection of children, use an array instead.");
        return h4;
      }
      function S3(a3, b4, e8) {
        if (a3 == null)
          return a3;
        var d3 = [], c = 0;
        R3(a3, d3, "", "", function(a4) {
          return b4.call(e8, a4, c++);
        });
        return d3;
      }
      function T2(a3) {
        if (a3._status === -1) {
          var b4 = a3._result;
          b4 = b4();
          b4.then(function(b5) {
            if (a3._status === 0 || a3._status === -1)
              a3._status = 1, a3._result = b5;
          }, function(b5) {
            if (a3._status === 0 || a3._status === -1)
              a3._status = 2, a3._result = b5;
          });
          a3._status === -1 && (a3._status = 0, a3._result = b4);
        }
        if (a3._status === 1)
          return a3._result.default;
        throw a3._result;
      }
      var U = { current: null };
      var V2 = { transition: null };
      var W = { ReactCurrentDispatcher: U, ReactCurrentBatchConfig: V2, ReactCurrentOwner: K3 };
      function X() {
        throw Error("act(...) is not supported in production builds of React.");
      }
      exports.Children = { map: S3, forEach: function(a3, b4, e8) {
        S3(a3, function() {
          b4.apply(this, arguments);
        }, e8);
      }, count: function(a3) {
        var b4 = 0;
        S3(a3, function() {
          b4++;
        });
        return b4;
      }, toArray: function(a3) {
        return S3(a3, function(a4) {
          return a4;
        }) || [];
      }, only: function(a3) {
        if (!O(a3))
          throw Error("React.Children.only expected to receive a single React element child.");
        return a3;
      } };
      exports.Component = E2;
      exports.Fragment = p3;
      exports.Profiler = r4;
      exports.PureComponent = G2;
      exports.StrictMode = q;
      exports.Suspense = w3;
      exports.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = W;
      exports.act = X;
      exports.cloneElement = function(a3, b4, e8) {
        if (a3 === null || a3 === void 0)
          throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + a3 + ".");
        var d3 = C2({}, a3.props), c = a3.key, k = a3.ref, h4 = a3._owner;
        if (b4 != null) {
          b4.ref !== void 0 && (k = b4.ref, h4 = K3.current);
          b4.key !== void 0 && (c = "" + b4.key);
          if (a3.type && a3.type.defaultProps)
            var g2 = a3.type.defaultProps;
          for (f3 in b4)
            J.call(b4, f3) && !L2.hasOwnProperty(f3) && (d3[f3] = b4[f3] === void 0 && g2 !== void 0 ? g2[f3] : b4[f3]);
        }
        var f3 = arguments.length - 2;
        if (f3 === 1)
          d3.children = e8;
        else if (1 < f3) {
          g2 = Array(f3);
          for (var m4 = 0; m4 < f3; m4++)
            g2[m4] = arguments[m4 + 2];
          d3.children = g2;
        }
        return { $$typeof: l5, type: a3.type, key: c, ref: k, props: d3, _owner: h4 };
      };
      exports.createContext = function(a3) {
        a3 = { $$typeof: u3, _currentValue: a3, _currentValue2: a3, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null };
        a3.Provider = { $$typeof: t6, _context: a3 };
        return a3.Consumer = a3;
      };
      exports.createElement = M2;
      exports.createFactory = function(a3) {
        var b4 = M2.bind(null, a3);
        b4.type = a3;
        return b4;
      };
      exports.createRef = function() {
        return { current: null };
      };
      exports.forwardRef = function(a3) {
        return { $$typeof: v2, render: a3 };
      };
      exports.isValidElement = O;
      exports.lazy = function(a3) {
        return { $$typeof: y2, _payload: { _status: -1, _result: a3 }, _init: T2 };
      };
      exports.memo = function(a3, b4) {
        return { $$typeof: x3, type: a3, compare: b4 === void 0 ? null : b4 };
      };
      exports.startTransition = function(a3) {
        var b4 = V2.transition;
        V2.transition = {};
        try {
          a3();
        } finally {
          V2.transition = b4;
        }
      };
      exports.unstable_act = X;
      exports.useCallback = function(a3, b4) {
        return U.current.useCallback(a3, b4);
      };
      exports.useContext = function(a3) {
        return U.current.useContext(a3);
      };
      exports.useDebugValue = function() {
      };
      exports.useDeferredValue = function(a3) {
        return U.current.useDeferredValue(a3);
      };
      exports.useEffect = function(a3, b4) {
        return U.current.useEffect(a3, b4);
      };
      exports.useId = function() {
        return U.current.useId();
      };
      exports.useImperativeHandle = function(a3, b4, e8) {
        return U.current.useImperativeHandle(a3, b4, e8);
      };
      exports.useInsertionEffect = function(a3, b4) {
        return U.current.useInsertionEffect(a3, b4);
      };
      exports.useLayoutEffect = function(a3, b4) {
        return U.current.useLayoutEffect(a3, b4);
      };
      exports.useMemo = function(a3, b4) {
        return U.current.useMemo(a3, b4);
      };
      exports.useReducer = function(a3, b4, e8) {
        return U.current.useReducer(a3, b4, e8);
      };
      exports.useRef = function(a3) {
        return U.current.useRef(a3);
      };
      exports.useState = function(a3) {
        return U.current.useState(a3);
      };
      exports.useSyncExternalStore = function(a3, b4, e8) {
        return U.current.useSyncExternalStore(a3, b4, e8);
      };
      exports.useTransition = function() {
        return U.current.useTransition();
      };
      exports.version = "18.3.1";
    }
  });

  // node_modules/react/index.js
  var require_react = __commonJS({
    "node_modules/react/index.js"(exports, module) {
      "use strict";
      if (true) {
        module.exports = require_react_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // node_modules/scheduler/cjs/scheduler.production.min.js
  var require_scheduler_production_min = __commonJS({
    "node_modules/scheduler/cjs/scheduler.production.min.js"(exports) {
      "use strict";
      function f3(a3, b4) {
        var c = a3.length;
        a3.push(b4);
        a:
          for (; 0 < c; ) {
            var d3 = c - 1 >>> 1, e8 = a3[d3];
            if (0 < g2(e8, b4))
              a3[d3] = b4, a3[c] = e8, c = d3;
            else
              break a;
          }
      }
      function h4(a3) {
        return a3.length === 0 ? null : a3[0];
      }
      function k(a3) {
        if (a3.length === 0)
          return null;
        var b4 = a3[0], c = a3.pop();
        if (c !== b4) {
          a3[0] = c;
          a:
            for (var d3 = 0, e8 = a3.length, w3 = e8 >>> 1; d3 < w3; ) {
              var m4 = 2 * (d3 + 1) - 1, C2 = a3[m4], n3 = m4 + 1, x3 = a3[n3];
              if (0 > g2(C2, c))
                n3 < e8 && 0 > g2(x3, C2) ? (a3[d3] = x3, a3[n3] = c, d3 = n3) : (a3[d3] = C2, a3[m4] = c, d3 = m4);
              else if (n3 < e8 && 0 > g2(x3, c))
                a3[d3] = x3, a3[n3] = c, d3 = n3;
              else
                break a;
            }
        }
        return b4;
      }
      function g2(a3, b4) {
        var c = a3.sortIndex - b4.sortIndex;
        return c !== 0 ? c : a3.id - b4.id;
      }
      if (typeof performance === "object" && typeof performance.now === "function") {
        l5 = performance;
        exports.unstable_now = function() {
          return l5.now();
        };
      } else {
        p3 = Date, q = p3.now();
        exports.unstable_now = function() {
          return p3.now() - q;
        };
      }
      var l5;
      var p3;
      var q;
      var r4 = [];
      var t6 = [];
      var u3 = 1;
      var v2 = null;
      var y2 = 3;
      var z = false;
      var A2 = false;
      var B3 = false;
      var D2 = typeof setTimeout === "function" ? setTimeout : null;
      var E2 = typeof clearTimeout === "function" ? clearTimeout : null;
      var F = typeof setImmediate !== "undefined" ? setImmediate : null;
      typeof navigator !== "undefined" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
      function G2(a3) {
        for (var b4 = h4(t6); b4 !== null; ) {
          if (b4.callback === null)
            k(t6);
          else if (b4.startTime <= a3)
            k(t6), b4.sortIndex = b4.expirationTime, f3(r4, b4);
          else
            break;
          b4 = h4(t6);
        }
      }
      function H(a3) {
        B3 = false;
        G2(a3);
        if (!A2)
          if (h4(r4) !== null)
            A2 = true, I2(J);
          else {
            var b4 = h4(t6);
            b4 !== null && K3(H, b4.startTime - a3);
          }
      }
      function J(a3, b4) {
        A2 = false;
        B3 && (B3 = false, E2(L2), L2 = -1);
        z = true;
        var c = y2;
        try {
          G2(b4);
          for (v2 = h4(r4); v2 !== null && (!(v2.expirationTime > b4) || a3 && !M2()); ) {
            var d3 = v2.callback;
            if (typeof d3 === "function") {
              v2.callback = null;
              y2 = v2.priorityLevel;
              var e8 = d3(v2.expirationTime <= b4);
              b4 = exports.unstable_now();
              typeof e8 === "function" ? v2.callback = e8 : v2 === h4(r4) && k(r4);
              G2(b4);
            } else
              k(r4);
            v2 = h4(r4);
          }
          if (v2 !== null)
            var w3 = true;
          else {
            var m4 = h4(t6);
            m4 !== null && K3(H, m4.startTime - b4);
            w3 = false;
          }
          return w3;
        } finally {
          v2 = null, y2 = c, z = false;
        }
      }
      var N = false;
      var O = null;
      var L2 = -1;
      var P2 = 5;
      var Q2 = -1;
      function M2() {
        return exports.unstable_now() - Q2 < P2 ? false : true;
      }
      function R3() {
        if (O !== null) {
          var a3 = exports.unstable_now();
          Q2 = a3;
          var b4 = true;
          try {
            b4 = O(true, a3);
          } finally {
            b4 ? S3() : (N = false, O = null);
          }
        } else
          N = false;
      }
      var S3;
      if (typeof F === "function")
        S3 = function() {
          F(R3);
        };
      else if (typeof MessageChannel !== "undefined") {
        T2 = new MessageChannel(), U = T2.port2;
        T2.port1.onmessage = R3;
        S3 = function() {
          U.postMessage(null);
        };
      } else
        S3 = function() {
          D2(R3, 0);
        };
      var T2;
      var U;
      function I2(a3) {
        O = a3;
        N || (N = true, S3());
      }
      function K3(a3, b4) {
        L2 = D2(function() {
          a3(exports.unstable_now());
        }, b4);
      }
      exports.unstable_IdlePriority = 5;
      exports.unstable_ImmediatePriority = 1;
      exports.unstable_LowPriority = 4;
      exports.unstable_NormalPriority = 3;
      exports.unstable_Profiling = null;
      exports.unstable_UserBlockingPriority = 2;
      exports.unstable_cancelCallback = function(a3) {
        a3.callback = null;
      };
      exports.unstable_continueExecution = function() {
        A2 || z || (A2 = true, I2(J));
      };
      exports.unstable_forceFrameRate = function(a3) {
        0 > a3 || 125 < a3 ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : P2 = 0 < a3 ? Math.floor(1e3 / a3) : 5;
      };
      exports.unstable_getCurrentPriorityLevel = function() {
        return y2;
      };
      exports.unstable_getFirstCallbackNode = function() {
        return h4(r4);
      };
      exports.unstable_next = function(a3) {
        switch (y2) {
          case 1:
          case 2:
          case 3:
            var b4 = 3;
            break;
          default:
            b4 = y2;
        }
        var c = y2;
        y2 = b4;
        try {
          return a3();
        } finally {
          y2 = c;
        }
      };
      exports.unstable_pauseExecution = function() {
      };
      exports.unstable_requestPaint = function() {
      };
      exports.unstable_runWithPriority = function(a3, b4) {
        switch (a3) {
          case 1:
          case 2:
          case 3:
          case 4:
          case 5:
            break;
          default:
            a3 = 3;
        }
        var c = y2;
        y2 = a3;
        try {
          return b4();
        } finally {
          y2 = c;
        }
      };
      exports.unstable_scheduleCallback = function(a3, b4, c) {
        var d3 = exports.unstable_now();
        typeof c === "object" && c !== null ? (c = c.delay, c = typeof c === "number" && 0 < c ? d3 + c : d3) : c = d3;
        switch (a3) {
          case 1:
            var e8 = -1;
            break;
          case 2:
            e8 = 250;
            break;
          case 5:
            e8 = 1073741823;
            break;
          case 4:
            e8 = 1e4;
            break;
          default:
            e8 = 5e3;
        }
        e8 = c + e8;
        a3 = { id: u3++, callback: b4, priorityLevel: a3, startTime: c, expirationTime: e8, sortIndex: -1 };
        c > d3 ? (a3.sortIndex = c, f3(t6, a3), h4(r4) === null && a3 === h4(t6) && (B3 ? (E2(L2), L2 = -1) : B3 = true, K3(H, c - d3))) : (a3.sortIndex = e8, f3(r4, a3), A2 || z || (A2 = true, I2(J)));
        return a3;
      };
      exports.unstable_shouldYield = M2;
      exports.unstable_wrapCallback = function(a3) {
        var b4 = y2;
        return function() {
          var c = y2;
          y2 = b4;
          try {
            return a3.apply(this, arguments);
          } finally {
            y2 = c;
          }
        };
      };
    }
  });

  // node_modules/scheduler/index.js
  var require_scheduler = __commonJS({
    "node_modules/scheduler/index.js"(exports, module) {
      "use strict";
      if (true) {
        module.exports = require_scheduler_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // node_modules/react-dom/cjs/react-dom.production.min.js
  var require_react_dom_production_min = __commonJS({
    "node_modules/react-dom/cjs/react-dom.production.min.js"(exports) {
      "use strict";
      var aa = require_react();
      var ca = require_scheduler();
      function p3(a3) {
        for (var b4 = "https://reactjs.org/docs/error-decoder.html?invariant=" + a3, c = 1; c < arguments.length; c++)
          b4 += "&args[]=" + encodeURIComponent(arguments[c]);
        return "Minified React error #" + a3 + "; visit " + b4 + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
      }
      var da = new Set();
      var ea = {};
      function fa(a3, b4) {
        ha(a3, b4);
        ha(a3 + "Capture", b4);
      }
      function ha(a3, b4) {
        ea[a3] = b4;
        for (a3 = 0; a3 < b4.length; a3++)
          da.add(b4[a3]);
      }
      var ia = !(typeof window === "undefined" || typeof window.document === "undefined" || typeof window.document.createElement === "undefined");
      var ja = Object.prototype.hasOwnProperty;
      var ka = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/;
      var la = {};
      var ma = {};
      function oa(a3) {
        if (ja.call(ma, a3))
          return true;
        if (ja.call(la, a3))
          return false;
        if (ka.test(a3))
          return ma[a3] = true;
        la[a3] = true;
        return false;
      }
      function pa(a3, b4, c, d3) {
        if (c !== null && c.type === 0)
          return false;
        switch (typeof b4) {
          case "function":
          case "symbol":
            return true;
          case "boolean":
            if (d3)
              return false;
            if (c !== null)
              return !c.acceptsBooleans;
            a3 = a3.toLowerCase().slice(0, 5);
            return a3 !== "data-" && a3 !== "aria-";
          default:
            return false;
        }
      }
      function qa(a3, b4, c, d3) {
        if (b4 === null || typeof b4 === "undefined" || pa(a3, b4, c, d3))
          return true;
        if (d3)
          return false;
        if (c !== null)
          switch (c.type) {
            case 3:
              return !b4;
            case 4:
              return b4 === false;
            case 5:
              return isNaN(b4);
            case 6:
              return isNaN(b4) || 1 > b4;
          }
        return false;
      }
      function v2(a3, b4, c, d3, e8, f3, g2) {
        this.acceptsBooleans = b4 === 2 || b4 === 3 || b4 === 4;
        this.attributeName = d3;
        this.attributeNamespace = e8;
        this.mustUseProperty = c;
        this.propertyName = a3;
        this.type = b4;
        this.sanitizeURL = f3;
        this.removeEmptyString = g2;
      }
      var z = {};
      "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(a3) {
        z[a3] = new v2(a3, 0, false, a3, null, false, false);
      });
      [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(a3) {
        var b4 = a3[0];
        z[b4] = new v2(b4, 1, false, a3[1], null, false, false);
      });
      ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(a3) {
        z[a3] = new v2(a3, 2, false, a3.toLowerCase(), null, false, false);
      });
      ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(a3) {
        z[a3] = new v2(a3, 2, false, a3, null, false, false);
      });
      "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(a3) {
        z[a3] = new v2(a3, 3, false, a3.toLowerCase(), null, false, false);
      });
      ["checked", "multiple", "muted", "selected"].forEach(function(a3) {
        z[a3] = new v2(a3, 3, true, a3, null, false, false);
      });
      ["capture", "download"].forEach(function(a3) {
        z[a3] = new v2(a3, 4, false, a3, null, false, false);
      });
      ["cols", "rows", "size", "span"].forEach(function(a3) {
        z[a3] = new v2(a3, 6, false, a3, null, false, false);
      });
      ["rowSpan", "start"].forEach(function(a3) {
        z[a3] = new v2(a3, 5, false, a3.toLowerCase(), null, false, false);
      });
      var ra = /[\-:]([a-z])/g;
      function sa(a3) {
        return a3[1].toUpperCase();
      }
      "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(a3) {
        var b4 = a3.replace(ra, sa);
        z[b4] = new v2(b4, 1, false, a3, null, false, false);
      });
      "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(a3) {
        var b4 = a3.replace(ra, sa);
        z[b4] = new v2(b4, 1, false, a3, "http://www.w3.org/1999/xlink", false, false);
      });
      ["xml:base", "xml:lang", "xml:space"].forEach(function(a3) {
        var b4 = a3.replace(ra, sa);
        z[b4] = new v2(b4, 1, false, a3, "http://www.w3.org/XML/1998/namespace", false, false);
      });
      ["tabIndex", "crossOrigin"].forEach(function(a3) {
        z[a3] = new v2(a3, 1, false, a3.toLowerCase(), null, false, false);
      });
      z.xlinkHref = new v2("xlinkHref", 1, false, "xlink:href", "http://www.w3.org/1999/xlink", true, false);
      ["src", "href", "action", "formAction"].forEach(function(a3) {
        z[a3] = new v2(a3, 1, false, a3.toLowerCase(), null, true, true);
      });
      function ta(a3, b4, c, d3) {
        var e8 = z.hasOwnProperty(b4) ? z[b4] : null;
        if (e8 !== null ? e8.type !== 0 : d3 || !(2 < b4.length) || b4[0] !== "o" && b4[0] !== "O" || b4[1] !== "n" && b4[1] !== "N")
          qa(b4, c, e8, d3) && (c = null), d3 || e8 === null ? oa(b4) && (c === null ? a3.removeAttribute(b4) : a3.setAttribute(b4, "" + c)) : e8.mustUseProperty ? a3[e8.propertyName] = c === null ? e8.type === 3 ? false : "" : c : (b4 = e8.attributeName, d3 = e8.attributeNamespace, c === null ? a3.removeAttribute(b4) : (e8 = e8.type, c = e8 === 3 || e8 === 4 && c === true ? "" : "" + c, d3 ? a3.setAttributeNS(d3, b4, c) : a3.setAttribute(b4, c)));
      }
      var ua = aa.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
      var va = Symbol.for("react.element");
      var wa = Symbol.for("react.portal");
      var ya = Symbol.for("react.fragment");
      var za = Symbol.for("react.strict_mode");
      var Aa = Symbol.for("react.profiler");
      var Ba = Symbol.for("react.provider");
      var Ca = Symbol.for("react.context");
      var Da = Symbol.for("react.forward_ref");
      var Ea = Symbol.for("react.suspense");
      var Fa = Symbol.for("react.suspense_list");
      var Ga = Symbol.for("react.memo");
      var Ha = Symbol.for("react.lazy");
      Symbol.for("react.scope");
      Symbol.for("react.debug_trace_mode");
      var Ia = Symbol.for("react.offscreen");
      Symbol.for("react.legacy_hidden");
      Symbol.for("react.cache");
      Symbol.for("react.tracing_marker");
      var Ja = Symbol.iterator;
      function Ka(a3) {
        if (a3 === null || typeof a3 !== "object")
          return null;
        a3 = Ja && a3[Ja] || a3["@@iterator"];
        return typeof a3 === "function" ? a3 : null;
      }
      var A2 = Object.assign;
      var La;
      function Ma(a3) {
        if (La === void 0)
          try {
            throw Error();
          } catch (c) {
            var b4 = c.stack.trim().match(/\n( *(at )?)/);
            La = b4 && b4[1] || "";
          }
        return "\n" + La + a3;
      }
      var Na = false;
      function Oa(a3, b4) {
        if (!a3 || Na)
          return "";
        Na = true;
        var c = Error.prepareStackTrace;
        Error.prepareStackTrace = void 0;
        try {
          if (b4)
            if (b4 = function() {
              throw Error();
            }, Object.defineProperty(b4.prototype, "props", { set: function() {
              throw Error();
            } }), typeof Reflect === "object" && Reflect.construct) {
              try {
                Reflect.construct(b4, []);
              } catch (l5) {
                var d3 = l5;
              }
              Reflect.construct(a3, [], b4);
            } else {
              try {
                b4.call();
              } catch (l5) {
                d3 = l5;
              }
              a3.call(b4.prototype);
            }
          else {
            try {
              throw Error();
            } catch (l5) {
              d3 = l5;
            }
            a3();
          }
        } catch (l5) {
          if (l5 && d3 && typeof l5.stack === "string") {
            for (var e8 = l5.stack.split("\n"), f3 = d3.stack.split("\n"), g2 = e8.length - 1, h4 = f3.length - 1; 1 <= g2 && 0 <= h4 && e8[g2] !== f3[h4]; )
              h4--;
            for (; 1 <= g2 && 0 <= h4; g2--, h4--)
              if (e8[g2] !== f3[h4]) {
                if (g2 !== 1 || h4 !== 1) {
                  do
                    if (g2--, h4--, 0 > h4 || e8[g2] !== f3[h4]) {
                      var k = "\n" + e8[g2].replace(" at new ", " at ");
                      a3.displayName && k.includes("<anonymous>") && (k = k.replace("<anonymous>", a3.displayName));
                      return k;
                    }
                  while (1 <= g2 && 0 <= h4);
                }
                break;
              }
          }
        } finally {
          Na = false, Error.prepareStackTrace = c;
        }
        return (a3 = a3 ? a3.displayName || a3.name : "") ? Ma(a3) : "";
      }
      function Pa(a3) {
        switch (a3.tag) {
          case 5:
            return Ma(a3.type);
          case 16:
            return Ma("Lazy");
          case 13:
            return Ma("Suspense");
          case 19:
            return Ma("SuspenseList");
          case 0:
          case 2:
          case 15:
            return a3 = Oa(a3.type, false), a3;
          case 11:
            return a3 = Oa(a3.type.render, false), a3;
          case 1:
            return a3 = Oa(a3.type, true), a3;
          default:
            return "";
        }
      }
      function Qa(a3) {
        if (a3 == null)
          return null;
        if (typeof a3 === "function")
          return a3.displayName || a3.name || null;
        if (typeof a3 === "string")
          return a3;
        switch (a3) {
          case ya:
            return "Fragment";
          case wa:
            return "Portal";
          case Aa:
            return "Profiler";
          case za:
            return "StrictMode";
          case Ea:
            return "Suspense";
          case Fa:
            return "SuspenseList";
        }
        if (typeof a3 === "object")
          switch (a3.$$typeof) {
            case Ca:
              return (a3.displayName || "Context") + ".Consumer";
            case Ba:
              return (a3._context.displayName || "Context") + ".Provider";
            case Da:
              var b4 = a3.render;
              a3 = a3.displayName;
              a3 || (a3 = b4.displayName || b4.name || "", a3 = a3 !== "" ? "ForwardRef(" + a3 + ")" : "ForwardRef");
              return a3;
            case Ga:
              return b4 = a3.displayName || null, b4 !== null ? b4 : Qa(a3.type) || "Memo";
            case Ha:
              b4 = a3._payload;
              a3 = a3._init;
              try {
                return Qa(a3(b4));
              } catch (c) {
              }
          }
        return null;
      }
      function Ra(a3) {
        var b4 = a3.type;
        switch (a3.tag) {
          case 24:
            return "Cache";
          case 9:
            return (b4.displayName || "Context") + ".Consumer";
          case 10:
            return (b4._context.displayName || "Context") + ".Provider";
          case 18:
            return "DehydratedFragment";
          case 11:
            return a3 = b4.render, a3 = a3.displayName || a3.name || "", b4.displayName || (a3 !== "" ? "ForwardRef(" + a3 + ")" : "ForwardRef");
          case 7:
            return "Fragment";
          case 5:
            return b4;
          case 4:
            return "Portal";
          case 3:
            return "Root";
          case 6:
            return "Text";
          case 16:
            return Qa(b4);
          case 8:
            return b4 === za ? "StrictMode" : "Mode";
          case 22:
            return "Offscreen";
          case 12:
            return "Profiler";
          case 21:
            return "Scope";
          case 13:
            return "Suspense";
          case 19:
            return "SuspenseList";
          case 25:
            return "TracingMarker";
          case 1:
          case 0:
          case 17:
          case 2:
          case 14:
          case 15:
            if (typeof b4 === "function")
              return b4.displayName || b4.name || null;
            if (typeof b4 === "string")
              return b4;
        }
        return null;
      }
      function Sa(a3) {
        switch (typeof a3) {
          case "boolean":
          case "number":
          case "string":
          case "undefined":
            return a3;
          case "object":
            return a3;
          default:
            return "";
        }
      }
      function Ta(a3) {
        var b4 = a3.type;
        return (a3 = a3.nodeName) && a3.toLowerCase() === "input" && (b4 === "checkbox" || b4 === "radio");
      }
      function Ua(a3) {
        var b4 = Ta(a3) ? "checked" : "value", c = Object.getOwnPropertyDescriptor(a3.constructor.prototype, b4), d3 = "" + a3[b4];
        if (!a3.hasOwnProperty(b4) && typeof c !== "undefined" && typeof c.get === "function" && typeof c.set === "function") {
          var e8 = c.get, f3 = c.set;
          Object.defineProperty(a3, b4, { configurable: true, get: function() {
            return e8.call(this);
          }, set: function(a4) {
            d3 = "" + a4;
            f3.call(this, a4);
          } });
          Object.defineProperty(a3, b4, { enumerable: c.enumerable });
          return { getValue: function() {
            return d3;
          }, setValue: function(a4) {
            d3 = "" + a4;
          }, stopTracking: function() {
            a3._valueTracker = null;
            delete a3[b4];
          } };
        }
      }
      function Va(a3) {
        a3._valueTracker || (a3._valueTracker = Ua(a3));
      }
      function Wa(a3) {
        if (!a3)
          return false;
        var b4 = a3._valueTracker;
        if (!b4)
          return true;
        var c = b4.getValue();
        var d3 = "";
        a3 && (d3 = Ta(a3) ? a3.checked ? "true" : "false" : a3.value);
        a3 = d3;
        return a3 !== c ? (b4.setValue(a3), true) : false;
      }
      function Xa(a3) {
        a3 = a3 || (typeof document !== "undefined" ? document : void 0);
        if (typeof a3 === "undefined")
          return null;
        try {
          return a3.activeElement || a3.body;
        } catch (b4) {
          return a3.body;
        }
      }
      function Ya(a3, b4) {
        var c = b4.checked;
        return A2({}, b4, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: c != null ? c : a3._wrapperState.initialChecked });
      }
      function Za(a3, b4) {
        var c = b4.defaultValue == null ? "" : b4.defaultValue, d3 = b4.checked != null ? b4.checked : b4.defaultChecked;
        c = Sa(b4.value != null ? b4.value : c);
        a3._wrapperState = { initialChecked: d3, initialValue: c, controlled: b4.type === "checkbox" || b4.type === "radio" ? b4.checked != null : b4.value != null };
      }
      function ab(a3, b4) {
        b4 = b4.checked;
        b4 != null && ta(a3, "checked", b4, false);
      }
      function bb(a3, b4) {
        ab(a3, b4);
        var c = Sa(b4.value), d3 = b4.type;
        if (c != null)
          if (d3 === "number") {
            if (c === 0 && a3.value === "" || a3.value != c)
              a3.value = "" + c;
          } else
            a3.value !== "" + c && (a3.value = "" + c);
        else if (d3 === "submit" || d3 === "reset") {
          a3.removeAttribute("value");
          return;
        }
        b4.hasOwnProperty("value") ? cb(a3, b4.type, c) : b4.hasOwnProperty("defaultValue") && cb(a3, b4.type, Sa(b4.defaultValue));
        b4.checked == null && b4.defaultChecked != null && (a3.defaultChecked = !!b4.defaultChecked);
      }
      function db(a3, b4, c) {
        if (b4.hasOwnProperty("value") || b4.hasOwnProperty("defaultValue")) {
          var d3 = b4.type;
          if (!(d3 !== "submit" && d3 !== "reset" || b4.value !== void 0 && b4.value !== null))
            return;
          b4 = "" + a3._wrapperState.initialValue;
          c || b4 === a3.value || (a3.value = b4);
          a3.defaultValue = b4;
        }
        c = a3.name;
        c !== "" && (a3.name = "");
        a3.defaultChecked = !!a3._wrapperState.initialChecked;
        c !== "" && (a3.name = c);
      }
      function cb(a3, b4, c) {
        if (b4 !== "number" || Xa(a3.ownerDocument) !== a3)
          c == null ? a3.defaultValue = "" + a3._wrapperState.initialValue : a3.defaultValue !== "" + c && (a3.defaultValue = "" + c);
      }
      var eb = Array.isArray;
      function fb(a3, b4, c, d3) {
        a3 = a3.options;
        if (b4) {
          b4 = {};
          for (var e8 = 0; e8 < c.length; e8++)
            b4["$" + c[e8]] = true;
          for (c = 0; c < a3.length; c++)
            e8 = b4.hasOwnProperty("$" + a3[c].value), a3[c].selected !== e8 && (a3[c].selected = e8), e8 && d3 && (a3[c].defaultSelected = true);
        } else {
          c = "" + Sa(c);
          b4 = null;
          for (e8 = 0; e8 < a3.length; e8++) {
            if (a3[e8].value === c) {
              a3[e8].selected = true;
              d3 && (a3[e8].defaultSelected = true);
              return;
            }
            b4 !== null || a3[e8].disabled || (b4 = a3[e8]);
          }
          b4 !== null && (b4.selected = true);
        }
      }
      function gb(a3, b4) {
        if (b4.dangerouslySetInnerHTML != null)
          throw Error(p3(91));
        return A2({}, b4, { value: void 0, defaultValue: void 0, children: "" + a3._wrapperState.initialValue });
      }
      function hb(a3, b4) {
        var c = b4.value;
        if (c == null) {
          c = b4.children;
          b4 = b4.defaultValue;
          if (c != null) {
            if (b4 != null)
              throw Error(p3(92));
            if (eb(c)) {
              if (1 < c.length)
                throw Error(p3(93));
              c = c[0];
            }
            b4 = c;
          }
          b4 == null && (b4 = "");
          c = b4;
        }
        a3._wrapperState = { initialValue: Sa(c) };
      }
      function ib(a3, b4) {
        var c = Sa(b4.value), d3 = Sa(b4.defaultValue);
        c != null && (c = "" + c, c !== a3.value && (a3.value = c), b4.defaultValue == null && a3.defaultValue !== c && (a3.defaultValue = c));
        d3 != null && (a3.defaultValue = "" + d3);
      }
      function jb(a3) {
        var b4 = a3.textContent;
        b4 === a3._wrapperState.initialValue && b4 !== "" && b4 !== null && (a3.value = b4);
      }
      function kb(a3) {
        switch (a3) {
          case "svg":
            return "http://www.w3.org/2000/svg";
          case "math":
            return "http://www.w3.org/1998/Math/MathML";
          default:
            return "http://www.w3.org/1999/xhtml";
        }
      }
      function lb(a3, b4) {
        return a3 == null || a3 === "http://www.w3.org/1999/xhtml" ? kb(b4) : a3 === "http://www.w3.org/2000/svg" && b4 === "foreignObject" ? "http://www.w3.org/1999/xhtml" : a3;
      }
      var mb;
      var nb = function(a3) {
        return typeof MSApp !== "undefined" && MSApp.execUnsafeLocalFunction ? function(b4, c, d3, e8) {
          MSApp.execUnsafeLocalFunction(function() {
            return a3(b4, c, d3, e8);
          });
        } : a3;
      }(function(a3, b4) {
        if (a3.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in a3)
          a3.innerHTML = b4;
        else {
          mb = mb || document.createElement("div");
          mb.innerHTML = "<svg>" + b4.valueOf().toString() + "</svg>";
          for (b4 = mb.firstChild; a3.firstChild; )
            a3.removeChild(a3.firstChild);
          for (; b4.firstChild; )
            a3.appendChild(b4.firstChild);
        }
      });
      function ob(a3, b4) {
        if (b4) {
          var c = a3.firstChild;
          if (c && c === a3.lastChild && c.nodeType === 3) {
            c.nodeValue = b4;
            return;
          }
        }
        a3.textContent = b4;
      }
      var pb = {
        animationIterationCount: true,
        aspectRatio: true,
        borderImageOutset: true,
        borderImageSlice: true,
        borderImageWidth: true,
        boxFlex: true,
        boxFlexGroup: true,
        boxOrdinalGroup: true,
        columnCount: true,
        columns: true,
        flex: true,
        flexGrow: true,
        flexPositive: true,
        flexShrink: true,
        flexNegative: true,
        flexOrder: true,
        gridArea: true,
        gridRow: true,
        gridRowEnd: true,
        gridRowSpan: true,
        gridRowStart: true,
        gridColumn: true,
        gridColumnEnd: true,
        gridColumnSpan: true,
        gridColumnStart: true,
        fontWeight: true,
        lineClamp: true,
        lineHeight: true,
        opacity: true,
        order: true,
        orphans: true,
        tabSize: true,
        widows: true,
        zIndex: true,
        zoom: true,
        fillOpacity: true,
        floodOpacity: true,
        stopOpacity: true,
        strokeDasharray: true,
        strokeDashoffset: true,
        strokeMiterlimit: true,
        strokeOpacity: true,
        strokeWidth: true
      };
      var qb = ["Webkit", "ms", "Moz", "O"];
      Object.keys(pb).forEach(function(a3) {
        qb.forEach(function(b4) {
          b4 = b4 + a3.charAt(0).toUpperCase() + a3.substring(1);
          pb[b4] = pb[a3];
        });
      });
      function rb(a3, b4, c) {
        return b4 == null || typeof b4 === "boolean" || b4 === "" ? "" : c || typeof b4 !== "number" || b4 === 0 || pb.hasOwnProperty(a3) && pb[a3] ? ("" + b4).trim() : b4 + "px";
      }
      function sb(a3, b4) {
        a3 = a3.style;
        for (var c in b4)
          if (b4.hasOwnProperty(c)) {
            var d3 = c.indexOf("--") === 0, e8 = rb(c, b4[c], d3);
            c === "float" && (c = "cssFloat");
            d3 ? a3.setProperty(c, e8) : a3[c] = e8;
          }
      }
      var tb = A2({ menuitem: true }, { area: true, base: true, br: true, col: true, embed: true, hr: true, img: true, input: true, keygen: true, link: true, meta: true, param: true, source: true, track: true, wbr: true });
      function ub(a3, b4) {
        if (b4) {
          if (tb[a3] && (b4.children != null || b4.dangerouslySetInnerHTML != null))
            throw Error(p3(137, a3));
          if (b4.dangerouslySetInnerHTML != null) {
            if (b4.children != null)
              throw Error(p3(60));
            if (typeof b4.dangerouslySetInnerHTML !== "object" || !("__html" in b4.dangerouslySetInnerHTML))
              throw Error(p3(61));
          }
          if (b4.style != null && typeof b4.style !== "object")
            throw Error(p3(62));
        }
      }
      function vb(a3, b4) {
        if (a3.indexOf("-") === -1)
          return typeof b4.is === "string";
        switch (a3) {
          case "annotation-xml":
          case "color-profile":
          case "font-face":
          case "font-face-src":
          case "font-face-uri":
          case "font-face-format":
          case "font-face-name":
          case "missing-glyph":
            return false;
          default:
            return true;
        }
      }
      var wb = null;
      function xb(a3) {
        a3 = a3.target || a3.srcElement || window;
        a3.correspondingUseElement && (a3 = a3.correspondingUseElement);
        return a3.nodeType === 3 ? a3.parentNode : a3;
      }
      var yb = null;
      var zb = null;
      var Ab = null;
      function Bb(a3) {
        if (a3 = Cb(a3)) {
          if (typeof yb !== "function")
            throw Error(p3(280));
          var b4 = a3.stateNode;
          b4 && (b4 = Db(b4), yb(a3.stateNode, a3.type, b4));
        }
      }
      function Eb(a3) {
        zb ? Ab ? Ab.push(a3) : Ab = [a3] : zb = a3;
      }
      function Fb() {
        if (zb) {
          var a3 = zb, b4 = Ab;
          Ab = zb = null;
          Bb(a3);
          if (b4)
            for (a3 = 0; a3 < b4.length; a3++)
              Bb(b4[a3]);
        }
      }
      function Gb(a3, b4) {
        return a3(b4);
      }
      function Hb() {
      }
      var Ib = false;
      function Jb(a3, b4, c) {
        if (Ib)
          return a3(b4, c);
        Ib = true;
        try {
          return Gb(a3, b4, c);
        } finally {
          if (Ib = false, zb !== null || Ab !== null)
            Hb(), Fb();
        }
      }
      function Kb(a3, b4) {
        var c = a3.stateNode;
        if (c === null)
          return null;
        var d3 = Db(c);
        if (d3 === null)
          return null;
        c = d3[b4];
        a:
          switch (b4) {
            case "onClick":
            case "onClickCapture":
            case "onDoubleClick":
            case "onDoubleClickCapture":
            case "onMouseDown":
            case "onMouseDownCapture":
            case "onMouseMove":
            case "onMouseMoveCapture":
            case "onMouseUp":
            case "onMouseUpCapture":
            case "onMouseEnter":
              (d3 = !d3.disabled) || (a3 = a3.type, d3 = !(a3 === "button" || a3 === "input" || a3 === "select" || a3 === "textarea"));
              a3 = !d3;
              break a;
            default:
              a3 = false;
          }
        if (a3)
          return null;
        if (c && typeof c !== "function")
          throw Error(p3(231, b4, typeof c));
        return c;
      }
      var Lb = false;
      if (ia)
        try {
          Mb = {};
          Object.defineProperty(Mb, "passive", { get: function() {
            Lb = true;
          } });
          window.addEventListener("test", Mb, Mb);
          window.removeEventListener("test", Mb, Mb);
        } catch (a3) {
          Lb = false;
        }
      var Mb;
      function Nb(a3, b4, c, d3, e8, f3, g2, h4, k) {
        var l5 = Array.prototype.slice.call(arguments, 3);
        try {
          b4.apply(c, l5);
        } catch (m4) {
          this.onError(m4);
        }
      }
      var Ob = false;
      var Pb = null;
      var Qb = false;
      var Rb = null;
      var Sb = { onError: function(a3) {
        Ob = true;
        Pb = a3;
      } };
      function Tb(a3, b4, c, d3, e8, f3, g2, h4, k) {
        Ob = false;
        Pb = null;
        Nb.apply(Sb, arguments);
      }
      function Ub(a3, b4, c, d3, e8, f3, g2, h4, k) {
        Tb.apply(this, arguments);
        if (Ob) {
          if (Ob) {
            var l5 = Pb;
            Ob = false;
            Pb = null;
          } else
            throw Error(p3(198));
          Qb || (Qb = true, Rb = l5);
        }
      }
      function Vb(a3) {
        var b4 = a3, c = a3;
        if (a3.alternate)
          for (; b4.return; )
            b4 = b4.return;
        else {
          a3 = b4;
          do
            b4 = a3, (b4.flags & 4098) !== 0 && (c = b4.return), a3 = b4.return;
          while (a3);
        }
        return b4.tag === 3 ? c : null;
      }
      function Wb(a3) {
        if (a3.tag === 13) {
          var b4 = a3.memoizedState;
          b4 === null && (a3 = a3.alternate, a3 !== null && (b4 = a3.memoizedState));
          if (b4 !== null)
            return b4.dehydrated;
        }
        return null;
      }
      function Xb(a3) {
        if (Vb(a3) !== a3)
          throw Error(p3(188));
      }
      function Yb(a3) {
        var b4 = a3.alternate;
        if (!b4) {
          b4 = Vb(a3);
          if (b4 === null)
            throw Error(p3(188));
          return b4 !== a3 ? null : a3;
        }
        for (var c = a3, d3 = b4; ; ) {
          var e8 = c.return;
          if (e8 === null)
            break;
          var f3 = e8.alternate;
          if (f3 === null) {
            d3 = e8.return;
            if (d3 !== null) {
              c = d3;
              continue;
            }
            break;
          }
          if (e8.child === f3.child) {
            for (f3 = e8.child; f3; ) {
              if (f3 === c)
                return Xb(e8), a3;
              if (f3 === d3)
                return Xb(e8), b4;
              f3 = f3.sibling;
            }
            throw Error(p3(188));
          }
          if (c.return !== d3.return)
            c = e8, d3 = f3;
          else {
            for (var g2 = false, h4 = e8.child; h4; ) {
              if (h4 === c) {
                g2 = true;
                c = e8;
                d3 = f3;
                break;
              }
              if (h4 === d3) {
                g2 = true;
                d3 = e8;
                c = f3;
                break;
              }
              h4 = h4.sibling;
            }
            if (!g2) {
              for (h4 = f3.child; h4; ) {
                if (h4 === c) {
                  g2 = true;
                  c = f3;
                  d3 = e8;
                  break;
                }
                if (h4 === d3) {
                  g2 = true;
                  d3 = f3;
                  c = e8;
                  break;
                }
                h4 = h4.sibling;
              }
              if (!g2)
                throw Error(p3(189));
            }
          }
          if (c.alternate !== d3)
            throw Error(p3(190));
        }
        if (c.tag !== 3)
          throw Error(p3(188));
        return c.stateNode.current === c ? a3 : b4;
      }
      function Zb(a3) {
        a3 = Yb(a3);
        return a3 !== null ? $b(a3) : null;
      }
      function $b(a3) {
        if (a3.tag === 5 || a3.tag === 6)
          return a3;
        for (a3 = a3.child; a3 !== null; ) {
          var b4 = $b(a3);
          if (b4 !== null)
            return b4;
          a3 = a3.sibling;
        }
        return null;
      }
      var ac = ca.unstable_scheduleCallback;
      var bc = ca.unstable_cancelCallback;
      var cc = ca.unstable_shouldYield;
      var dc = ca.unstable_requestPaint;
      var B3 = ca.unstable_now;
      var ec = ca.unstable_getCurrentPriorityLevel;
      var fc = ca.unstable_ImmediatePriority;
      var gc = ca.unstable_UserBlockingPriority;
      var hc = ca.unstable_NormalPriority;
      var ic = ca.unstable_LowPriority;
      var jc = ca.unstable_IdlePriority;
      var kc = null;
      var lc = null;
      function mc(a3) {
        if (lc && typeof lc.onCommitFiberRoot === "function")
          try {
            lc.onCommitFiberRoot(kc, a3, void 0, (a3.current.flags & 128) === 128);
          } catch (b4) {
          }
      }
      var oc = Math.clz32 ? Math.clz32 : nc;
      var pc = Math.log;
      var qc = Math.LN2;
      function nc(a3) {
        a3 >>>= 0;
        return a3 === 0 ? 32 : 31 - (pc(a3) / qc | 0) | 0;
      }
      var rc = 64;
      var sc = 4194304;
      function tc(a3) {
        switch (a3 & -a3) {
          case 1:
            return 1;
          case 2:
            return 2;
          case 4:
            return 4;
          case 8:
            return 8;
          case 16:
            return 16;
          case 32:
            return 32;
          case 64:
          case 128:
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
            return a3 & 4194240;
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            return a3 & 130023424;
          case 134217728:
            return 134217728;
          case 268435456:
            return 268435456;
          case 536870912:
            return 536870912;
          case 1073741824:
            return 1073741824;
          default:
            return a3;
        }
      }
      function uc(a3, b4) {
        var c = a3.pendingLanes;
        if (c === 0)
          return 0;
        var d3 = 0, e8 = a3.suspendedLanes, f3 = a3.pingedLanes, g2 = c & 268435455;
        if (g2 !== 0) {
          var h4 = g2 & ~e8;
          h4 !== 0 ? d3 = tc(h4) : (f3 &= g2, f3 !== 0 && (d3 = tc(f3)));
        } else
          g2 = c & ~e8, g2 !== 0 ? d3 = tc(g2) : f3 !== 0 && (d3 = tc(f3));
        if (d3 === 0)
          return 0;
        if (b4 !== 0 && b4 !== d3 && (b4 & e8) === 0 && (e8 = d3 & -d3, f3 = b4 & -b4, e8 >= f3 || e8 === 16 && (f3 & 4194240) !== 0))
          return b4;
        (d3 & 4) !== 0 && (d3 |= c & 16);
        b4 = a3.entangledLanes;
        if (b4 !== 0)
          for (a3 = a3.entanglements, b4 &= d3; 0 < b4; )
            c = 31 - oc(b4), e8 = 1 << c, d3 |= a3[c], b4 &= ~e8;
        return d3;
      }
      function vc(a3, b4) {
        switch (a3) {
          case 1:
          case 2:
          case 4:
            return b4 + 250;
          case 8:
          case 16:
          case 32:
          case 64:
          case 128:
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
            return b4 + 5e3;
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            return -1;
          case 134217728:
          case 268435456:
          case 536870912:
          case 1073741824:
            return -1;
          default:
            return -1;
        }
      }
      function wc(a3, b4) {
        for (var c = a3.suspendedLanes, d3 = a3.pingedLanes, e8 = a3.expirationTimes, f3 = a3.pendingLanes; 0 < f3; ) {
          var g2 = 31 - oc(f3), h4 = 1 << g2, k = e8[g2];
          if (k === -1) {
            if ((h4 & c) === 0 || (h4 & d3) !== 0)
              e8[g2] = vc(h4, b4);
          } else
            k <= b4 && (a3.expiredLanes |= h4);
          f3 &= ~h4;
        }
      }
      function xc(a3) {
        a3 = a3.pendingLanes & -1073741825;
        return a3 !== 0 ? a3 : a3 & 1073741824 ? 1073741824 : 0;
      }
      function yc() {
        var a3 = rc;
        rc <<= 1;
        (rc & 4194240) === 0 && (rc = 64);
        return a3;
      }
      function zc(a3) {
        for (var b4 = [], c = 0; 31 > c; c++)
          b4.push(a3);
        return b4;
      }
      function Ac(a3, b4, c) {
        a3.pendingLanes |= b4;
        b4 !== 536870912 && (a3.suspendedLanes = 0, a3.pingedLanes = 0);
        a3 = a3.eventTimes;
        b4 = 31 - oc(b4);
        a3[b4] = c;
      }
      function Bc(a3, b4) {
        var c = a3.pendingLanes & ~b4;
        a3.pendingLanes = b4;
        a3.suspendedLanes = 0;
        a3.pingedLanes = 0;
        a3.expiredLanes &= b4;
        a3.mutableReadLanes &= b4;
        a3.entangledLanes &= b4;
        b4 = a3.entanglements;
        var d3 = a3.eventTimes;
        for (a3 = a3.expirationTimes; 0 < c; ) {
          var e8 = 31 - oc(c), f3 = 1 << e8;
          b4[e8] = 0;
          d3[e8] = -1;
          a3[e8] = -1;
          c &= ~f3;
        }
      }
      function Cc(a3, b4) {
        var c = a3.entangledLanes |= b4;
        for (a3 = a3.entanglements; c; ) {
          var d3 = 31 - oc(c), e8 = 1 << d3;
          e8 & b4 | a3[d3] & b4 && (a3[d3] |= b4);
          c &= ~e8;
        }
      }
      var C2 = 0;
      function Dc(a3) {
        a3 &= -a3;
        return 1 < a3 ? 4 < a3 ? (a3 & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
      }
      var Ec;
      var Fc;
      var Gc;
      var Hc;
      var Ic;
      var Jc = false;
      var Kc = [];
      var Lc = null;
      var Mc = null;
      var Nc = null;
      var Oc = new Map();
      var Pc = new Map();
      var Qc = [];
      var Rc = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
      function Sc(a3, b4) {
        switch (a3) {
          case "focusin":
          case "focusout":
            Lc = null;
            break;
          case "dragenter":
          case "dragleave":
            Mc = null;
            break;
          case "mouseover":
          case "mouseout":
            Nc = null;
            break;
          case "pointerover":
          case "pointerout":
            Oc.delete(b4.pointerId);
            break;
          case "gotpointercapture":
          case "lostpointercapture":
            Pc.delete(b4.pointerId);
        }
      }
      function Tc(a3, b4, c, d3, e8, f3) {
        if (a3 === null || a3.nativeEvent !== f3)
          return a3 = { blockedOn: b4, domEventName: c, eventSystemFlags: d3, nativeEvent: f3, targetContainers: [e8] }, b4 !== null && (b4 = Cb(b4), b4 !== null && Fc(b4)), a3;
        a3.eventSystemFlags |= d3;
        b4 = a3.targetContainers;
        e8 !== null && b4.indexOf(e8) === -1 && b4.push(e8);
        return a3;
      }
      function Uc(a3, b4, c, d3, e8) {
        switch (b4) {
          case "focusin":
            return Lc = Tc(Lc, a3, b4, c, d3, e8), true;
          case "dragenter":
            return Mc = Tc(Mc, a3, b4, c, d3, e8), true;
          case "mouseover":
            return Nc = Tc(Nc, a3, b4, c, d3, e8), true;
          case "pointerover":
            var f3 = e8.pointerId;
            Oc.set(f3, Tc(Oc.get(f3) || null, a3, b4, c, d3, e8));
            return true;
          case "gotpointercapture":
            return f3 = e8.pointerId, Pc.set(f3, Tc(Pc.get(f3) || null, a3, b4, c, d3, e8)), true;
        }
        return false;
      }
      function Vc(a3) {
        var b4 = Wc(a3.target);
        if (b4 !== null) {
          var c = Vb(b4);
          if (c !== null) {
            if (b4 = c.tag, b4 === 13) {
              if (b4 = Wb(c), b4 !== null) {
                a3.blockedOn = b4;
                Ic(a3.priority, function() {
                  Gc(c);
                });
                return;
              }
            } else if (b4 === 3 && c.stateNode.current.memoizedState.isDehydrated) {
              a3.blockedOn = c.tag === 3 ? c.stateNode.containerInfo : null;
              return;
            }
          }
        }
        a3.blockedOn = null;
      }
      function Xc(a3) {
        if (a3.blockedOn !== null)
          return false;
        for (var b4 = a3.targetContainers; 0 < b4.length; ) {
          var c = Yc(a3.domEventName, a3.eventSystemFlags, b4[0], a3.nativeEvent);
          if (c === null) {
            c = a3.nativeEvent;
            var d3 = new c.constructor(c.type, c);
            wb = d3;
            c.target.dispatchEvent(d3);
            wb = null;
          } else
            return b4 = Cb(c), b4 !== null && Fc(b4), a3.blockedOn = c, false;
          b4.shift();
        }
        return true;
      }
      function Zc(a3, b4, c) {
        Xc(a3) && c.delete(b4);
      }
      function $c() {
        Jc = false;
        Lc !== null && Xc(Lc) && (Lc = null);
        Mc !== null && Xc(Mc) && (Mc = null);
        Nc !== null && Xc(Nc) && (Nc = null);
        Oc.forEach(Zc);
        Pc.forEach(Zc);
      }
      function ad(a3, b4) {
        a3.blockedOn === b4 && (a3.blockedOn = null, Jc || (Jc = true, ca.unstable_scheduleCallback(ca.unstable_NormalPriority, $c)));
      }
      function bd(a3) {
        function b4(b5) {
          return ad(b5, a3);
        }
        if (0 < Kc.length) {
          ad(Kc[0], a3);
          for (var c = 1; c < Kc.length; c++) {
            var d3 = Kc[c];
            d3.blockedOn === a3 && (d3.blockedOn = null);
          }
        }
        Lc !== null && ad(Lc, a3);
        Mc !== null && ad(Mc, a3);
        Nc !== null && ad(Nc, a3);
        Oc.forEach(b4);
        Pc.forEach(b4);
        for (c = 0; c < Qc.length; c++)
          d3 = Qc[c], d3.blockedOn === a3 && (d3.blockedOn = null);
        for (; 0 < Qc.length && (c = Qc[0], c.blockedOn === null); )
          Vc(c), c.blockedOn === null && Qc.shift();
      }
      var cd = ua.ReactCurrentBatchConfig;
      var dd = true;
      function ed(a3, b4, c, d3) {
        var e8 = C2, f3 = cd.transition;
        cd.transition = null;
        try {
          C2 = 1, fd(a3, b4, c, d3);
        } finally {
          C2 = e8, cd.transition = f3;
        }
      }
      function gd(a3, b4, c, d3) {
        var e8 = C2, f3 = cd.transition;
        cd.transition = null;
        try {
          C2 = 4, fd(a3, b4, c, d3);
        } finally {
          C2 = e8, cd.transition = f3;
        }
      }
      function fd(a3, b4, c, d3) {
        if (dd) {
          var e8 = Yc(a3, b4, c, d3);
          if (e8 === null)
            hd(a3, b4, d3, id, c), Sc(a3, d3);
          else if (Uc(e8, a3, b4, c, d3))
            d3.stopPropagation();
          else if (Sc(a3, d3), b4 & 4 && -1 < Rc.indexOf(a3)) {
            for (; e8 !== null; ) {
              var f3 = Cb(e8);
              f3 !== null && Ec(f3);
              f3 = Yc(a3, b4, c, d3);
              f3 === null && hd(a3, b4, d3, id, c);
              if (f3 === e8)
                break;
              e8 = f3;
            }
            e8 !== null && d3.stopPropagation();
          } else
            hd(a3, b4, d3, null, c);
        }
      }
      var id = null;
      function Yc(a3, b4, c, d3) {
        id = null;
        a3 = xb(d3);
        a3 = Wc(a3);
        if (a3 !== null)
          if (b4 = Vb(a3), b4 === null)
            a3 = null;
          else if (c = b4.tag, c === 13) {
            a3 = Wb(b4);
            if (a3 !== null)
              return a3;
            a3 = null;
          } else if (c === 3) {
            if (b4.stateNode.current.memoizedState.isDehydrated)
              return b4.tag === 3 ? b4.stateNode.containerInfo : null;
            a3 = null;
          } else
            b4 !== a3 && (a3 = null);
        id = a3;
        return null;
      }
      function jd(a3) {
        switch (a3) {
          case "cancel":
          case "click":
          case "close":
          case "contextmenu":
          case "copy":
          case "cut":
          case "auxclick":
          case "dblclick":
          case "dragend":
          case "dragstart":
          case "drop":
          case "focusin":
          case "focusout":
          case "input":
          case "invalid":
          case "keydown":
          case "keypress":
          case "keyup":
          case "mousedown":
          case "mouseup":
          case "paste":
          case "pause":
          case "play":
          case "pointercancel":
          case "pointerdown":
          case "pointerup":
          case "ratechange":
          case "reset":
          case "resize":
          case "seeked":
          case "submit":
          case "touchcancel":
          case "touchend":
          case "touchstart":
          case "volumechange":
          case "change":
          case "selectionchange":
          case "textInput":
          case "compositionstart":
          case "compositionend":
          case "compositionupdate":
          case "beforeblur":
          case "afterblur":
          case "beforeinput":
          case "blur":
          case "fullscreenchange":
          case "focus":
          case "hashchange":
          case "popstate":
          case "select":
          case "selectstart":
            return 1;
          case "drag":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "mousemove":
          case "mouseout":
          case "mouseover":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "scroll":
          case "toggle":
          case "touchmove":
          case "wheel":
          case "mouseenter":
          case "mouseleave":
          case "pointerenter":
          case "pointerleave":
            return 4;
          case "message":
            switch (ec()) {
              case fc:
                return 1;
              case gc:
                return 4;
              case hc:
              case ic:
                return 16;
              case jc:
                return 536870912;
              default:
                return 16;
            }
          default:
            return 16;
        }
      }
      var kd = null;
      var ld = null;
      var md = null;
      function nd() {
        if (md)
          return md;
        var a3, b4 = ld, c = b4.length, d3, e8 = "value" in kd ? kd.value : kd.textContent, f3 = e8.length;
        for (a3 = 0; a3 < c && b4[a3] === e8[a3]; a3++)
          ;
        var g2 = c - a3;
        for (d3 = 1; d3 <= g2 && b4[c - d3] === e8[f3 - d3]; d3++)
          ;
        return md = e8.slice(a3, 1 < d3 ? 1 - d3 : void 0);
      }
      function od(a3) {
        var b4 = a3.keyCode;
        "charCode" in a3 ? (a3 = a3.charCode, a3 === 0 && b4 === 13 && (a3 = 13)) : a3 = b4;
        a3 === 10 && (a3 = 13);
        return 32 <= a3 || a3 === 13 ? a3 : 0;
      }
      function pd() {
        return true;
      }
      function qd() {
        return false;
      }
      function rd(a3) {
        function b4(b5, d3, e8, f3, g2) {
          this._reactName = b5;
          this._targetInst = e8;
          this.type = d3;
          this.nativeEvent = f3;
          this.target = g2;
          this.currentTarget = null;
          for (var c in a3)
            a3.hasOwnProperty(c) && (b5 = a3[c], this[c] = b5 ? b5(f3) : f3[c]);
          this.isDefaultPrevented = (f3.defaultPrevented != null ? f3.defaultPrevented : f3.returnValue === false) ? pd : qd;
          this.isPropagationStopped = qd;
          return this;
        }
        A2(b4.prototype, { preventDefault: function() {
          this.defaultPrevented = true;
          var a4 = this.nativeEvent;
          a4 && (a4.preventDefault ? a4.preventDefault() : typeof a4.returnValue !== "unknown" && (a4.returnValue = false), this.isDefaultPrevented = pd);
        }, stopPropagation: function() {
          var a4 = this.nativeEvent;
          a4 && (a4.stopPropagation ? a4.stopPropagation() : typeof a4.cancelBubble !== "unknown" && (a4.cancelBubble = true), this.isPropagationStopped = pd);
        }, persist: function() {
        }, isPersistent: pd });
        return b4;
      }
      var sd = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(a3) {
        return a3.timeStamp || Date.now();
      }, defaultPrevented: 0, isTrusted: 0 };
      var td = rd(sd);
      var ud = A2({}, sd, { view: 0, detail: 0 });
      var vd = rd(ud);
      var wd;
      var xd;
      var yd;
      var Ad = A2({}, ud, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: zd, button: 0, buttons: 0, relatedTarget: function(a3) {
        return a3.relatedTarget === void 0 ? a3.fromElement === a3.srcElement ? a3.toElement : a3.fromElement : a3.relatedTarget;
      }, movementX: function(a3) {
        if ("movementX" in a3)
          return a3.movementX;
        a3 !== yd && (yd && a3.type === "mousemove" ? (wd = a3.screenX - yd.screenX, xd = a3.screenY - yd.screenY) : xd = wd = 0, yd = a3);
        return wd;
      }, movementY: function(a3) {
        return "movementY" in a3 ? a3.movementY : xd;
      } });
      var Bd = rd(Ad);
      var Cd = A2({}, Ad, { dataTransfer: 0 });
      var Dd = rd(Cd);
      var Ed = A2({}, ud, { relatedTarget: 0 });
      var Fd = rd(Ed);
      var Gd = A2({}, sd, { animationName: 0, elapsedTime: 0, pseudoElement: 0 });
      var Hd = rd(Gd);
      var Id = A2({}, sd, { clipboardData: function(a3) {
        return "clipboardData" in a3 ? a3.clipboardData : window.clipboardData;
      } });
      var Jd = rd(Id);
      var Kd = A2({}, sd, { data: 0 });
      var Ld = rd(Kd);
      var Md = {
        Esc: "Escape",
        Spacebar: " ",
        Left: "ArrowLeft",
        Up: "ArrowUp",
        Right: "ArrowRight",
        Down: "ArrowDown",
        Del: "Delete",
        Win: "OS",
        Menu: "ContextMenu",
        Apps: "ContextMenu",
        Scroll: "ScrollLock",
        MozPrintableKey: "Unidentified"
      };
      var Nd = {
        8: "Backspace",
        9: "Tab",
        12: "Clear",
        13: "Enter",
        16: "Shift",
        17: "Control",
        18: "Alt",
        19: "Pause",
        20: "CapsLock",
        27: "Escape",
        32: " ",
        33: "PageUp",
        34: "PageDown",
        35: "End",
        36: "Home",
        37: "ArrowLeft",
        38: "ArrowUp",
        39: "ArrowRight",
        40: "ArrowDown",
        45: "Insert",
        46: "Delete",
        112: "F1",
        113: "F2",
        114: "F3",
        115: "F4",
        116: "F5",
        117: "F6",
        118: "F7",
        119: "F8",
        120: "F9",
        121: "F10",
        122: "F11",
        123: "F12",
        144: "NumLock",
        145: "ScrollLock",
        224: "Meta"
      };
      var Od = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
      function Pd(a3) {
        var b4 = this.nativeEvent;
        return b4.getModifierState ? b4.getModifierState(a3) : (a3 = Od[a3]) ? !!b4[a3] : false;
      }
      function zd() {
        return Pd;
      }
      var Qd = A2({}, ud, { key: function(a3) {
        if (a3.key) {
          var b4 = Md[a3.key] || a3.key;
          if (b4 !== "Unidentified")
            return b4;
        }
        return a3.type === "keypress" ? (a3 = od(a3), a3 === 13 ? "Enter" : String.fromCharCode(a3)) : a3.type === "keydown" || a3.type === "keyup" ? Nd[a3.keyCode] || "Unidentified" : "";
      }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: zd, charCode: function(a3) {
        return a3.type === "keypress" ? od(a3) : 0;
      }, keyCode: function(a3) {
        return a3.type === "keydown" || a3.type === "keyup" ? a3.keyCode : 0;
      }, which: function(a3) {
        return a3.type === "keypress" ? od(a3) : a3.type === "keydown" || a3.type === "keyup" ? a3.keyCode : 0;
      } });
      var Rd = rd(Qd);
      var Sd = A2({}, Ad, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 });
      var Td = rd(Sd);
      var Ud = A2({}, ud, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: zd });
      var Vd = rd(Ud);
      var Wd = A2({}, sd, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 });
      var Xd = rd(Wd);
      var Yd = A2({}, Ad, {
        deltaX: function(a3) {
          return "deltaX" in a3 ? a3.deltaX : "wheelDeltaX" in a3 ? -a3.wheelDeltaX : 0;
        },
        deltaY: function(a3) {
          return "deltaY" in a3 ? a3.deltaY : "wheelDeltaY" in a3 ? -a3.wheelDeltaY : "wheelDelta" in a3 ? -a3.wheelDelta : 0;
        },
        deltaZ: 0,
        deltaMode: 0
      });
      var Zd = rd(Yd);
      var $d = [9, 13, 27, 32];
      var ae2 = ia && "CompositionEvent" in window;
      var be = null;
      ia && "documentMode" in document && (be = document.documentMode);
      var ce2 = ia && "TextEvent" in window && !be;
      var de2 = ia && (!ae2 || be && 8 < be && 11 >= be);
      var ee2 = String.fromCharCode(32);
      var fe = false;
      function ge2(a3, b4) {
        switch (a3) {
          case "keyup":
            return $d.indexOf(b4.keyCode) !== -1;
          case "keydown":
            return b4.keyCode !== 229;
          case "keypress":
          case "mousedown":
          case "focusout":
            return true;
          default:
            return false;
        }
      }
      function he2(a3) {
        a3 = a3.detail;
        return typeof a3 === "object" && "data" in a3 ? a3.data : null;
      }
      var ie2 = false;
      function je(a3, b4) {
        switch (a3) {
          case "compositionend":
            return he2(b4);
          case "keypress":
            if (b4.which !== 32)
              return null;
            fe = true;
            return ee2;
          case "textInput":
            return a3 = b4.data, a3 === ee2 && fe ? null : a3;
          default:
            return null;
        }
      }
      function ke(a3, b4) {
        if (ie2)
          return a3 === "compositionend" || !ae2 && ge2(a3, b4) ? (a3 = nd(), md = ld = kd = null, ie2 = false, a3) : null;
        switch (a3) {
          case "paste":
            return null;
          case "keypress":
            if (!(b4.ctrlKey || b4.altKey || b4.metaKey) || b4.ctrlKey && b4.altKey) {
              if (b4.char && 1 < b4.char.length)
                return b4.char;
              if (b4.which)
                return String.fromCharCode(b4.which);
            }
            return null;
          case "compositionend":
            return de2 && b4.locale !== "ko" ? null : b4.data;
          default:
            return null;
        }
      }
      var le = { color: true, date: true, datetime: true, "datetime-local": true, email: true, month: true, number: true, password: true, range: true, search: true, tel: true, text: true, time: true, url: true, week: true };
      function me2(a3) {
        var b4 = a3 && a3.nodeName && a3.nodeName.toLowerCase();
        return b4 === "input" ? !!le[a3.type] : b4 === "textarea" ? true : false;
      }
      function ne(a3, b4, c, d3) {
        Eb(d3);
        b4 = oe(b4, "onChange");
        0 < b4.length && (c = new td("onChange", "change", null, c, d3), a3.push({ event: c, listeners: b4 }));
      }
      var pe2 = null;
      var qe = null;
      function re(a3) {
        se2(a3, 0);
      }
      function te(a3) {
        var b4 = ue2(a3);
        if (Wa(b4))
          return a3;
      }
      function ve(a3, b4) {
        if (a3 === "change")
          return b4;
      }
      var we = false;
      if (ia) {
        if (ia) {
          ye = "oninput" in document;
          if (!ye) {
            ze = document.createElement("div");
            ze.setAttribute("oninput", "return;");
            ye = typeof ze.oninput === "function";
          }
          xe2 = ye;
        } else
          xe2 = false;
        we = xe2 && (!document.documentMode || 9 < document.documentMode);
      }
      var xe2;
      var ye;
      var ze;
      function Ae() {
        pe2 && (pe2.detachEvent("onpropertychange", Be), qe = pe2 = null);
      }
      function Be(a3) {
        if (a3.propertyName === "value" && te(qe)) {
          var b4 = [];
          ne(b4, qe, a3, xb(a3));
          Jb(re, b4);
        }
      }
      function Ce(a3, b4, c) {
        a3 === "focusin" ? (Ae(), pe2 = b4, qe = c, pe2.attachEvent("onpropertychange", Be)) : a3 === "focusout" && Ae();
      }
      function De(a3) {
        if (a3 === "selectionchange" || a3 === "keyup" || a3 === "keydown")
          return te(qe);
      }
      function Ee(a3, b4) {
        if (a3 === "click")
          return te(b4);
      }
      function Fe(a3, b4) {
        if (a3 === "input" || a3 === "change")
          return te(b4);
      }
      function Ge(a3, b4) {
        return a3 === b4 && (a3 !== 0 || 1 / a3 === 1 / b4) || a3 !== a3 && b4 !== b4;
      }
      var He = typeof Object.is === "function" ? Object.is : Ge;
      function Ie(a3, b4) {
        if (He(a3, b4))
          return true;
        if (typeof a3 !== "object" || a3 === null || typeof b4 !== "object" || b4 === null)
          return false;
        var c = Object.keys(a3), d3 = Object.keys(b4);
        if (c.length !== d3.length)
          return false;
        for (d3 = 0; d3 < c.length; d3++) {
          var e8 = c[d3];
          if (!ja.call(b4, e8) || !He(a3[e8], b4[e8]))
            return false;
        }
        return true;
      }
      function Je(a3) {
        for (; a3 && a3.firstChild; )
          a3 = a3.firstChild;
        return a3;
      }
      function Ke(a3, b4) {
        var c = Je(a3);
        a3 = 0;
        for (var d3; c; ) {
          if (c.nodeType === 3) {
            d3 = a3 + c.textContent.length;
            if (a3 <= b4 && d3 >= b4)
              return { node: c, offset: b4 - a3 };
            a3 = d3;
          }
          a: {
            for (; c; ) {
              if (c.nextSibling) {
                c = c.nextSibling;
                break a;
              }
              c = c.parentNode;
            }
            c = void 0;
          }
          c = Je(c);
        }
      }
      function Le(a3, b4) {
        return a3 && b4 ? a3 === b4 ? true : a3 && a3.nodeType === 3 ? false : b4 && b4.nodeType === 3 ? Le(a3, b4.parentNode) : "contains" in a3 ? a3.contains(b4) : a3.compareDocumentPosition ? !!(a3.compareDocumentPosition(b4) & 16) : false : false;
      }
      function Me() {
        for (var a3 = window, b4 = Xa(); b4 instanceof a3.HTMLIFrameElement; ) {
          try {
            var c = typeof b4.contentWindow.location.href === "string";
          } catch (d3) {
            c = false;
          }
          if (c)
            a3 = b4.contentWindow;
          else
            break;
          b4 = Xa(a3.document);
        }
        return b4;
      }
      function Ne(a3) {
        var b4 = a3 && a3.nodeName && a3.nodeName.toLowerCase();
        return b4 && (b4 === "input" && (a3.type === "text" || a3.type === "search" || a3.type === "tel" || a3.type === "url" || a3.type === "password") || b4 === "textarea" || a3.contentEditable === "true");
      }
      function Oe(a3) {
        var b4 = Me(), c = a3.focusedElem, d3 = a3.selectionRange;
        if (b4 !== c && c && c.ownerDocument && Le(c.ownerDocument.documentElement, c)) {
          if (d3 !== null && Ne(c)) {
            if (b4 = d3.start, a3 = d3.end, a3 === void 0 && (a3 = b4), "selectionStart" in c)
              c.selectionStart = b4, c.selectionEnd = Math.min(a3, c.value.length);
            else if (a3 = (b4 = c.ownerDocument || document) && b4.defaultView || window, a3.getSelection) {
              a3 = a3.getSelection();
              var e8 = c.textContent.length, f3 = Math.min(d3.start, e8);
              d3 = d3.end === void 0 ? f3 : Math.min(d3.end, e8);
              !a3.extend && f3 > d3 && (e8 = d3, d3 = f3, f3 = e8);
              e8 = Ke(c, f3);
              var g2 = Ke(c, d3);
              e8 && g2 && (a3.rangeCount !== 1 || a3.anchorNode !== e8.node || a3.anchorOffset !== e8.offset || a3.focusNode !== g2.node || a3.focusOffset !== g2.offset) && (b4 = b4.createRange(), b4.setStart(e8.node, e8.offset), a3.removeAllRanges(), f3 > d3 ? (a3.addRange(b4), a3.extend(g2.node, g2.offset)) : (b4.setEnd(g2.node, g2.offset), a3.addRange(b4)));
            }
          }
          b4 = [];
          for (a3 = c; a3 = a3.parentNode; )
            a3.nodeType === 1 && b4.push({ element: a3, left: a3.scrollLeft, top: a3.scrollTop });
          typeof c.focus === "function" && c.focus();
          for (c = 0; c < b4.length; c++)
            a3 = b4[c], a3.element.scrollLeft = a3.left, a3.element.scrollTop = a3.top;
        }
      }
      var Pe = ia && "documentMode" in document && 11 >= document.documentMode;
      var Qe = null;
      var Re = null;
      var Se = null;
      var Te = false;
      function Ue(a3, b4, c) {
        var d3 = c.window === c ? c.document : c.nodeType === 9 ? c : c.ownerDocument;
        Te || Qe == null || Qe !== Xa(d3) || (d3 = Qe, "selectionStart" in d3 && Ne(d3) ? d3 = { start: d3.selectionStart, end: d3.selectionEnd } : (d3 = (d3.ownerDocument && d3.ownerDocument.defaultView || window).getSelection(), d3 = { anchorNode: d3.anchorNode, anchorOffset: d3.anchorOffset, focusNode: d3.focusNode, focusOffset: d3.focusOffset }), Se && Ie(Se, d3) || (Se = d3, d3 = oe(Re, "onSelect"), 0 < d3.length && (b4 = new td("onSelect", "select", null, b4, c), a3.push({ event: b4, listeners: d3 }), b4.target = Qe)));
      }
      function Ve(a3, b4) {
        var c = {};
        c[a3.toLowerCase()] = b4.toLowerCase();
        c["Webkit" + a3] = "webkit" + b4;
        c["Moz" + a3] = "moz" + b4;
        return c;
      }
      var We = { animationend: Ve("Animation", "AnimationEnd"), animationiteration: Ve("Animation", "AnimationIteration"), animationstart: Ve("Animation", "AnimationStart"), transitionend: Ve("Transition", "TransitionEnd") };
      var Xe = {};
      var Ye = {};
      ia && (Ye = document.createElement("div").style, "AnimationEvent" in window || (delete We.animationend.animation, delete We.animationiteration.animation, delete We.animationstart.animation), "TransitionEvent" in window || delete We.transitionend.transition);
      function Ze(a3) {
        if (Xe[a3])
          return Xe[a3];
        if (!We[a3])
          return a3;
        var b4 = We[a3], c;
        for (c in b4)
          if (b4.hasOwnProperty(c) && c in Ye)
            return Xe[a3] = b4[c];
        return a3;
      }
      var $e = Ze("animationend");
      var af = Ze("animationiteration");
      var bf = Ze("animationstart");
      var cf = Ze("transitionend");
      var df = new Map();
      var ef = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
      function ff(a3, b4) {
        df.set(a3, b4);
        fa(b4, [a3]);
      }
      for (gf = 0; gf < ef.length; gf++) {
        hf = ef[gf], jf = hf.toLowerCase(), kf = hf[0].toUpperCase() + hf.slice(1);
        ff(jf, "on" + kf);
      }
      var hf;
      var jf;
      var kf;
      var gf;
      ff($e, "onAnimationEnd");
      ff(af, "onAnimationIteration");
      ff(bf, "onAnimationStart");
      ff("dblclick", "onDoubleClick");
      ff("focusin", "onFocus");
      ff("focusout", "onBlur");
      ff(cf, "onTransitionEnd");
      ha("onMouseEnter", ["mouseout", "mouseover"]);
      ha("onMouseLeave", ["mouseout", "mouseover"]);
      ha("onPointerEnter", ["pointerout", "pointerover"]);
      ha("onPointerLeave", ["pointerout", "pointerover"]);
      fa("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
      fa("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
      fa("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
      fa("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
      fa("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
      fa("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
      var lf = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" ");
      var mf = new Set("cancel close invalid load scroll toggle".split(" ").concat(lf));
      function nf(a3, b4, c) {
        var d3 = a3.type || "unknown-event";
        a3.currentTarget = c;
        Ub(d3, b4, void 0, a3);
        a3.currentTarget = null;
      }
      function se2(a3, b4) {
        b4 = (b4 & 4) !== 0;
        for (var c = 0; c < a3.length; c++) {
          var d3 = a3[c], e8 = d3.event;
          d3 = d3.listeners;
          a: {
            var f3 = void 0;
            if (b4)
              for (var g2 = d3.length - 1; 0 <= g2; g2--) {
                var h4 = d3[g2], k = h4.instance, l5 = h4.currentTarget;
                h4 = h4.listener;
                if (k !== f3 && e8.isPropagationStopped())
                  break a;
                nf(e8, h4, l5);
                f3 = k;
              }
            else
              for (g2 = 0; g2 < d3.length; g2++) {
                h4 = d3[g2];
                k = h4.instance;
                l5 = h4.currentTarget;
                h4 = h4.listener;
                if (k !== f3 && e8.isPropagationStopped())
                  break a;
                nf(e8, h4, l5);
                f3 = k;
              }
          }
        }
        if (Qb)
          throw a3 = Rb, Qb = false, Rb = null, a3;
      }
      function D2(a3, b4) {
        var c = b4[of];
        c === void 0 && (c = b4[of] = new Set());
        var d3 = a3 + "__bubble";
        c.has(d3) || (pf(b4, a3, 2, false), c.add(d3));
      }
      function qf(a3, b4, c) {
        var d3 = 0;
        b4 && (d3 |= 4);
        pf(c, a3, d3, b4);
      }
      var rf = "_reactListening" + Math.random().toString(36).slice(2);
      function sf(a3) {
        if (!a3[rf]) {
          a3[rf] = true;
          da.forEach(function(b5) {
            b5 !== "selectionchange" && (mf.has(b5) || qf(b5, false, a3), qf(b5, true, a3));
          });
          var b4 = a3.nodeType === 9 ? a3 : a3.ownerDocument;
          b4 === null || b4[rf] || (b4[rf] = true, qf("selectionchange", false, b4));
        }
      }
      function pf(a3, b4, c, d3) {
        switch (jd(b4)) {
          case 1:
            var e8 = ed;
            break;
          case 4:
            e8 = gd;
            break;
          default:
            e8 = fd;
        }
        c = e8.bind(null, b4, c, a3);
        e8 = void 0;
        !Lb || b4 !== "touchstart" && b4 !== "touchmove" && b4 !== "wheel" || (e8 = true);
        d3 ? e8 !== void 0 ? a3.addEventListener(b4, c, { capture: true, passive: e8 }) : a3.addEventListener(b4, c, true) : e8 !== void 0 ? a3.addEventListener(b4, c, { passive: e8 }) : a3.addEventListener(b4, c, false);
      }
      function hd(a3, b4, c, d3, e8) {
        var f3 = d3;
        if ((b4 & 1) === 0 && (b4 & 2) === 0 && d3 !== null)
          a:
            for (; ; ) {
              if (d3 === null)
                return;
              var g2 = d3.tag;
              if (g2 === 3 || g2 === 4) {
                var h4 = d3.stateNode.containerInfo;
                if (h4 === e8 || h4.nodeType === 8 && h4.parentNode === e8)
                  break;
                if (g2 === 4)
                  for (g2 = d3.return; g2 !== null; ) {
                    var k = g2.tag;
                    if (k === 3 || k === 4) {
                      if (k = g2.stateNode.containerInfo, k === e8 || k.nodeType === 8 && k.parentNode === e8)
                        return;
                    }
                    g2 = g2.return;
                  }
                for (; h4 !== null; ) {
                  g2 = Wc(h4);
                  if (g2 === null)
                    return;
                  k = g2.tag;
                  if (k === 5 || k === 6) {
                    d3 = f3 = g2;
                    continue a;
                  }
                  h4 = h4.parentNode;
                }
              }
              d3 = d3.return;
            }
        Jb(function() {
          var d4 = f3, e9 = xb(c), g3 = [];
          a: {
            var h5 = df.get(a3);
            if (h5 !== void 0) {
              var k2 = td, n3 = a3;
              switch (a3) {
                case "keypress":
                  if (od(c) === 0)
                    break a;
                case "keydown":
                case "keyup":
                  k2 = Rd;
                  break;
                case "focusin":
                  n3 = "focus";
                  k2 = Fd;
                  break;
                case "focusout":
                  n3 = "blur";
                  k2 = Fd;
                  break;
                case "beforeblur":
                case "afterblur":
                  k2 = Fd;
                  break;
                case "click":
                  if (c.button === 2)
                    break a;
                case "auxclick":
                case "dblclick":
                case "mousedown":
                case "mousemove":
                case "mouseup":
                case "mouseout":
                case "mouseover":
                case "contextmenu":
                  k2 = Bd;
                  break;
                case "drag":
                case "dragend":
                case "dragenter":
                case "dragexit":
                case "dragleave":
                case "dragover":
                case "dragstart":
                case "drop":
                  k2 = Dd;
                  break;
                case "touchcancel":
                case "touchend":
                case "touchmove":
                case "touchstart":
                  k2 = Vd;
                  break;
                case $e:
                case af:
                case bf:
                  k2 = Hd;
                  break;
                case cf:
                  k2 = Xd;
                  break;
                case "scroll":
                  k2 = vd;
                  break;
                case "wheel":
                  k2 = Zd;
                  break;
                case "copy":
                case "cut":
                case "paste":
                  k2 = Jd;
                  break;
                case "gotpointercapture":
                case "lostpointercapture":
                case "pointercancel":
                case "pointerdown":
                case "pointermove":
                case "pointerout":
                case "pointerover":
                case "pointerup":
                  k2 = Td;
              }
              var t6 = (b4 & 4) !== 0, J = !t6 && a3 === "scroll", x3 = t6 ? h5 !== null ? h5 + "Capture" : null : h5;
              t6 = [];
              for (var w3 = d4, u3; w3 !== null; ) {
                u3 = w3;
                var F = u3.stateNode;
                u3.tag === 5 && F !== null && (u3 = F, x3 !== null && (F = Kb(w3, x3), F != null && t6.push(tf(w3, F, u3))));
                if (J)
                  break;
                w3 = w3.return;
              }
              0 < t6.length && (h5 = new k2(h5, n3, null, c, e9), g3.push({ event: h5, listeners: t6 }));
            }
          }
          if ((b4 & 7) === 0) {
            a: {
              h5 = a3 === "mouseover" || a3 === "pointerover";
              k2 = a3 === "mouseout" || a3 === "pointerout";
              if (h5 && c !== wb && (n3 = c.relatedTarget || c.fromElement) && (Wc(n3) || n3[uf]))
                break a;
              if (k2 || h5) {
                h5 = e9.window === e9 ? e9 : (h5 = e9.ownerDocument) ? h5.defaultView || h5.parentWindow : window;
                if (k2) {
                  if (n3 = c.relatedTarget || c.toElement, k2 = d4, n3 = n3 ? Wc(n3) : null, n3 !== null && (J = Vb(n3), n3 !== J || n3.tag !== 5 && n3.tag !== 6))
                    n3 = null;
                } else
                  k2 = null, n3 = d4;
                if (k2 !== n3) {
                  t6 = Bd;
                  F = "onMouseLeave";
                  x3 = "onMouseEnter";
                  w3 = "mouse";
                  if (a3 === "pointerout" || a3 === "pointerover")
                    t6 = Td, F = "onPointerLeave", x3 = "onPointerEnter", w3 = "pointer";
                  J = k2 == null ? h5 : ue2(k2);
                  u3 = n3 == null ? h5 : ue2(n3);
                  h5 = new t6(F, w3 + "leave", k2, c, e9);
                  h5.target = J;
                  h5.relatedTarget = u3;
                  F = null;
                  Wc(e9) === d4 && (t6 = new t6(x3, w3 + "enter", n3, c, e9), t6.target = u3, t6.relatedTarget = J, F = t6);
                  J = F;
                  if (k2 && n3)
                    b: {
                      t6 = k2;
                      x3 = n3;
                      w3 = 0;
                      for (u3 = t6; u3; u3 = vf(u3))
                        w3++;
                      u3 = 0;
                      for (F = x3; F; F = vf(F))
                        u3++;
                      for (; 0 < w3 - u3; )
                        t6 = vf(t6), w3--;
                      for (; 0 < u3 - w3; )
                        x3 = vf(x3), u3--;
                      for (; w3--; ) {
                        if (t6 === x3 || x3 !== null && t6 === x3.alternate)
                          break b;
                        t6 = vf(t6);
                        x3 = vf(x3);
                      }
                      t6 = null;
                    }
                  else
                    t6 = null;
                  k2 !== null && wf(g3, h5, k2, t6, false);
                  n3 !== null && J !== null && wf(g3, J, n3, t6, true);
                }
              }
            }
            a: {
              h5 = d4 ? ue2(d4) : window;
              k2 = h5.nodeName && h5.nodeName.toLowerCase();
              if (k2 === "select" || k2 === "input" && h5.type === "file")
                var na = ve;
              else if (me2(h5))
                if (we)
                  na = Fe;
                else {
                  na = De;
                  var xa = Ce;
                }
              else
                (k2 = h5.nodeName) && k2.toLowerCase() === "input" && (h5.type === "checkbox" || h5.type === "radio") && (na = Ee);
              if (na && (na = na(a3, d4))) {
                ne(g3, na, c, e9);
                break a;
              }
              xa && xa(a3, h5, d4);
              a3 === "focusout" && (xa = h5._wrapperState) && xa.controlled && h5.type === "number" && cb(h5, "number", h5.value);
            }
            xa = d4 ? ue2(d4) : window;
            switch (a3) {
              case "focusin":
                if (me2(xa) || xa.contentEditable === "true")
                  Qe = xa, Re = d4, Se = null;
                break;
              case "focusout":
                Se = Re = Qe = null;
                break;
              case "mousedown":
                Te = true;
                break;
              case "contextmenu":
              case "mouseup":
              case "dragend":
                Te = false;
                Ue(g3, c, e9);
                break;
              case "selectionchange":
                if (Pe)
                  break;
              case "keydown":
              case "keyup":
                Ue(g3, c, e9);
            }
            var $a;
            if (ae2)
              b: {
                switch (a3) {
                  case "compositionstart":
                    var ba = "onCompositionStart";
                    break b;
                  case "compositionend":
                    ba = "onCompositionEnd";
                    break b;
                  case "compositionupdate":
                    ba = "onCompositionUpdate";
                    break b;
                }
                ba = void 0;
              }
            else
              ie2 ? ge2(a3, c) && (ba = "onCompositionEnd") : a3 === "keydown" && c.keyCode === 229 && (ba = "onCompositionStart");
            ba && (de2 && c.locale !== "ko" && (ie2 || ba !== "onCompositionStart" ? ba === "onCompositionEnd" && ie2 && ($a = nd()) : (kd = e9, ld = "value" in kd ? kd.value : kd.textContent, ie2 = true)), xa = oe(d4, ba), 0 < xa.length && (ba = new Ld(ba, a3, null, c, e9), g3.push({ event: ba, listeners: xa }), $a ? ba.data = $a : ($a = he2(c), $a !== null && (ba.data = $a))));
            if ($a = ce2 ? je(a3, c) : ke(a3, c))
              d4 = oe(d4, "onBeforeInput"), 0 < d4.length && (e9 = new Ld("onBeforeInput", "beforeinput", null, c, e9), g3.push({ event: e9, listeners: d4 }), e9.data = $a);
          }
          se2(g3, b4);
        });
      }
      function tf(a3, b4, c) {
        return { instance: a3, listener: b4, currentTarget: c };
      }
      function oe(a3, b4) {
        for (var c = b4 + "Capture", d3 = []; a3 !== null; ) {
          var e8 = a3, f3 = e8.stateNode;
          e8.tag === 5 && f3 !== null && (e8 = f3, f3 = Kb(a3, c), f3 != null && d3.unshift(tf(a3, f3, e8)), f3 = Kb(a3, b4), f3 != null && d3.push(tf(a3, f3, e8)));
          a3 = a3.return;
        }
        return d3;
      }
      function vf(a3) {
        if (a3 === null)
          return null;
        do
          a3 = a3.return;
        while (a3 && a3.tag !== 5);
        return a3 ? a3 : null;
      }
      function wf(a3, b4, c, d3, e8) {
        for (var f3 = b4._reactName, g2 = []; c !== null && c !== d3; ) {
          var h4 = c, k = h4.alternate, l5 = h4.stateNode;
          if (k !== null && k === d3)
            break;
          h4.tag === 5 && l5 !== null && (h4 = l5, e8 ? (k = Kb(c, f3), k != null && g2.unshift(tf(c, k, h4))) : e8 || (k = Kb(c, f3), k != null && g2.push(tf(c, k, h4))));
          c = c.return;
        }
        g2.length !== 0 && a3.push({ event: b4, listeners: g2 });
      }
      var xf = /\r\n?/g;
      var yf = /\u0000|\uFFFD/g;
      function zf(a3) {
        return (typeof a3 === "string" ? a3 : "" + a3).replace(xf, "\n").replace(yf, "");
      }
      function Af(a3, b4, c) {
        b4 = zf(b4);
        if (zf(a3) !== b4 && c)
          throw Error(p3(425));
      }
      function Bf() {
      }
      var Cf = null;
      var Df = null;
      function Ef(a3, b4) {
        return a3 === "textarea" || a3 === "noscript" || typeof b4.children === "string" || typeof b4.children === "number" || typeof b4.dangerouslySetInnerHTML === "object" && b4.dangerouslySetInnerHTML !== null && b4.dangerouslySetInnerHTML.__html != null;
      }
      var Ff = typeof setTimeout === "function" ? setTimeout : void 0;
      var Gf = typeof clearTimeout === "function" ? clearTimeout : void 0;
      var Hf = typeof Promise === "function" ? Promise : void 0;
      var Jf = typeof queueMicrotask === "function" ? queueMicrotask : typeof Hf !== "undefined" ? function(a3) {
        return Hf.resolve(null).then(a3).catch(If);
      } : Ff;
      function If(a3) {
        setTimeout(function() {
          throw a3;
        });
      }
      function Kf(a3, b4) {
        var c = b4, d3 = 0;
        do {
          var e8 = c.nextSibling;
          a3.removeChild(c);
          if (e8 && e8.nodeType === 8)
            if (c = e8.data, c === "/$") {
              if (d3 === 0) {
                a3.removeChild(e8);
                bd(b4);
                return;
              }
              d3--;
            } else
              c !== "$" && c !== "$?" && c !== "$!" || d3++;
          c = e8;
        } while (c);
        bd(b4);
      }
      function Lf(a3) {
        for (; a3 != null; a3 = a3.nextSibling) {
          var b4 = a3.nodeType;
          if (b4 === 1 || b4 === 3)
            break;
          if (b4 === 8) {
            b4 = a3.data;
            if (b4 === "$" || b4 === "$!" || b4 === "$?")
              break;
            if (b4 === "/$")
              return null;
          }
        }
        return a3;
      }
      function Mf(a3) {
        a3 = a3.previousSibling;
        for (var b4 = 0; a3; ) {
          if (a3.nodeType === 8) {
            var c = a3.data;
            if (c === "$" || c === "$!" || c === "$?") {
              if (b4 === 0)
                return a3;
              b4--;
            } else
              c === "/$" && b4++;
          }
          a3 = a3.previousSibling;
        }
        return null;
      }
      var Nf = Math.random().toString(36).slice(2);
      var Of = "__reactFiber$" + Nf;
      var Pf = "__reactProps$" + Nf;
      var uf = "__reactContainer$" + Nf;
      var of = "__reactEvents$" + Nf;
      var Qf = "__reactListeners$" + Nf;
      var Rf = "__reactHandles$" + Nf;
      function Wc(a3) {
        var b4 = a3[Of];
        if (b4)
          return b4;
        for (var c = a3.parentNode; c; ) {
          if (b4 = c[uf] || c[Of]) {
            c = b4.alternate;
            if (b4.child !== null || c !== null && c.child !== null)
              for (a3 = Mf(a3); a3 !== null; ) {
                if (c = a3[Of])
                  return c;
                a3 = Mf(a3);
              }
            return b4;
          }
          a3 = c;
          c = a3.parentNode;
        }
        return null;
      }
      function Cb(a3) {
        a3 = a3[Of] || a3[uf];
        return !a3 || a3.tag !== 5 && a3.tag !== 6 && a3.tag !== 13 && a3.tag !== 3 ? null : a3;
      }
      function ue2(a3) {
        if (a3.tag === 5 || a3.tag === 6)
          return a3.stateNode;
        throw Error(p3(33));
      }
      function Db(a3) {
        return a3[Pf] || null;
      }
      var Sf = [];
      var Tf = -1;
      function Uf(a3) {
        return { current: a3 };
      }
      function E2(a3) {
        0 > Tf || (a3.current = Sf[Tf], Sf[Tf] = null, Tf--);
      }
      function G2(a3, b4) {
        Tf++;
        Sf[Tf] = a3.current;
        a3.current = b4;
      }
      var Vf = {};
      var H = Uf(Vf);
      var Wf = Uf(false);
      var Xf = Vf;
      function Yf(a3, b4) {
        var c = a3.type.contextTypes;
        if (!c)
          return Vf;
        var d3 = a3.stateNode;
        if (d3 && d3.__reactInternalMemoizedUnmaskedChildContext === b4)
          return d3.__reactInternalMemoizedMaskedChildContext;
        var e8 = {}, f3;
        for (f3 in c)
          e8[f3] = b4[f3];
        d3 && (a3 = a3.stateNode, a3.__reactInternalMemoizedUnmaskedChildContext = b4, a3.__reactInternalMemoizedMaskedChildContext = e8);
        return e8;
      }
      function Zf(a3) {
        a3 = a3.childContextTypes;
        return a3 !== null && a3 !== void 0;
      }
      function $f() {
        E2(Wf);
        E2(H);
      }
      function ag(a3, b4, c) {
        if (H.current !== Vf)
          throw Error(p3(168));
        G2(H, b4);
        G2(Wf, c);
      }
      function bg(a3, b4, c) {
        var d3 = a3.stateNode;
        b4 = b4.childContextTypes;
        if (typeof d3.getChildContext !== "function")
          return c;
        d3 = d3.getChildContext();
        for (var e8 in d3)
          if (!(e8 in b4))
            throw Error(p3(108, Ra(a3) || "Unknown", e8));
        return A2({}, c, d3);
      }
      function cg(a3) {
        a3 = (a3 = a3.stateNode) && a3.__reactInternalMemoizedMergedChildContext || Vf;
        Xf = H.current;
        G2(H, a3);
        G2(Wf, Wf.current);
        return true;
      }
      function dg(a3, b4, c) {
        var d3 = a3.stateNode;
        if (!d3)
          throw Error(p3(169));
        c ? (a3 = bg(a3, b4, Xf), d3.__reactInternalMemoizedMergedChildContext = a3, E2(Wf), E2(H), G2(H, a3)) : E2(Wf);
        G2(Wf, c);
      }
      var eg = null;
      var fg = false;
      var gg = false;
      function hg(a3) {
        eg === null ? eg = [a3] : eg.push(a3);
      }
      function ig(a3) {
        fg = true;
        hg(a3);
      }
      function jg() {
        if (!gg && eg !== null) {
          gg = true;
          var a3 = 0, b4 = C2;
          try {
            var c = eg;
            for (C2 = 1; a3 < c.length; a3++) {
              var d3 = c[a3];
              do
                d3 = d3(true);
              while (d3 !== null);
            }
            eg = null;
            fg = false;
          } catch (e8) {
            throw eg !== null && (eg = eg.slice(a3 + 1)), ac(fc, jg), e8;
          } finally {
            C2 = b4, gg = false;
          }
        }
        return null;
      }
      var kg = [];
      var lg = 0;
      var mg = null;
      var ng = 0;
      var og = [];
      var pg = 0;
      var qg = null;
      var rg = 1;
      var sg = "";
      function tg(a3, b4) {
        kg[lg++] = ng;
        kg[lg++] = mg;
        mg = a3;
        ng = b4;
      }
      function ug(a3, b4, c) {
        og[pg++] = rg;
        og[pg++] = sg;
        og[pg++] = qg;
        qg = a3;
        var d3 = rg;
        a3 = sg;
        var e8 = 32 - oc(d3) - 1;
        d3 &= ~(1 << e8);
        c += 1;
        var f3 = 32 - oc(b4) + e8;
        if (30 < f3) {
          var g2 = e8 - e8 % 5;
          f3 = (d3 & (1 << g2) - 1).toString(32);
          d3 >>= g2;
          e8 -= g2;
          rg = 1 << 32 - oc(b4) + e8 | c << e8 | d3;
          sg = f3 + a3;
        } else
          rg = 1 << f3 | c << e8 | d3, sg = a3;
      }
      function vg(a3) {
        a3.return !== null && (tg(a3, 1), ug(a3, 1, 0));
      }
      function wg(a3) {
        for (; a3 === mg; )
          mg = kg[--lg], kg[lg] = null, ng = kg[--lg], kg[lg] = null;
        for (; a3 === qg; )
          qg = og[--pg], og[pg] = null, sg = og[--pg], og[pg] = null, rg = og[--pg], og[pg] = null;
      }
      var xg = null;
      var yg = null;
      var I2 = false;
      var zg = null;
      function Ag(a3, b4) {
        var c = Bg(5, null, null, 0);
        c.elementType = "DELETED";
        c.stateNode = b4;
        c.return = a3;
        b4 = a3.deletions;
        b4 === null ? (a3.deletions = [c], a3.flags |= 16) : b4.push(c);
      }
      function Cg(a3, b4) {
        switch (a3.tag) {
          case 5:
            var c = a3.type;
            b4 = b4.nodeType !== 1 || c.toLowerCase() !== b4.nodeName.toLowerCase() ? null : b4;
            return b4 !== null ? (a3.stateNode = b4, xg = a3, yg = Lf(b4.firstChild), true) : false;
          case 6:
            return b4 = a3.pendingProps === "" || b4.nodeType !== 3 ? null : b4, b4 !== null ? (a3.stateNode = b4, xg = a3, yg = null, true) : false;
          case 13:
            return b4 = b4.nodeType !== 8 ? null : b4, b4 !== null ? (c = qg !== null ? { id: rg, overflow: sg } : null, a3.memoizedState = { dehydrated: b4, treeContext: c, retryLane: 1073741824 }, c = Bg(18, null, null, 0), c.stateNode = b4, c.return = a3, a3.child = c, xg = a3, yg = null, true) : false;
          default:
            return false;
        }
      }
      function Dg(a3) {
        return (a3.mode & 1) !== 0 && (a3.flags & 128) === 0;
      }
      function Eg(a3) {
        if (I2) {
          var b4 = yg;
          if (b4) {
            var c = b4;
            if (!Cg(a3, b4)) {
              if (Dg(a3))
                throw Error(p3(418));
              b4 = Lf(c.nextSibling);
              var d3 = xg;
              b4 && Cg(a3, b4) ? Ag(d3, c) : (a3.flags = a3.flags & -4097 | 2, I2 = false, xg = a3);
            }
          } else {
            if (Dg(a3))
              throw Error(p3(418));
            a3.flags = a3.flags & -4097 | 2;
            I2 = false;
            xg = a3;
          }
        }
      }
      function Fg(a3) {
        for (a3 = a3.return; a3 !== null && a3.tag !== 5 && a3.tag !== 3 && a3.tag !== 13; )
          a3 = a3.return;
        xg = a3;
      }
      function Gg(a3) {
        if (a3 !== xg)
          return false;
        if (!I2)
          return Fg(a3), I2 = true, false;
        var b4;
        (b4 = a3.tag !== 3) && !(b4 = a3.tag !== 5) && (b4 = a3.type, b4 = b4 !== "head" && b4 !== "body" && !Ef(a3.type, a3.memoizedProps));
        if (b4 && (b4 = yg)) {
          if (Dg(a3))
            throw Hg(), Error(p3(418));
          for (; b4; )
            Ag(a3, b4), b4 = Lf(b4.nextSibling);
        }
        Fg(a3);
        if (a3.tag === 13) {
          a3 = a3.memoizedState;
          a3 = a3 !== null ? a3.dehydrated : null;
          if (!a3)
            throw Error(p3(317));
          a: {
            a3 = a3.nextSibling;
            for (b4 = 0; a3; ) {
              if (a3.nodeType === 8) {
                var c = a3.data;
                if (c === "/$") {
                  if (b4 === 0) {
                    yg = Lf(a3.nextSibling);
                    break a;
                  }
                  b4--;
                } else
                  c !== "$" && c !== "$!" && c !== "$?" || b4++;
              }
              a3 = a3.nextSibling;
            }
            yg = null;
          }
        } else
          yg = xg ? Lf(a3.stateNode.nextSibling) : null;
        return true;
      }
      function Hg() {
        for (var a3 = yg; a3; )
          a3 = Lf(a3.nextSibling);
      }
      function Ig() {
        yg = xg = null;
        I2 = false;
      }
      function Jg(a3) {
        zg === null ? zg = [a3] : zg.push(a3);
      }
      var Kg = ua.ReactCurrentBatchConfig;
      function Lg(a3, b4, c) {
        a3 = c.ref;
        if (a3 !== null && typeof a3 !== "function" && typeof a3 !== "object") {
          if (c._owner) {
            c = c._owner;
            if (c) {
              if (c.tag !== 1)
                throw Error(p3(309));
              var d3 = c.stateNode;
            }
            if (!d3)
              throw Error(p3(147, a3));
            var e8 = d3, f3 = "" + a3;
            if (b4 !== null && b4.ref !== null && typeof b4.ref === "function" && b4.ref._stringRef === f3)
              return b4.ref;
            b4 = function(a4) {
              var b5 = e8.refs;
              a4 === null ? delete b5[f3] : b5[f3] = a4;
            };
            b4._stringRef = f3;
            return b4;
          }
          if (typeof a3 !== "string")
            throw Error(p3(284));
          if (!c._owner)
            throw Error(p3(290, a3));
        }
        return a3;
      }
      function Mg(a3, b4) {
        a3 = Object.prototype.toString.call(b4);
        throw Error(p3(31, a3 === "[object Object]" ? "object with keys {" + Object.keys(b4).join(", ") + "}" : a3));
      }
      function Ng(a3) {
        var b4 = a3._init;
        return b4(a3._payload);
      }
      function Og(a3) {
        function b4(b5, c2) {
          if (a3) {
            var d4 = b5.deletions;
            d4 === null ? (b5.deletions = [c2], b5.flags |= 16) : d4.push(c2);
          }
        }
        function c(c2, d4) {
          if (!a3)
            return null;
          for (; d4 !== null; )
            b4(c2, d4), d4 = d4.sibling;
          return null;
        }
        function d3(a4, b5) {
          for (a4 = new Map(); b5 !== null; )
            b5.key !== null ? a4.set(b5.key, b5) : a4.set(b5.index, b5), b5 = b5.sibling;
          return a4;
        }
        function e8(a4, b5) {
          a4 = Pg(a4, b5);
          a4.index = 0;
          a4.sibling = null;
          return a4;
        }
        function f3(b5, c2, d4) {
          b5.index = d4;
          if (!a3)
            return b5.flags |= 1048576, c2;
          d4 = b5.alternate;
          if (d4 !== null)
            return d4 = d4.index, d4 < c2 ? (b5.flags |= 2, c2) : d4;
          b5.flags |= 2;
          return c2;
        }
        function g2(b5) {
          a3 && b5.alternate === null && (b5.flags |= 2);
          return b5;
        }
        function h4(a4, b5, c2, d4) {
          if (b5 === null || b5.tag !== 6)
            return b5 = Qg(c2, a4.mode, d4), b5.return = a4, b5;
          b5 = e8(b5, c2);
          b5.return = a4;
          return b5;
        }
        function k(a4, b5, c2, d4) {
          var f4 = c2.type;
          if (f4 === ya)
            return m4(a4, b5, c2.props.children, d4, c2.key);
          if (b5 !== null && (b5.elementType === f4 || typeof f4 === "object" && f4 !== null && f4.$$typeof === Ha && Ng(f4) === b5.type))
            return d4 = e8(b5, c2.props), d4.ref = Lg(a4, b5, c2), d4.return = a4, d4;
          d4 = Rg(c2.type, c2.key, c2.props, null, a4.mode, d4);
          d4.ref = Lg(a4, b5, c2);
          d4.return = a4;
          return d4;
        }
        function l5(a4, b5, c2, d4) {
          if (b5 === null || b5.tag !== 4 || b5.stateNode.containerInfo !== c2.containerInfo || b5.stateNode.implementation !== c2.implementation)
            return b5 = Sg(c2, a4.mode, d4), b5.return = a4, b5;
          b5 = e8(b5, c2.children || []);
          b5.return = a4;
          return b5;
        }
        function m4(a4, b5, c2, d4, f4) {
          if (b5 === null || b5.tag !== 7)
            return b5 = Tg(c2, a4.mode, d4, f4), b5.return = a4, b5;
          b5 = e8(b5, c2);
          b5.return = a4;
          return b5;
        }
        function q(a4, b5, c2) {
          if (typeof b5 === "string" && b5 !== "" || typeof b5 === "number")
            return b5 = Qg("" + b5, a4.mode, c2), b5.return = a4, b5;
          if (typeof b5 === "object" && b5 !== null) {
            switch (b5.$$typeof) {
              case va:
                return c2 = Rg(b5.type, b5.key, b5.props, null, a4.mode, c2), c2.ref = Lg(a4, null, b5), c2.return = a4, c2;
              case wa:
                return b5 = Sg(b5, a4.mode, c2), b5.return = a4, b5;
              case Ha:
                var d4 = b5._init;
                return q(a4, d4(b5._payload), c2);
            }
            if (eb(b5) || Ka(b5))
              return b5 = Tg(b5, a4.mode, c2, null), b5.return = a4, b5;
            Mg(a4, b5);
          }
          return null;
        }
        function r4(a4, b5, c2, d4) {
          var e9 = b5 !== null ? b5.key : null;
          if (typeof c2 === "string" && c2 !== "" || typeof c2 === "number")
            return e9 !== null ? null : h4(a4, b5, "" + c2, d4);
          if (typeof c2 === "object" && c2 !== null) {
            switch (c2.$$typeof) {
              case va:
                return c2.key === e9 ? k(a4, b5, c2, d4) : null;
              case wa:
                return c2.key === e9 ? l5(a4, b5, c2, d4) : null;
              case Ha:
                return e9 = c2._init, r4(a4, b5, e9(c2._payload), d4);
            }
            if (eb(c2) || Ka(c2))
              return e9 !== null ? null : m4(a4, b5, c2, d4, null);
            Mg(a4, c2);
          }
          return null;
        }
        function y2(a4, b5, c2, d4, e9) {
          if (typeof d4 === "string" && d4 !== "" || typeof d4 === "number")
            return a4 = a4.get(c2) || null, h4(b5, a4, "" + d4, e9);
          if (typeof d4 === "object" && d4 !== null) {
            switch (d4.$$typeof) {
              case va:
                return a4 = a4.get(d4.key === null ? c2 : d4.key) || null, k(b5, a4, d4, e9);
              case wa:
                return a4 = a4.get(d4.key === null ? c2 : d4.key) || null, l5(b5, a4, d4, e9);
              case Ha:
                var f4 = d4._init;
                return y2(a4, b5, c2, f4(d4._payload), e9);
            }
            if (eb(d4) || Ka(d4))
              return a4 = a4.get(c2) || null, m4(b5, a4, d4, e9, null);
            Mg(b5, d4);
          }
          return null;
        }
        function n3(e9, g3, h5, k2) {
          for (var l6 = null, m5 = null, u3 = g3, w3 = g3 = 0, x3 = null; u3 !== null && w3 < h5.length; w3++) {
            u3.index > w3 ? (x3 = u3, u3 = null) : x3 = u3.sibling;
            var n4 = r4(e9, u3, h5[w3], k2);
            if (n4 === null) {
              u3 === null && (u3 = x3);
              break;
            }
            a3 && u3 && n4.alternate === null && b4(e9, u3);
            g3 = f3(n4, g3, w3);
            m5 === null ? l6 = n4 : m5.sibling = n4;
            m5 = n4;
            u3 = x3;
          }
          if (w3 === h5.length)
            return c(e9, u3), I2 && tg(e9, w3), l6;
          if (u3 === null) {
            for (; w3 < h5.length; w3++)
              u3 = q(e9, h5[w3], k2), u3 !== null && (g3 = f3(u3, g3, w3), m5 === null ? l6 = u3 : m5.sibling = u3, m5 = u3);
            I2 && tg(e9, w3);
            return l6;
          }
          for (u3 = d3(e9, u3); w3 < h5.length; w3++)
            x3 = y2(u3, e9, w3, h5[w3], k2), x3 !== null && (a3 && x3.alternate !== null && u3.delete(x3.key === null ? w3 : x3.key), g3 = f3(x3, g3, w3), m5 === null ? l6 = x3 : m5.sibling = x3, m5 = x3);
          a3 && u3.forEach(function(a4) {
            return b4(e9, a4);
          });
          I2 && tg(e9, w3);
          return l6;
        }
        function t6(e9, g3, h5, k2) {
          var l6 = Ka(h5);
          if (typeof l6 !== "function")
            throw Error(p3(150));
          h5 = l6.call(h5);
          if (h5 == null)
            throw Error(p3(151));
          for (var u3 = l6 = null, m5 = g3, w3 = g3 = 0, x3 = null, n4 = h5.next(); m5 !== null && !n4.done; w3++, n4 = h5.next()) {
            m5.index > w3 ? (x3 = m5, m5 = null) : x3 = m5.sibling;
            var t7 = r4(e9, m5, n4.value, k2);
            if (t7 === null) {
              m5 === null && (m5 = x3);
              break;
            }
            a3 && m5 && t7.alternate === null && b4(e9, m5);
            g3 = f3(t7, g3, w3);
            u3 === null ? l6 = t7 : u3.sibling = t7;
            u3 = t7;
            m5 = x3;
          }
          if (n4.done)
            return c(e9, m5), I2 && tg(e9, w3), l6;
          if (m5 === null) {
            for (; !n4.done; w3++, n4 = h5.next())
              n4 = q(e9, n4.value, k2), n4 !== null && (g3 = f3(n4, g3, w3), u3 === null ? l6 = n4 : u3.sibling = n4, u3 = n4);
            I2 && tg(e9, w3);
            return l6;
          }
          for (m5 = d3(e9, m5); !n4.done; w3++, n4 = h5.next())
            n4 = y2(m5, e9, w3, n4.value, k2), n4 !== null && (a3 && n4.alternate !== null && m5.delete(n4.key === null ? w3 : n4.key), g3 = f3(n4, g3, w3), u3 === null ? l6 = n4 : u3.sibling = n4, u3 = n4);
          a3 && m5.forEach(function(a4) {
            return b4(e9, a4);
          });
          I2 && tg(e9, w3);
          return l6;
        }
        function J(a4, d4, f4, h5) {
          typeof f4 === "object" && f4 !== null && f4.type === ya && f4.key === null && (f4 = f4.props.children);
          if (typeof f4 === "object" && f4 !== null) {
            switch (f4.$$typeof) {
              case va:
                a: {
                  for (var k2 = f4.key, l6 = d4; l6 !== null; ) {
                    if (l6.key === k2) {
                      k2 = f4.type;
                      if (k2 === ya) {
                        if (l6.tag === 7) {
                          c(a4, l6.sibling);
                          d4 = e8(l6, f4.props.children);
                          d4.return = a4;
                          a4 = d4;
                          break a;
                        }
                      } else if (l6.elementType === k2 || typeof k2 === "object" && k2 !== null && k2.$$typeof === Ha && Ng(k2) === l6.type) {
                        c(a4, l6.sibling);
                        d4 = e8(l6, f4.props);
                        d4.ref = Lg(a4, l6, f4);
                        d4.return = a4;
                        a4 = d4;
                        break a;
                      }
                      c(a4, l6);
                      break;
                    } else
                      b4(a4, l6);
                    l6 = l6.sibling;
                  }
                  f4.type === ya ? (d4 = Tg(f4.props.children, a4.mode, h5, f4.key), d4.return = a4, a4 = d4) : (h5 = Rg(f4.type, f4.key, f4.props, null, a4.mode, h5), h5.ref = Lg(a4, d4, f4), h5.return = a4, a4 = h5);
                }
                return g2(a4);
              case wa:
                a: {
                  for (l6 = f4.key; d4 !== null; ) {
                    if (d4.key === l6)
                      if (d4.tag === 4 && d4.stateNode.containerInfo === f4.containerInfo && d4.stateNode.implementation === f4.implementation) {
                        c(a4, d4.sibling);
                        d4 = e8(d4, f4.children || []);
                        d4.return = a4;
                        a4 = d4;
                        break a;
                      } else {
                        c(a4, d4);
                        break;
                      }
                    else
                      b4(a4, d4);
                    d4 = d4.sibling;
                  }
                  d4 = Sg(f4, a4.mode, h5);
                  d4.return = a4;
                  a4 = d4;
                }
                return g2(a4);
              case Ha:
                return l6 = f4._init, J(a4, d4, l6(f4._payload), h5);
            }
            if (eb(f4))
              return n3(a4, d4, f4, h5);
            if (Ka(f4))
              return t6(a4, d4, f4, h5);
            Mg(a4, f4);
          }
          return typeof f4 === "string" && f4 !== "" || typeof f4 === "number" ? (f4 = "" + f4, d4 !== null && d4.tag === 6 ? (c(a4, d4.sibling), d4 = e8(d4, f4), d4.return = a4, a4 = d4) : (c(a4, d4), d4 = Qg(f4, a4.mode, h5), d4.return = a4, a4 = d4), g2(a4)) : c(a4, d4);
        }
        return J;
      }
      var Ug = Og(true);
      var Vg = Og(false);
      var Wg = Uf(null);
      var Xg = null;
      var Yg = null;
      var Zg = null;
      function $g() {
        Zg = Yg = Xg = null;
      }
      function ah(a3) {
        var b4 = Wg.current;
        E2(Wg);
        a3._currentValue = b4;
      }
      function bh(a3, b4, c) {
        for (; a3 !== null; ) {
          var d3 = a3.alternate;
          (a3.childLanes & b4) !== b4 ? (a3.childLanes |= b4, d3 !== null && (d3.childLanes |= b4)) : d3 !== null && (d3.childLanes & b4) !== b4 && (d3.childLanes |= b4);
          if (a3 === c)
            break;
          a3 = a3.return;
        }
      }
      function ch(a3, b4) {
        Xg = a3;
        Zg = Yg = null;
        a3 = a3.dependencies;
        a3 !== null && a3.firstContext !== null && ((a3.lanes & b4) !== 0 && (dh = true), a3.firstContext = null);
      }
      function eh(a3) {
        var b4 = a3._currentValue;
        if (Zg !== a3)
          if (a3 = { context: a3, memoizedValue: b4, next: null }, Yg === null) {
            if (Xg === null)
              throw Error(p3(308));
            Yg = a3;
            Xg.dependencies = { lanes: 0, firstContext: a3 };
          } else
            Yg = Yg.next = a3;
        return b4;
      }
      var fh = null;
      function gh(a3) {
        fh === null ? fh = [a3] : fh.push(a3);
      }
      function hh(a3, b4, c, d3) {
        var e8 = b4.interleaved;
        e8 === null ? (c.next = c, gh(b4)) : (c.next = e8.next, e8.next = c);
        b4.interleaved = c;
        return ih(a3, d3);
      }
      function ih(a3, b4) {
        a3.lanes |= b4;
        var c = a3.alternate;
        c !== null && (c.lanes |= b4);
        c = a3;
        for (a3 = a3.return; a3 !== null; )
          a3.childLanes |= b4, c = a3.alternate, c !== null && (c.childLanes |= b4), c = a3, a3 = a3.return;
        return c.tag === 3 ? c.stateNode : null;
      }
      var jh = false;
      function kh(a3) {
        a3.updateQueue = { baseState: a3.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
      }
      function lh(a3, b4) {
        a3 = a3.updateQueue;
        b4.updateQueue === a3 && (b4.updateQueue = { baseState: a3.baseState, firstBaseUpdate: a3.firstBaseUpdate, lastBaseUpdate: a3.lastBaseUpdate, shared: a3.shared, effects: a3.effects });
      }
      function mh(a3, b4) {
        return { eventTime: a3, lane: b4, tag: 0, payload: null, callback: null, next: null };
      }
      function nh(a3, b4, c) {
        var d3 = a3.updateQueue;
        if (d3 === null)
          return null;
        d3 = d3.shared;
        if ((K3 & 2) !== 0) {
          var e8 = d3.pending;
          e8 === null ? b4.next = b4 : (b4.next = e8.next, e8.next = b4);
          d3.pending = b4;
          return ih(a3, c);
        }
        e8 = d3.interleaved;
        e8 === null ? (b4.next = b4, gh(d3)) : (b4.next = e8.next, e8.next = b4);
        d3.interleaved = b4;
        return ih(a3, c);
      }
      function oh(a3, b4, c) {
        b4 = b4.updateQueue;
        if (b4 !== null && (b4 = b4.shared, (c & 4194240) !== 0)) {
          var d3 = b4.lanes;
          d3 &= a3.pendingLanes;
          c |= d3;
          b4.lanes = c;
          Cc(a3, c);
        }
      }
      function ph(a3, b4) {
        var c = a3.updateQueue, d3 = a3.alternate;
        if (d3 !== null && (d3 = d3.updateQueue, c === d3)) {
          var e8 = null, f3 = null;
          c = c.firstBaseUpdate;
          if (c !== null) {
            do {
              var g2 = { eventTime: c.eventTime, lane: c.lane, tag: c.tag, payload: c.payload, callback: c.callback, next: null };
              f3 === null ? e8 = f3 = g2 : f3 = f3.next = g2;
              c = c.next;
            } while (c !== null);
            f3 === null ? e8 = f3 = b4 : f3 = f3.next = b4;
          } else
            e8 = f3 = b4;
          c = { baseState: d3.baseState, firstBaseUpdate: e8, lastBaseUpdate: f3, shared: d3.shared, effects: d3.effects };
          a3.updateQueue = c;
          return;
        }
        a3 = c.lastBaseUpdate;
        a3 === null ? c.firstBaseUpdate = b4 : a3.next = b4;
        c.lastBaseUpdate = b4;
      }
      function qh(a3, b4, c, d3) {
        var e8 = a3.updateQueue;
        jh = false;
        var f3 = e8.firstBaseUpdate, g2 = e8.lastBaseUpdate, h4 = e8.shared.pending;
        if (h4 !== null) {
          e8.shared.pending = null;
          var k = h4, l5 = k.next;
          k.next = null;
          g2 === null ? f3 = l5 : g2.next = l5;
          g2 = k;
          var m4 = a3.alternate;
          m4 !== null && (m4 = m4.updateQueue, h4 = m4.lastBaseUpdate, h4 !== g2 && (h4 === null ? m4.firstBaseUpdate = l5 : h4.next = l5, m4.lastBaseUpdate = k));
        }
        if (f3 !== null) {
          var q = e8.baseState;
          g2 = 0;
          m4 = l5 = k = null;
          h4 = f3;
          do {
            var r4 = h4.lane, y2 = h4.eventTime;
            if ((d3 & r4) === r4) {
              m4 !== null && (m4 = m4.next = {
                eventTime: y2,
                lane: 0,
                tag: h4.tag,
                payload: h4.payload,
                callback: h4.callback,
                next: null
              });
              a: {
                var n3 = a3, t6 = h4;
                r4 = b4;
                y2 = c;
                switch (t6.tag) {
                  case 1:
                    n3 = t6.payload;
                    if (typeof n3 === "function") {
                      q = n3.call(y2, q, r4);
                      break a;
                    }
                    q = n3;
                    break a;
                  case 3:
                    n3.flags = n3.flags & -65537 | 128;
                  case 0:
                    n3 = t6.payload;
                    r4 = typeof n3 === "function" ? n3.call(y2, q, r4) : n3;
                    if (r4 === null || r4 === void 0)
                      break a;
                    q = A2({}, q, r4);
                    break a;
                  case 2:
                    jh = true;
                }
              }
              h4.callback !== null && h4.lane !== 0 && (a3.flags |= 64, r4 = e8.effects, r4 === null ? e8.effects = [h4] : r4.push(h4));
            } else
              y2 = { eventTime: y2, lane: r4, tag: h4.tag, payload: h4.payload, callback: h4.callback, next: null }, m4 === null ? (l5 = m4 = y2, k = q) : m4 = m4.next = y2, g2 |= r4;
            h4 = h4.next;
            if (h4 === null)
              if (h4 = e8.shared.pending, h4 === null)
                break;
              else
                r4 = h4, h4 = r4.next, r4.next = null, e8.lastBaseUpdate = r4, e8.shared.pending = null;
          } while (1);
          m4 === null && (k = q);
          e8.baseState = k;
          e8.firstBaseUpdate = l5;
          e8.lastBaseUpdate = m4;
          b4 = e8.shared.interleaved;
          if (b4 !== null) {
            e8 = b4;
            do
              g2 |= e8.lane, e8 = e8.next;
            while (e8 !== b4);
          } else
            f3 === null && (e8.shared.lanes = 0);
          rh |= g2;
          a3.lanes = g2;
          a3.memoizedState = q;
        }
      }
      function sh(a3, b4, c) {
        a3 = b4.effects;
        b4.effects = null;
        if (a3 !== null)
          for (b4 = 0; b4 < a3.length; b4++) {
            var d3 = a3[b4], e8 = d3.callback;
            if (e8 !== null) {
              d3.callback = null;
              d3 = c;
              if (typeof e8 !== "function")
                throw Error(p3(191, e8));
              e8.call(d3);
            }
          }
      }
      var th = {};
      var uh = Uf(th);
      var vh = Uf(th);
      var wh = Uf(th);
      function xh(a3) {
        if (a3 === th)
          throw Error(p3(174));
        return a3;
      }
      function yh(a3, b4) {
        G2(wh, b4);
        G2(vh, a3);
        G2(uh, th);
        a3 = b4.nodeType;
        switch (a3) {
          case 9:
          case 11:
            b4 = (b4 = b4.documentElement) ? b4.namespaceURI : lb(null, "");
            break;
          default:
            a3 = a3 === 8 ? b4.parentNode : b4, b4 = a3.namespaceURI || null, a3 = a3.tagName, b4 = lb(b4, a3);
        }
        E2(uh);
        G2(uh, b4);
      }
      function zh() {
        E2(uh);
        E2(vh);
        E2(wh);
      }
      function Ah(a3) {
        xh(wh.current);
        var b4 = xh(uh.current);
        var c = lb(b4, a3.type);
        b4 !== c && (G2(vh, a3), G2(uh, c));
      }
      function Bh(a3) {
        vh.current === a3 && (E2(uh), E2(vh));
      }
      var L2 = Uf(0);
      function Ch(a3) {
        for (var b4 = a3; b4 !== null; ) {
          if (b4.tag === 13) {
            var c = b4.memoizedState;
            if (c !== null && (c = c.dehydrated, c === null || c.data === "$?" || c.data === "$!"))
              return b4;
          } else if (b4.tag === 19 && b4.memoizedProps.revealOrder !== void 0) {
            if ((b4.flags & 128) !== 0)
              return b4;
          } else if (b4.child !== null) {
            b4.child.return = b4;
            b4 = b4.child;
            continue;
          }
          if (b4 === a3)
            break;
          for (; b4.sibling === null; ) {
            if (b4.return === null || b4.return === a3)
              return null;
            b4 = b4.return;
          }
          b4.sibling.return = b4.return;
          b4 = b4.sibling;
        }
        return null;
      }
      var Dh = [];
      function Eh() {
        for (var a3 = 0; a3 < Dh.length; a3++)
          Dh[a3]._workInProgressVersionPrimary = null;
        Dh.length = 0;
      }
      var Fh = ua.ReactCurrentDispatcher;
      var Gh = ua.ReactCurrentBatchConfig;
      var Hh = 0;
      var M2 = null;
      var N = null;
      var O = null;
      var Ih = false;
      var Jh = false;
      var Kh = 0;
      var Lh = 0;
      function P2() {
        throw Error(p3(321));
      }
      function Mh(a3, b4) {
        if (b4 === null)
          return false;
        for (var c = 0; c < b4.length && c < a3.length; c++)
          if (!He(a3[c], b4[c]))
            return false;
        return true;
      }
      function Nh(a3, b4, c, d3, e8, f3) {
        Hh = f3;
        M2 = b4;
        b4.memoizedState = null;
        b4.updateQueue = null;
        b4.lanes = 0;
        Fh.current = a3 === null || a3.memoizedState === null ? Oh : Ph;
        a3 = c(d3, e8);
        if (Jh) {
          f3 = 0;
          do {
            Jh = false;
            Kh = 0;
            if (25 <= f3)
              throw Error(p3(301));
            f3 += 1;
            O = N = null;
            b4.updateQueue = null;
            Fh.current = Qh;
            a3 = c(d3, e8);
          } while (Jh);
        }
        Fh.current = Rh;
        b4 = N !== null && N.next !== null;
        Hh = 0;
        O = N = M2 = null;
        Ih = false;
        if (b4)
          throw Error(p3(300));
        return a3;
      }
      function Sh() {
        var a3 = Kh !== 0;
        Kh = 0;
        return a3;
      }
      function Th() {
        var a3 = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
        O === null ? M2.memoizedState = O = a3 : O = O.next = a3;
        return O;
      }
      function Uh() {
        if (N === null) {
          var a3 = M2.alternate;
          a3 = a3 !== null ? a3.memoizedState : null;
        } else
          a3 = N.next;
        var b4 = O === null ? M2.memoizedState : O.next;
        if (b4 !== null)
          O = b4, N = a3;
        else {
          if (a3 === null)
            throw Error(p3(310));
          N = a3;
          a3 = { memoizedState: N.memoizedState, baseState: N.baseState, baseQueue: N.baseQueue, queue: N.queue, next: null };
          O === null ? M2.memoizedState = O = a3 : O = O.next = a3;
        }
        return O;
      }
      function Vh(a3, b4) {
        return typeof b4 === "function" ? b4(a3) : b4;
      }
      function Wh(a3) {
        var b4 = Uh(), c = b4.queue;
        if (c === null)
          throw Error(p3(311));
        c.lastRenderedReducer = a3;
        var d3 = N, e8 = d3.baseQueue, f3 = c.pending;
        if (f3 !== null) {
          if (e8 !== null) {
            var g2 = e8.next;
            e8.next = f3.next;
            f3.next = g2;
          }
          d3.baseQueue = e8 = f3;
          c.pending = null;
        }
        if (e8 !== null) {
          f3 = e8.next;
          d3 = d3.baseState;
          var h4 = g2 = null, k = null, l5 = f3;
          do {
            var m4 = l5.lane;
            if ((Hh & m4) === m4)
              k !== null && (k = k.next = { lane: 0, action: l5.action, hasEagerState: l5.hasEagerState, eagerState: l5.eagerState, next: null }), d3 = l5.hasEagerState ? l5.eagerState : a3(d3, l5.action);
            else {
              var q = {
                lane: m4,
                action: l5.action,
                hasEagerState: l5.hasEagerState,
                eagerState: l5.eagerState,
                next: null
              };
              k === null ? (h4 = k = q, g2 = d3) : k = k.next = q;
              M2.lanes |= m4;
              rh |= m4;
            }
            l5 = l5.next;
          } while (l5 !== null && l5 !== f3);
          k === null ? g2 = d3 : k.next = h4;
          He(d3, b4.memoizedState) || (dh = true);
          b4.memoizedState = d3;
          b4.baseState = g2;
          b4.baseQueue = k;
          c.lastRenderedState = d3;
        }
        a3 = c.interleaved;
        if (a3 !== null) {
          e8 = a3;
          do
            f3 = e8.lane, M2.lanes |= f3, rh |= f3, e8 = e8.next;
          while (e8 !== a3);
        } else
          e8 === null && (c.lanes = 0);
        return [b4.memoizedState, c.dispatch];
      }
      function Xh(a3) {
        var b4 = Uh(), c = b4.queue;
        if (c === null)
          throw Error(p3(311));
        c.lastRenderedReducer = a3;
        var d3 = c.dispatch, e8 = c.pending, f3 = b4.memoizedState;
        if (e8 !== null) {
          c.pending = null;
          var g2 = e8 = e8.next;
          do
            f3 = a3(f3, g2.action), g2 = g2.next;
          while (g2 !== e8);
          He(f3, b4.memoizedState) || (dh = true);
          b4.memoizedState = f3;
          b4.baseQueue === null && (b4.baseState = f3);
          c.lastRenderedState = f3;
        }
        return [f3, d3];
      }
      function Yh() {
      }
      function Zh(a3, b4) {
        var c = M2, d3 = Uh(), e8 = b4(), f3 = !He(d3.memoizedState, e8);
        f3 && (d3.memoizedState = e8, dh = true);
        d3 = d3.queue;
        $h(ai.bind(null, c, d3, a3), [a3]);
        if (d3.getSnapshot !== b4 || f3 || O !== null && O.memoizedState.tag & 1) {
          c.flags |= 2048;
          bi(9, ci.bind(null, c, d3, e8, b4), void 0, null);
          if (Q2 === null)
            throw Error(p3(349));
          (Hh & 30) !== 0 || di(c, b4, e8);
        }
        return e8;
      }
      function di(a3, b4, c) {
        a3.flags |= 16384;
        a3 = { getSnapshot: b4, value: c };
        b4 = M2.updateQueue;
        b4 === null ? (b4 = { lastEffect: null, stores: null }, M2.updateQueue = b4, b4.stores = [a3]) : (c = b4.stores, c === null ? b4.stores = [a3] : c.push(a3));
      }
      function ci(a3, b4, c, d3) {
        b4.value = c;
        b4.getSnapshot = d3;
        ei(b4) && fi(a3);
      }
      function ai(a3, b4, c) {
        return c(function() {
          ei(b4) && fi(a3);
        });
      }
      function ei(a3) {
        var b4 = a3.getSnapshot;
        a3 = a3.value;
        try {
          var c = b4();
          return !He(a3, c);
        } catch (d3) {
          return true;
        }
      }
      function fi(a3) {
        var b4 = ih(a3, 1);
        b4 !== null && gi(b4, a3, 1, -1);
      }
      function hi(a3) {
        var b4 = Th();
        typeof a3 === "function" && (a3 = a3());
        b4.memoizedState = b4.baseState = a3;
        a3 = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Vh, lastRenderedState: a3 };
        b4.queue = a3;
        a3 = a3.dispatch = ii.bind(null, M2, a3);
        return [b4.memoizedState, a3];
      }
      function bi(a3, b4, c, d3) {
        a3 = { tag: a3, create: b4, destroy: c, deps: d3, next: null };
        b4 = M2.updateQueue;
        b4 === null ? (b4 = { lastEffect: null, stores: null }, M2.updateQueue = b4, b4.lastEffect = a3.next = a3) : (c = b4.lastEffect, c === null ? b4.lastEffect = a3.next = a3 : (d3 = c.next, c.next = a3, a3.next = d3, b4.lastEffect = a3));
        return a3;
      }
      function ji() {
        return Uh().memoizedState;
      }
      function ki(a3, b4, c, d3) {
        var e8 = Th();
        M2.flags |= a3;
        e8.memoizedState = bi(1 | b4, c, void 0, d3 === void 0 ? null : d3);
      }
      function li(a3, b4, c, d3) {
        var e8 = Uh();
        d3 = d3 === void 0 ? null : d3;
        var f3 = void 0;
        if (N !== null) {
          var g2 = N.memoizedState;
          f3 = g2.destroy;
          if (d3 !== null && Mh(d3, g2.deps)) {
            e8.memoizedState = bi(b4, c, f3, d3);
            return;
          }
        }
        M2.flags |= a3;
        e8.memoizedState = bi(1 | b4, c, f3, d3);
      }
      function mi(a3, b4) {
        return ki(8390656, 8, a3, b4);
      }
      function $h(a3, b4) {
        return li(2048, 8, a3, b4);
      }
      function ni(a3, b4) {
        return li(4, 2, a3, b4);
      }
      function oi(a3, b4) {
        return li(4, 4, a3, b4);
      }
      function pi(a3, b4) {
        if (typeof b4 === "function")
          return a3 = a3(), b4(a3), function() {
            b4(null);
          };
        if (b4 !== null && b4 !== void 0)
          return a3 = a3(), b4.current = a3, function() {
            b4.current = null;
          };
      }
      function qi(a3, b4, c) {
        c = c !== null && c !== void 0 ? c.concat([a3]) : null;
        return li(4, 4, pi.bind(null, b4, a3), c);
      }
      function ri() {
      }
      function si(a3, b4) {
        var c = Uh();
        b4 = b4 === void 0 ? null : b4;
        var d3 = c.memoizedState;
        if (d3 !== null && b4 !== null && Mh(b4, d3[1]))
          return d3[0];
        c.memoizedState = [a3, b4];
        return a3;
      }
      function ti(a3, b4) {
        var c = Uh();
        b4 = b4 === void 0 ? null : b4;
        var d3 = c.memoizedState;
        if (d3 !== null && b4 !== null && Mh(b4, d3[1]))
          return d3[0];
        a3 = a3();
        c.memoizedState = [a3, b4];
        return a3;
      }
      function ui(a3, b4, c) {
        if ((Hh & 21) === 0)
          return a3.baseState && (a3.baseState = false, dh = true), a3.memoizedState = c;
        He(c, b4) || (c = yc(), M2.lanes |= c, rh |= c, a3.baseState = true);
        return b4;
      }
      function vi(a3, b4) {
        var c = C2;
        C2 = c !== 0 && 4 > c ? c : 4;
        a3(true);
        var d3 = Gh.transition;
        Gh.transition = {};
        try {
          a3(false), b4();
        } finally {
          C2 = c, Gh.transition = d3;
        }
      }
      function wi() {
        return Uh().memoizedState;
      }
      function xi(a3, b4, c) {
        var d3 = yi(a3);
        c = { lane: d3, action: c, hasEagerState: false, eagerState: null, next: null };
        if (zi(a3))
          Ai(b4, c);
        else if (c = hh(a3, b4, c, d3), c !== null) {
          var e8 = R3();
          gi(c, a3, d3, e8);
          Bi(c, b4, d3);
        }
      }
      function ii(a3, b4, c) {
        var d3 = yi(a3), e8 = { lane: d3, action: c, hasEagerState: false, eagerState: null, next: null };
        if (zi(a3))
          Ai(b4, e8);
        else {
          var f3 = a3.alternate;
          if (a3.lanes === 0 && (f3 === null || f3.lanes === 0) && (f3 = b4.lastRenderedReducer, f3 !== null))
            try {
              var g2 = b4.lastRenderedState, h4 = f3(g2, c);
              e8.hasEagerState = true;
              e8.eagerState = h4;
              if (He(h4, g2)) {
                var k = b4.interleaved;
                k === null ? (e8.next = e8, gh(b4)) : (e8.next = k.next, k.next = e8);
                b4.interleaved = e8;
                return;
              }
            } catch (l5) {
            } finally {
            }
          c = hh(a3, b4, e8, d3);
          c !== null && (e8 = R3(), gi(c, a3, d3, e8), Bi(c, b4, d3));
        }
      }
      function zi(a3) {
        var b4 = a3.alternate;
        return a3 === M2 || b4 !== null && b4 === M2;
      }
      function Ai(a3, b4) {
        Jh = Ih = true;
        var c = a3.pending;
        c === null ? b4.next = b4 : (b4.next = c.next, c.next = b4);
        a3.pending = b4;
      }
      function Bi(a3, b4, c) {
        if ((c & 4194240) !== 0) {
          var d3 = b4.lanes;
          d3 &= a3.pendingLanes;
          c |= d3;
          b4.lanes = c;
          Cc(a3, c);
        }
      }
      var Rh = { readContext: eh, useCallback: P2, useContext: P2, useEffect: P2, useImperativeHandle: P2, useInsertionEffect: P2, useLayoutEffect: P2, useMemo: P2, useReducer: P2, useRef: P2, useState: P2, useDebugValue: P2, useDeferredValue: P2, useTransition: P2, useMutableSource: P2, useSyncExternalStore: P2, useId: P2, unstable_isNewReconciler: false };
      var Oh = { readContext: eh, useCallback: function(a3, b4) {
        Th().memoizedState = [a3, b4 === void 0 ? null : b4];
        return a3;
      }, useContext: eh, useEffect: mi, useImperativeHandle: function(a3, b4, c) {
        c = c !== null && c !== void 0 ? c.concat([a3]) : null;
        return ki(4194308, 4, pi.bind(null, b4, a3), c);
      }, useLayoutEffect: function(a3, b4) {
        return ki(4194308, 4, a3, b4);
      }, useInsertionEffect: function(a3, b4) {
        return ki(4, 2, a3, b4);
      }, useMemo: function(a3, b4) {
        var c = Th();
        b4 = b4 === void 0 ? null : b4;
        a3 = a3();
        c.memoizedState = [a3, b4];
        return a3;
      }, useReducer: function(a3, b4, c) {
        var d3 = Th();
        b4 = c !== void 0 ? c(b4) : b4;
        d3.memoizedState = d3.baseState = b4;
        a3 = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: a3, lastRenderedState: b4 };
        d3.queue = a3;
        a3 = a3.dispatch = xi.bind(null, M2, a3);
        return [d3.memoizedState, a3];
      }, useRef: function(a3) {
        var b4 = Th();
        a3 = { current: a3 };
        return b4.memoizedState = a3;
      }, useState: hi, useDebugValue: ri, useDeferredValue: function(a3) {
        return Th().memoizedState = a3;
      }, useTransition: function() {
        var a3 = hi(false), b4 = a3[0];
        a3 = vi.bind(null, a3[1]);
        Th().memoizedState = a3;
        return [b4, a3];
      }, useMutableSource: function() {
      }, useSyncExternalStore: function(a3, b4, c) {
        var d3 = M2, e8 = Th();
        if (I2) {
          if (c === void 0)
            throw Error(p3(407));
          c = c();
        } else {
          c = b4();
          if (Q2 === null)
            throw Error(p3(349));
          (Hh & 30) !== 0 || di(d3, b4, c);
        }
        e8.memoizedState = c;
        var f3 = { value: c, getSnapshot: b4 };
        e8.queue = f3;
        mi(ai.bind(null, d3, f3, a3), [a3]);
        d3.flags |= 2048;
        bi(9, ci.bind(null, d3, f3, c, b4), void 0, null);
        return c;
      }, useId: function() {
        var a3 = Th(), b4 = Q2.identifierPrefix;
        if (I2) {
          var c = sg;
          var d3 = rg;
          c = (d3 & ~(1 << 32 - oc(d3) - 1)).toString(32) + c;
          b4 = ":" + b4 + "R" + c;
          c = Kh++;
          0 < c && (b4 += "H" + c.toString(32));
          b4 += ":";
        } else
          c = Lh++, b4 = ":" + b4 + "r" + c.toString(32) + ":";
        return a3.memoizedState = b4;
      }, unstable_isNewReconciler: false };
      var Ph = {
        readContext: eh,
        useCallback: si,
        useContext: eh,
        useEffect: $h,
        useImperativeHandle: qi,
        useInsertionEffect: ni,
        useLayoutEffect: oi,
        useMemo: ti,
        useReducer: Wh,
        useRef: ji,
        useState: function() {
          return Wh(Vh);
        },
        useDebugValue: ri,
        useDeferredValue: function(a3) {
          var b4 = Uh();
          return ui(b4, N.memoizedState, a3);
        },
        useTransition: function() {
          var a3 = Wh(Vh)[0], b4 = Uh().memoizedState;
          return [a3, b4];
        },
        useMutableSource: Yh,
        useSyncExternalStore: Zh,
        useId: wi,
        unstable_isNewReconciler: false
      };
      var Qh = { readContext: eh, useCallback: si, useContext: eh, useEffect: $h, useImperativeHandle: qi, useInsertionEffect: ni, useLayoutEffect: oi, useMemo: ti, useReducer: Xh, useRef: ji, useState: function() {
        return Xh(Vh);
      }, useDebugValue: ri, useDeferredValue: function(a3) {
        var b4 = Uh();
        return N === null ? b4.memoizedState = a3 : ui(b4, N.memoizedState, a3);
      }, useTransition: function() {
        var a3 = Xh(Vh)[0], b4 = Uh().memoizedState;
        return [a3, b4];
      }, useMutableSource: Yh, useSyncExternalStore: Zh, useId: wi, unstable_isNewReconciler: false };
      function Ci(a3, b4) {
        if (a3 && a3.defaultProps) {
          b4 = A2({}, b4);
          a3 = a3.defaultProps;
          for (var c in a3)
            b4[c] === void 0 && (b4[c] = a3[c]);
          return b4;
        }
        return b4;
      }
      function Di(a3, b4, c, d3) {
        b4 = a3.memoizedState;
        c = c(d3, b4);
        c = c === null || c === void 0 ? b4 : A2({}, b4, c);
        a3.memoizedState = c;
        a3.lanes === 0 && (a3.updateQueue.baseState = c);
      }
      var Ei = { isMounted: function(a3) {
        return (a3 = a3._reactInternals) ? Vb(a3) === a3 : false;
      }, enqueueSetState: function(a3, b4, c) {
        a3 = a3._reactInternals;
        var d3 = R3(), e8 = yi(a3), f3 = mh(d3, e8);
        f3.payload = b4;
        c !== void 0 && c !== null && (f3.callback = c);
        b4 = nh(a3, f3, e8);
        b4 !== null && (gi(b4, a3, e8, d3), oh(b4, a3, e8));
      }, enqueueReplaceState: function(a3, b4, c) {
        a3 = a3._reactInternals;
        var d3 = R3(), e8 = yi(a3), f3 = mh(d3, e8);
        f3.tag = 1;
        f3.payload = b4;
        c !== void 0 && c !== null && (f3.callback = c);
        b4 = nh(a3, f3, e8);
        b4 !== null && (gi(b4, a3, e8, d3), oh(b4, a3, e8));
      }, enqueueForceUpdate: function(a3, b4) {
        a3 = a3._reactInternals;
        var c = R3(), d3 = yi(a3), e8 = mh(c, d3);
        e8.tag = 2;
        b4 !== void 0 && b4 !== null && (e8.callback = b4);
        b4 = nh(a3, e8, d3);
        b4 !== null && (gi(b4, a3, d3, c), oh(b4, a3, d3));
      } };
      function Fi(a3, b4, c, d3, e8, f3, g2) {
        a3 = a3.stateNode;
        return typeof a3.shouldComponentUpdate === "function" ? a3.shouldComponentUpdate(d3, f3, g2) : b4.prototype && b4.prototype.isPureReactComponent ? !Ie(c, d3) || !Ie(e8, f3) : true;
      }
      function Gi(a3, b4, c) {
        var d3 = false, e8 = Vf;
        var f3 = b4.contextType;
        typeof f3 === "object" && f3 !== null ? f3 = eh(f3) : (e8 = Zf(b4) ? Xf : H.current, d3 = b4.contextTypes, f3 = (d3 = d3 !== null && d3 !== void 0) ? Yf(a3, e8) : Vf);
        b4 = new b4(c, f3);
        a3.memoizedState = b4.state !== null && b4.state !== void 0 ? b4.state : null;
        b4.updater = Ei;
        a3.stateNode = b4;
        b4._reactInternals = a3;
        d3 && (a3 = a3.stateNode, a3.__reactInternalMemoizedUnmaskedChildContext = e8, a3.__reactInternalMemoizedMaskedChildContext = f3);
        return b4;
      }
      function Hi(a3, b4, c, d3) {
        a3 = b4.state;
        typeof b4.componentWillReceiveProps === "function" && b4.componentWillReceiveProps(c, d3);
        typeof b4.UNSAFE_componentWillReceiveProps === "function" && b4.UNSAFE_componentWillReceiveProps(c, d3);
        b4.state !== a3 && Ei.enqueueReplaceState(b4, b4.state, null);
      }
      function Ii(a3, b4, c, d3) {
        var e8 = a3.stateNode;
        e8.props = c;
        e8.state = a3.memoizedState;
        e8.refs = {};
        kh(a3);
        var f3 = b4.contextType;
        typeof f3 === "object" && f3 !== null ? e8.context = eh(f3) : (f3 = Zf(b4) ? Xf : H.current, e8.context = Yf(a3, f3));
        e8.state = a3.memoizedState;
        f3 = b4.getDerivedStateFromProps;
        typeof f3 === "function" && (Di(a3, b4, f3, c), e8.state = a3.memoizedState);
        typeof b4.getDerivedStateFromProps === "function" || typeof e8.getSnapshotBeforeUpdate === "function" || typeof e8.UNSAFE_componentWillMount !== "function" && typeof e8.componentWillMount !== "function" || (b4 = e8.state, typeof e8.componentWillMount === "function" && e8.componentWillMount(), typeof e8.UNSAFE_componentWillMount === "function" && e8.UNSAFE_componentWillMount(), b4 !== e8.state && Ei.enqueueReplaceState(e8, e8.state, null), qh(a3, c, e8, d3), e8.state = a3.memoizedState);
        typeof e8.componentDidMount === "function" && (a3.flags |= 4194308);
      }
      function Ji(a3, b4) {
        try {
          var c = "", d3 = b4;
          do
            c += Pa(d3), d3 = d3.return;
          while (d3);
          var e8 = c;
        } catch (f3) {
          e8 = "\nError generating stack: " + f3.message + "\n" + f3.stack;
        }
        return { value: a3, source: b4, stack: e8, digest: null };
      }
      function Ki(a3, b4, c) {
        return { value: a3, source: null, stack: c != null ? c : null, digest: b4 != null ? b4 : null };
      }
      function Li(a3, b4) {
        try {
          console.error(b4.value);
        } catch (c) {
          setTimeout(function() {
            throw c;
          });
        }
      }
      var Mi = typeof WeakMap === "function" ? WeakMap : Map;
      function Ni(a3, b4, c) {
        c = mh(-1, c);
        c.tag = 3;
        c.payload = { element: null };
        var d3 = b4.value;
        c.callback = function() {
          Oi || (Oi = true, Pi = d3);
          Li(a3, b4);
        };
        return c;
      }
      function Qi(a3, b4, c) {
        c = mh(-1, c);
        c.tag = 3;
        var d3 = a3.type.getDerivedStateFromError;
        if (typeof d3 === "function") {
          var e8 = b4.value;
          c.payload = function() {
            return d3(e8);
          };
          c.callback = function() {
            Li(a3, b4);
          };
        }
        var f3 = a3.stateNode;
        f3 !== null && typeof f3.componentDidCatch === "function" && (c.callback = function() {
          Li(a3, b4);
          typeof d3 !== "function" && (Ri === null ? Ri = new Set([this]) : Ri.add(this));
          var c2 = b4.stack;
          this.componentDidCatch(b4.value, { componentStack: c2 !== null ? c2 : "" });
        });
        return c;
      }
      function Si(a3, b4, c) {
        var d3 = a3.pingCache;
        if (d3 === null) {
          d3 = a3.pingCache = new Mi();
          var e8 = new Set();
          d3.set(b4, e8);
        } else
          e8 = d3.get(b4), e8 === void 0 && (e8 = new Set(), d3.set(b4, e8));
        e8.has(c) || (e8.add(c), a3 = Ti.bind(null, a3, b4, c), b4.then(a3, a3));
      }
      function Ui(a3) {
        do {
          var b4;
          if (b4 = a3.tag === 13)
            b4 = a3.memoizedState, b4 = b4 !== null ? b4.dehydrated !== null ? true : false : true;
          if (b4)
            return a3;
          a3 = a3.return;
        } while (a3 !== null);
        return null;
      }
      function Vi(a3, b4, c, d3, e8) {
        if ((a3.mode & 1) === 0)
          return a3 === b4 ? a3.flags |= 65536 : (a3.flags |= 128, c.flags |= 131072, c.flags &= -52805, c.tag === 1 && (c.alternate === null ? c.tag = 17 : (b4 = mh(-1, 1), b4.tag = 2, nh(c, b4, 1))), c.lanes |= 1), a3;
        a3.flags |= 65536;
        a3.lanes = e8;
        return a3;
      }
      var Wi = ua.ReactCurrentOwner;
      var dh = false;
      function Xi(a3, b4, c, d3) {
        b4.child = a3 === null ? Vg(b4, null, c, d3) : Ug(b4, a3.child, c, d3);
      }
      function Yi(a3, b4, c, d3, e8) {
        c = c.render;
        var f3 = b4.ref;
        ch(b4, e8);
        d3 = Nh(a3, b4, c, d3, f3, e8);
        c = Sh();
        if (a3 !== null && !dh)
          return b4.updateQueue = a3.updateQueue, b4.flags &= -2053, a3.lanes &= ~e8, Zi(a3, b4, e8);
        I2 && c && vg(b4);
        b4.flags |= 1;
        Xi(a3, b4, d3, e8);
        return b4.child;
      }
      function $i(a3, b4, c, d3, e8) {
        if (a3 === null) {
          var f3 = c.type;
          if (typeof f3 === "function" && !aj(f3) && f3.defaultProps === void 0 && c.compare === null && c.defaultProps === void 0)
            return b4.tag = 15, b4.type = f3, bj(a3, b4, f3, d3, e8);
          a3 = Rg(c.type, null, d3, b4, b4.mode, e8);
          a3.ref = b4.ref;
          a3.return = b4;
          return b4.child = a3;
        }
        f3 = a3.child;
        if ((a3.lanes & e8) === 0) {
          var g2 = f3.memoizedProps;
          c = c.compare;
          c = c !== null ? c : Ie;
          if (c(g2, d3) && a3.ref === b4.ref)
            return Zi(a3, b4, e8);
        }
        b4.flags |= 1;
        a3 = Pg(f3, d3);
        a3.ref = b4.ref;
        a3.return = b4;
        return b4.child = a3;
      }
      function bj(a3, b4, c, d3, e8) {
        if (a3 !== null) {
          var f3 = a3.memoizedProps;
          if (Ie(f3, d3) && a3.ref === b4.ref)
            if (dh = false, b4.pendingProps = d3 = f3, (a3.lanes & e8) !== 0)
              (a3.flags & 131072) !== 0 && (dh = true);
            else
              return b4.lanes = a3.lanes, Zi(a3, b4, e8);
        }
        return cj(a3, b4, c, d3, e8);
      }
      function dj(a3, b4, c) {
        var d3 = b4.pendingProps, e8 = d3.children, f3 = a3 !== null ? a3.memoizedState : null;
        if (d3.mode === "hidden")
          if ((b4.mode & 1) === 0)
            b4.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, G2(ej, fj), fj |= c;
          else {
            if ((c & 1073741824) === 0)
              return a3 = f3 !== null ? f3.baseLanes | c : c, b4.lanes = b4.childLanes = 1073741824, b4.memoizedState = { baseLanes: a3, cachePool: null, transitions: null }, b4.updateQueue = null, G2(ej, fj), fj |= a3, null;
            b4.memoizedState = { baseLanes: 0, cachePool: null, transitions: null };
            d3 = f3 !== null ? f3.baseLanes : c;
            G2(ej, fj);
            fj |= d3;
          }
        else
          f3 !== null ? (d3 = f3.baseLanes | c, b4.memoizedState = null) : d3 = c, G2(ej, fj), fj |= d3;
        Xi(a3, b4, e8, c);
        return b4.child;
      }
      function gj(a3, b4) {
        var c = b4.ref;
        if (a3 === null && c !== null || a3 !== null && a3.ref !== c)
          b4.flags |= 512, b4.flags |= 2097152;
      }
      function cj(a3, b4, c, d3, e8) {
        var f3 = Zf(c) ? Xf : H.current;
        f3 = Yf(b4, f3);
        ch(b4, e8);
        c = Nh(a3, b4, c, d3, f3, e8);
        d3 = Sh();
        if (a3 !== null && !dh)
          return b4.updateQueue = a3.updateQueue, b4.flags &= -2053, a3.lanes &= ~e8, Zi(a3, b4, e8);
        I2 && d3 && vg(b4);
        b4.flags |= 1;
        Xi(a3, b4, c, e8);
        return b4.child;
      }
      function hj(a3, b4, c, d3, e8) {
        if (Zf(c)) {
          var f3 = true;
          cg(b4);
        } else
          f3 = false;
        ch(b4, e8);
        if (b4.stateNode === null)
          ij(a3, b4), Gi(b4, c, d3), Ii(b4, c, d3, e8), d3 = true;
        else if (a3 === null) {
          var g2 = b4.stateNode, h4 = b4.memoizedProps;
          g2.props = h4;
          var k = g2.context, l5 = c.contextType;
          typeof l5 === "object" && l5 !== null ? l5 = eh(l5) : (l5 = Zf(c) ? Xf : H.current, l5 = Yf(b4, l5));
          var m4 = c.getDerivedStateFromProps, q = typeof m4 === "function" || typeof g2.getSnapshotBeforeUpdate === "function";
          q || typeof g2.UNSAFE_componentWillReceiveProps !== "function" && typeof g2.componentWillReceiveProps !== "function" || (h4 !== d3 || k !== l5) && Hi(b4, g2, d3, l5);
          jh = false;
          var r4 = b4.memoizedState;
          g2.state = r4;
          qh(b4, d3, g2, e8);
          k = b4.memoizedState;
          h4 !== d3 || r4 !== k || Wf.current || jh ? (typeof m4 === "function" && (Di(b4, c, m4, d3), k = b4.memoizedState), (h4 = jh || Fi(b4, c, h4, d3, r4, k, l5)) ? (q || typeof g2.UNSAFE_componentWillMount !== "function" && typeof g2.componentWillMount !== "function" || (typeof g2.componentWillMount === "function" && g2.componentWillMount(), typeof g2.UNSAFE_componentWillMount === "function" && g2.UNSAFE_componentWillMount()), typeof g2.componentDidMount === "function" && (b4.flags |= 4194308)) : (typeof g2.componentDidMount === "function" && (b4.flags |= 4194308), b4.memoizedProps = d3, b4.memoizedState = k), g2.props = d3, g2.state = k, g2.context = l5, d3 = h4) : (typeof g2.componentDidMount === "function" && (b4.flags |= 4194308), d3 = false);
        } else {
          g2 = b4.stateNode;
          lh(a3, b4);
          h4 = b4.memoizedProps;
          l5 = b4.type === b4.elementType ? h4 : Ci(b4.type, h4);
          g2.props = l5;
          q = b4.pendingProps;
          r4 = g2.context;
          k = c.contextType;
          typeof k === "object" && k !== null ? k = eh(k) : (k = Zf(c) ? Xf : H.current, k = Yf(b4, k));
          var y2 = c.getDerivedStateFromProps;
          (m4 = typeof y2 === "function" || typeof g2.getSnapshotBeforeUpdate === "function") || typeof g2.UNSAFE_componentWillReceiveProps !== "function" && typeof g2.componentWillReceiveProps !== "function" || (h4 !== q || r4 !== k) && Hi(b4, g2, d3, k);
          jh = false;
          r4 = b4.memoizedState;
          g2.state = r4;
          qh(b4, d3, g2, e8);
          var n3 = b4.memoizedState;
          h4 !== q || r4 !== n3 || Wf.current || jh ? (typeof y2 === "function" && (Di(b4, c, y2, d3), n3 = b4.memoizedState), (l5 = jh || Fi(b4, c, l5, d3, r4, n3, k) || false) ? (m4 || typeof g2.UNSAFE_componentWillUpdate !== "function" && typeof g2.componentWillUpdate !== "function" || (typeof g2.componentWillUpdate === "function" && g2.componentWillUpdate(d3, n3, k), typeof g2.UNSAFE_componentWillUpdate === "function" && g2.UNSAFE_componentWillUpdate(d3, n3, k)), typeof g2.componentDidUpdate === "function" && (b4.flags |= 4), typeof g2.getSnapshotBeforeUpdate === "function" && (b4.flags |= 1024)) : (typeof g2.componentDidUpdate !== "function" || h4 === a3.memoizedProps && r4 === a3.memoizedState || (b4.flags |= 4), typeof g2.getSnapshotBeforeUpdate !== "function" || h4 === a3.memoizedProps && r4 === a3.memoizedState || (b4.flags |= 1024), b4.memoizedProps = d3, b4.memoizedState = n3), g2.props = d3, g2.state = n3, g2.context = k, d3 = l5) : (typeof g2.componentDidUpdate !== "function" || h4 === a3.memoizedProps && r4 === a3.memoizedState || (b4.flags |= 4), typeof g2.getSnapshotBeforeUpdate !== "function" || h4 === a3.memoizedProps && r4 === a3.memoizedState || (b4.flags |= 1024), d3 = false);
        }
        return jj(a3, b4, c, d3, f3, e8);
      }
      function jj(a3, b4, c, d3, e8, f3) {
        gj(a3, b4);
        var g2 = (b4.flags & 128) !== 0;
        if (!d3 && !g2)
          return e8 && dg(b4, c, false), Zi(a3, b4, f3);
        d3 = b4.stateNode;
        Wi.current = b4;
        var h4 = g2 && typeof c.getDerivedStateFromError !== "function" ? null : d3.render();
        b4.flags |= 1;
        a3 !== null && g2 ? (b4.child = Ug(b4, a3.child, null, f3), b4.child = Ug(b4, null, h4, f3)) : Xi(a3, b4, h4, f3);
        b4.memoizedState = d3.state;
        e8 && dg(b4, c, true);
        return b4.child;
      }
      function kj(a3) {
        var b4 = a3.stateNode;
        b4.pendingContext ? ag(a3, b4.pendingContext, b4.pendingContext !== b4.context) : b4.context && ag(a3, b4.context, false);
        yh(a3, b4.containerInfo);
      }
      function lj(a3, b4, c, d3, e8) {
        Ig();
        Jg(e8);
        b4.flags |= 256;
        Xi(a3, b4, c, d3);
        return b4.child;
      }
      var mj = { dehydrated: null, treeContext: null, retryLane: 0 };
      function nj(a3) {
        return { baseLanes: a3, cachePool: null, transitions: null };
      }
      function oj(a3, b4, c) {
        var d3 = b4.pendingProps, e8 = L2.current, f3 = false, g2 = (b4.flags & 128) !== 0, h4;
        (h4 = g2) || (h4 = a3 !== null && a3.memoizedState === null ? false : (e8 & 2) !== 0);
        if (h4)
          f3 = true, b4.flags &= -129;
        else if (a3 === null || a3.memoizedState !== null)
          e8 |= 1;
        G2(L2, e8 & 1);
        if (a3 === null) {
          Eg(b4);
          a3 = b4.memoizedState;
          if (a3 !== null && (a3 = a3.dehydrated, a3 !== null))
            return (b4.mode & 1) === 0 ? b4.lanes = 1 : a3.data === "$!" ? b4.lanes = 8 : b4.lanes = 1073741824, null;
          g2 = d3.children;
          a3 = d3.fallback;
          return f3 ? (d3 = b4.mode, f3 = b4.child, g2 = { mode: "hidden", children: g2 }, (d3 & 1) === 0 && f3 !== null ? (f3.childLanes = 0, f3.pendingProps = g2) : f3 = pj(g2, d3, 0, null), a3 = Tg(a3, d3, c, null), f3.return = b4, a3.return = b4, f3.sibling = a3, b4.child = f3, b4.child.memoizedState = nj(c), b4.memoizedState = mj, a3) : qj(b4, g2);
        }
        e8 = a3.memoizedState;
        if (e8 !== null && (h4 = e8.dehydrated, h4 !== null))
          return rj(a3, b4, g2, d3, h4, e8, c);
        if (f3) {
          f3 = d3.fallback;
          g2 = b4.mode;
          e8 = a3.child;
          h4 = e8.sibling;
          var k = { mode: "hidden", children: d3.children };
          (g2 & 1) === 0 && b4.child !== e8 ? (d3 = b4.child, d3.childLanes = 0, d3.pendingProps = k, b4.deletions = null) : (d3 = Pg(e8, k), d3.subtreeFlags = e8.subtreeFlags & 14680064);
          h4 !== null ? f3 = Pg(h4, f3) : (f3 = Tg(f3, g2, c, null), f3.flags |= 2);
          f3.return = b4;
          d3.return = b4;
          d3.sibling = f3;
          b4.child = d3;
          d3 = f3;
          f3 = b4.child;
          g2 = a3.child.memoizedState;
          g2 = g2 === null ? nj(c) : { baseLanes: g2.baseLanes | c, cachePool: null, transitions: g2.transitions };
          f3.memoizedState = g2;
          f3.childLanes = a3.childLanes & ~c;
          b4.memoizedState = mj;
          return d3;
        }
        f3 = a3.child;
        a3 = f3.sibling;
        d3 = Pg(f3, { mode: "visible", children: d3.children });
        (b4.mode & 1) === 0 && (d3.lanes = c);
        d3.return = b4;
        d3.sibling = null;
        a3 !== null && (c = b4.deletions, c === null ? (b4.deletions = [a3], b4.flags |= 16) : c.push(a3));
        b4.child = d3;
        b4.memoizedState = null;
        return d3;
      }
      function qj(a3, b4) {
        b4 = pj({ mode: "visible", children: b4 }, a3.mode, 0, null);
        b4.return = a3;
        return a3.child = b4;
      }
      function sj(a3, b4, c, d3) {
        d3 !== null && Jg(d3);
        Ug(b4, a3.child, null, c);
        a3 = qj(b4, b4.pendingProps.children);
        a3.flags |= 2;
        b4.memoizedState = null;
        return a3;
      }
      function rj(a3, b4, c, d3, e8, f3, g2) {
        if (c) {
          if (b4.flags & 256)
            return b4.flags &= -257, d3 = Ki(Error(p3(422))), sj(a3, b4, g2, d3);
          if (b4.memoizedState !== null)
            return b4.child = a3.child, b4.flags |= 128, null;
          f3 = d3.fallback;
          e8 = b4.mode;
          d3 = pj({ mode: "visible", children: d3.children }, e8, 0, null);
          f3 = Tg(f3, e8, g2, null);
          f3.flags |= 2;
          d3.return = b4;
          f3.return = b4;
          d3.sibling = f3;
          b4.child = d3;
          (b4.mode & 1) !== 0 && Ug(b4, a3.child, null, g2);
          b4.child.memoizedState = nj(g2);
          b4.memoizedState = mj;
          return f3;
        }
        if ((b4.mode & 1) === 0)
          return sj(a3, b4, g2, null);
        if (e8.data === "$!") {
          d3 = e8.nextSibling && e8.nextSibling.dataset;
          if (d3)
            var h4 = d3.dgst;
          d3 = h4;
          f3 = Error(p3(419));
          d3 = Ki(f3, d3, void 0);
          return sj(a3, b4, g2, d3);
        }
        h4 = (g2 & a3.childLanes) !== 0;
        if (dh || h4) {
          d3 = Q2;
          if (d3 !== null) {
            switch (g2 & -g2) {
              case 4:
                e8 = 2;
                break;
              case 16:
                e8 = 8;
                break;
              case 64:
              case 128:
              case 256:
              case 512:
              case 1024:
              case 2048:
              case 4096:
              case 8192:
              case 16384:
              case 32768:
              case 65536:
              case 131072:
              case 262144:
              case 524288:
              case 1048576:
              case 2097152:
              case 4194304:
              case 8388608:
              case 16777216:
              case 33554432:
              case 67108864:
                e8 = 32;
                break;
              case 536870912:
                e8 = 268435456;
                break;
              default:
                e8 = 0;
            }
            e8 = (e8 & (d3.suspendedLanes | g2)) !== 0 ? 0 : e8;
            e8 !== 0 && e8 !== f3.retryLane && (f3.retryLane = e8, ih(a3, e8), gi(d3, a3, e8, -1));
          }
          tj();
          d3 = Ki(Error(p3(421)));
          return sj(a3, b4, g2, d3);
        }
        if (e8.data === "$?")
          return b4.flags |= 128, b4.child = a3.child, b4 = uj.bind(null, a3), e8._reactRetry = b4, null;
        a3 = f3.treeContext;
        yg = Lf(e8.nextSibling);
        xg = b4;
        I2 = true;
        zg = null;
        a3 !== null && (og[pg++] = rg, og[pg++] = sg, og[pg++] = qg, rg = a3.id, sg = a3.overflow, qg = b4);
        b4 = qj(b4, d3.children);
        b4.flags |= 4096;
        return b4;
      }
      function vj(a3, b4, c) {
        a3.lanes |= b4;
        var d3 = a3.alternate;
        d3 !== null && (d3.lanes |= b4);
        bh(a3.return, b4, c);
      }
      function wj(a3, b4, c, d3, e8) {
        var f3 = a3.memoizedState;
        f3 === null ? a3.memoizedState = { isBackwards: b4, rendering: null, renderingStartTime: 0, last: d3, tail: c, tailMode: e8 } : (f3.isBackwards = b4, f3.rendering = null, f3.renderingStartTime = 0, f3.last = d3, f3.tail = c, f3.tailMode = e8);
      }
      function xj(a3, b4, c) {
        var d3 = b4.pendingProps, e8 = d3.revealOrder, f3 = d3.tail;
        Xi(a3, b4, d3.children, c);
        d3 = L2.current;
        if ((d3 & 2) !== 0)
          d3 = d3 & 1 | 2, b4.flags |= 128;
        else {
          if (a3 !== null && (a3.flags & 128) !== 0)
            a:
              for (a3 = b4.child; a3 !== null; ) {
                if (a3.tag === 13)
                  a3.memoizedState !== null && vj(a3, c, b4);
                else if (a3.tag === 19)
                  vj(a3, c, b4);
                else if (a3.child !== null) {
                  a3.child.return = a3;
                  a3 = a3.child;
                  continue;
                }
                if (a3 === b4)
                  break a;
                for (; a3.sibling === null; ) {
                  if (a3.return === null || a3.return === b4)
                    break a;
                  a3 = a3.return;
                }
                a3.sibling.return = a3.return;
                a3 = a3.sibling;
              }
          d3 &= 1;
        }
        G2(L2, d3);
        if ((b4.mode & 1) === 0)
          b4.memoizedState = null;
        else
          switch (e8) {
            case "forwards":
              c = b4.child;
              for (e8 = null; c !== null; )
                a3 = c.alternate, a3 !== null && Ch(a3) === null && (e8 = c), c = c.sibling;
              c = e8;
              c === null ? (e8 = b4.child, b4.child = null) : (e8 = c.sibling, c.sibling = null);
              wj(b4, false, e8, c, f3);
              break;
            case "backwards":
              c = null;
              e8 = b4.child;
              for (b4.child = null; e8 !== null; ) {
                a3 = e8.alternate;
                if (a3 !== null && Ch(a3) === null) {
                  b4.child = e8;
                  break;
                }
                a3 = e8.sibling;
                e8.sibling = c;
                c = e8;
                e8 = a3;
              }
              wj(b4, true, c, null, f3);
              break;
            case "together":
              wj(b4, false, null, null, void 0);
              break;
            default:
              b4.memoizedState = null;
          }
        return b4.child;
      }
      function ij(a3, b4) {
        (b4.mode & 1) === 0 && a3 !== null && (a3.alternate = null, b4.alternate = null, b4.flags |= 2);
      }
      function Zi(a3, b4, c) {
        a3 !== null && (b4.dependencies = a3.dependencies);
        rh |= b4.lanes;
        if ((c & b4.childLanes) === 0)
          return null;
        if (a3 !== null && b4.child !== a3.child)
          throw Error(p3(153));
        if (b4.child !== null) {
          a3 = b4.child;
          c = Pg(a3, a3.pendingProps);
          b4.child = c;
          for (c.return = b4; a3.sibling !== null; )
            a3 = a3.sibling, c = c.sibling = Pg(a3, a3.pendingProps), c.return = b4;
          c.sibling = null;
        }
        return b4.child;
      }
      function yj(a3, b4, c) {
        switch (b4.tag) {
          case 3:
            kj(b4);
            Ig();
            break;
          case 5:
            Ah(b4);
            break;
          case 1:
            Zf(b4.type) && cg(b4);
            break;
          case 4:
            yh(b4, b4.stateNode.containerInfo);
            break;
          case 10:
            var d3 = b4.type._context, e8 = b4.memoizedProps.value;
            G2(Wg, d3._currentValue);
            d3._currentValue = e8;
            break;
          case 13:
            d3 = b4.memoizedState;
            if (d3 !== null) {
              if (d3.dehydrated !== null)
                return G2(L2, L2.current & 1), b4.flags |= 128, null;
              if ((c & b4.child.childLanes) !== 0)
                return oj(a3, b4, c);
              G2(L2, L2.current & 1);
              a3 = Zi(a3, b4, c);
              return a3 !== null ? a3.sibling : null;
            }
            G2(L2, L2.current & 1);
            break;
          case 19:
            d3 = (c & b4.childLanes) !== 0;
            if ((a3.flags & 128) !== 0) {
              if (d3)
                return xj(a3, b4, c);
              b4.flags |= 128;
            }
            e8 = b4.memoizedState;
            e8 !== null && (e8.rendering = null, e8.tail = null, e8.lastEffect = null);
            G2(L2, L2.current);
            if (d3)
              break;
            else
              return null;
          case 22:
          case 23:
            return b4.lanes = 0, dj(a3, b4, c);
        }
        return Zi(a3, b4, c);
      }
      var zj;
      var Aj;
      var Bj;
      var Cj;
      zj = function(a3, b4) {
        for (var c = b4.child; c !== null; ) {
          if (c.tag === 5 || c.tag === 6)
            a3.appendChild(c.stateNode);
          else if (c.tag !== 4 && c.child !== null) {
            c.child.return = c;
            c = c.child;
            continue;
          }
          if (c === b4)
            break;
          for (; c.sibling === null; ) {
            if (c.return === null || c.return === b4)
              return;
            c = c.return;
          }
          c.sibling.return = c.return;
          c = c.sibling;
        }
      };
      Aj = function() {
      };
      Bj = function(a3, b4, c, d3) {
        var e8 = a3.memoizedProps;
        if (e8 !== d3) {
          a3 = b4.stateNode;
          xh(uh.current);
          var f3 = null;
          switch (c) {
            case "input":
              e8 = Ya(a3, e8);
              d3 = Ya(a3, d3);
              f3 = [];
              break;
            case "select":
              e8 = A2({}, e8, { value: void 0 });
              d3 = A2({}, d3, { value: void 0 });
              f3 = [];
              break;
            case "textarea":
              e8 = gb(a3, e8);
              d3 = gb(a3, d3);
              f3 = [];
              break;
            default:
              typeof e8.onClick !== "function" && typeof d3.onClick === "function" && (a3.onclick = Bf);
          }
          ub(c, d3);
          var g2;
          c = null;
          for (l5 in e8)
            if (!d3.hasOwnProperty(l5) && e8.hasOwnProperty(l5) && e8[l5] != null)
              if (l5 === "style") {
                var h4 = e8[l5];
                for (g2 in h4)
                  h4.hasOwnProperty(g2) && (c || (c = {}), c[g2] = "");
              } else
                l5 !== "dangerouslySetInnerHTML" && l5 !== "children" && l5 !== "suppressContentEditableWarning" && l5 !== "suppressHydrationWarning" && l5 !== "autoFocus" && (ea.hasOwnProperty(l5) ? f3 || (f3 = []) : (f3 = f3 || []).push(l5, null));
          for (l5 in d3) {
            var k = d3[l5];
            h4 = e8 != null ? e8[l5] : void 0;
            if (d3.hasOwnProperty(l5) && k !== h4 && (k != null || h4 != null))
              if (l5 === "style")
                if (h4) {
                  for (g2 in h4)
                    !h4.hasOwnProperty(g2) || k && k.hasOwnProperty(g2) || (c || (c = {}), c[g2] = "");
                  for (g2 in k)
                    k.hasOwnProperty(g2) && h4[g2] !== k[g2] && (c || (c = {}), c[g2] = k[g2]);
                } else
                  c || (f3 || (f3 = []), f3.push(l5, c)), c = k;
              else
                l5 === "dangerouslySetInnerHTML" ? (k = k ? k.__html : void 0, h4 = h4 ? h4.__html : void 0, k != null && h4 !== k && (f3 = f3 || []).push(l5, k)) : l5 === "children" ? typeof k !== "string" && typeof k !== "number" || (f3 = f3 || []).push(l5, "" + k) : l5 !== "suppressContentEditableWarning" && l5 !== "suppressHydrationWarning" && (ea.hasOwnProperty(l5) ? (k != null && l5 === "onScroll" && D2("scroll", a3), f3 || h4 === k || (f3 = [])) : (f3 = f3 || []).push(l5, k));
          }
          c && (f3 = f3 || []).push("style", c);
          var l5 = f3;
          if (b4.updateQueue = l5)
            b4.flags |= 4;
        }
      };
      Cj = function(a3, b4, c, d3) {
        c !== d3 && (b4.flags |= 4);
      };
      function Dj(a3, b4) {
        if (!I2)
          switch (a3.tailMode) {
            case "hidden":
              b4 = a3.tail;
              for (var c = null; b4 !== null; )
                b4.alternate !== null && (c = b4), b4 = b4.sibling;
              c === null ? a3.tail = null : c.sibling = null;
              break;
            case "collapsed":
              c = a3.tail;
              for (var d3 = null; c !== null; )
                c.alternate !== null && (d3 = c), c = c.sibling;
              d3 === null ? b4 || a3.tail === null ? a3.tail = null : a3.tail.sibling = null : d3.sibling = null;
          }
      }
      function S3(a3) {
        var b4 = a3.alternate !== null && a3.alternate.child === a3.child, c = 0, d3 = 0;
        if (b4)
          for (var e8 = a3.child; e8 !== null; )
            c |= e8.lanes | e8.childLanes, d3 |= e8.subtreeFlags & 14680064, d3 |= e8.flags & 14680064, e8.return = a3, e8 = e8.sibling;
        else
          for (e8 = a3.child; e8 !== null; )
            c |= e8.lanes | e8.childLanes, d3 |= e8.subtreeFlags, d3 |= e8.flags, e8.return = a3, e8 = e8.sibling;
        a3.subtreeFlags |= d3;
        a3.childLanes = c;
        return b4;
      }
      function Ej(a3, b4, c) {
        var d3 = b4.pendingProps;
        wg(b4);
        switch (b4.tag) {
          case 2:
          case 16:
          case 15:
          case 0:
          case 11:
          case 7:
          case 8:
          case 12:
          case 9:
          case 14:
            return S3(b4), null;
          case 1:
            return Zf(b4.type) && $f(), S3(b4), null;
          case 3:
            d3 = b4.stateNode;
            zh();
            E2(Wf);
            E2(H);
            Eh();
            d3.pendingContext && (d3.context = d3.pendingContext, d3.pendingContext = null);
            if (a3 === null || a3.child === null)
              Gg(b4) ? b4.flags |= 4 : a3 === null || a3.memoizedState.isDehydrated && (b4.flags & 256) === 0 || (b4.flags |= 1024, zg !== null && (Fj(zg), zg = null));
            Aj(a3, b4);
            S3(b4);
            return null;
          case 5:
            Bh(b4);
            var e8 = xh(wh.current);
            c = b4.type;
            if (a3 !== null && b4.stateNode != null)
              Bj(a3, b4, c, d3, e8), a3.ref !== b4.ref && (b4.flags |= 512, b4.flags |= 2097152);
            else {
              if (!d3) {
                if (b4.stateNode === null)
                  throw Error(p3(166));
                S3(b4);
                return null;
              }
              a3 = xh(uh.current);
              if (Gg(b4)) {
                d3 = b4.stateNode;
                c = b4.type;
                var f3 = b4.memoizedProps;
                d3[Of] = b4;
                d3[Pf] = f3;
                a3 = (b4.mode & 1) !== 0;
                switch (c) {
                  case "dialog":
                    D2("cancel", d3);
                    D2("close", d3);
                    break;
                  case "iframe":
                  case "object":
                  case "embed":
                    D2("load", d3);
                    break;
                  case "video":
                  case "audio":
                    for (e8 = 0; e8 < lf.length; e8++)
                      D2(lf[e8], d3);
                    break;
                  case "source":
                    D2("error", d3);
                    break;
                  case "img":
                  case "image":
                  case "link":
                    D2("error", d3);
                    D2("load", d3);
                    break;
                  case "details":
                    D2("toggle", d3);
                    break;
                  case "input":
                    Za(d3, f3);
                    D2("invalid", d3);
                    break;
                  case "select":
                    d3._wrapperState = { wasMultiple: !!f3.multiple };
                    D2("invalid", d3);
                    break;
                  case "textarea":
                    hb(d3, f3), D2("invalid", d3);
                }
                ub(c, f3);
                e8 = null;
                for (var g2 in f3)
                  if (f3.hasOwnProperty(g2)) {
                    var h4 = f3[g2];
                    g2 === "children" ? typeof h4 === "string" ? d3.textContent !== h4 && (f3.suppressHydrationWarning !== true && Af(d3.textContent, h4, a3), e8 = ["children", h4]) : typeof h4 === "number" && d3.textContent !== "" + h4 && (f3.suppressHydrationWarning !== true && Af(d3.textContent, h4, a3), e8 = ["children", "" + h4]) : ea.hasOwnProperty(g2) && h4 != null && g2 === "onScroll" && D2("scroll", d3);
                  }
                switch (c) {
                  case "input":
                    Va(d3);
                    db(d3, f3, true);
                    break;
                  case "textarea":
                    Va(d3);
                    jb(d3);
                    break;
                  case "select":
                  case "option":
                    break;
                  default:
                    typeof f3.onClick === "function" && (d3.onclick = Bf);
                }
                d3 = e8;
                b4.updateQueue = d3;
                d3 !== null && (b4.flags |= 4);
              } else {
                g2 = e8.nodeType === 9 ? e8 : e8.ownerDocument;
                a3 === "http://www.w3.org/1999/xhtml" && (a3 = kb(c));
                a3 === "http://www.w3.org/1999/xhtml" ? c === "script" ? (a3 = g2.createElement("div"), a3.innerHTML = "<script><\/script>", a3 = a3.removeChild(a3.firstChild)) : typeof d3.is === "string" ? a3 = g2.createElement(c, { is: d3.is }) : (a3 = g2.createElement(c), c === "select" && (g2 = a3, d3.multiple ? g2.multiple = true : d3.size && (g2.size = d3.size))) : a3 = g2.createElementNS(a3, c);
                a3[Of] = b4;
                a3[Pf] = d3;
                zj(a3, b4, false, false);
                b4.stateNode = a3;
                a: {
                  g2 = vb(c, d3);
                  switch (c) {
                    case "dialog":
                      D2("cancel", a3);
                      D2("close", a3);
                      e8 = d3;
                      break;
                    case "iframe":
                    case "object":
                    case "embed":
                      D2("load", a3);
                      e8 = d3;
                      break;
                    case "video":
                    case "audio":
                      for (e8 = 0; e8 < lf.length; e8++)
                        D2(lf[e8], a3);
                      e8 = d3;
                      break;
                    case "source":
                      D2("error", a3);
                      e8 = d3;
                      break;
                    case "img":
                    case "image":
                    case "link":
                      D2("error", a3);
                      D2("load", a3);
                      e8 = d3;
                      break;
                    case "details":
                      D2("toggle", a3);
                      e8 = d3;
                      break;
                    case "input":
                      Za(a3, d3);
                      e8 = Ya(a3, d3);
                      D2("invalid", a3);
                      break;
                    case "option":
                      e8 = d3;
                      break;
                    case "select":
                      a3._wrapperState = { wasMultiple: !!d3.multiple };
                      e8 = A2({}, d3, { value: void 0 });
                      D2("invalid", a3);
                      break;
                    case "textarea":
                      hb(a3, d3);
                      e8 = gb(a3, d3);
                      D2("invalid", a3);
                      break;
                    default:
                      e8 = d3;
                  }
                  ub(c, e8);
                  h4 = e8;
                  for (f3 in h4)
                    if (h4.hasOwnProperty(f3)) {
                      var k = h4[f3];
                      f3 === "style" ? sb(a3, k) : f3 === "dangerouslySetInnerHTML" ? (k = k ? k.__html : void 0, k != null && nb(a3, k)) : f3 === "children" ? typeof k === "string" ? (c !== "textarea" || k !== "") && ob(a3, k) : typeof k === "number" && ob(a3, "" + k) : f3 !== "suppressContentEditableWarning" && f3 !== "suppressHydrationWarning" && f3 !== "autoFocus" && (ea.hasOwnProperty(f3) ? k != null && f3 === "onScroll" && D2("scroll", a3) : k != null && ta(a3, f3, k, g2));
                    }
                  switch (c) {
                    case "input":
                      Va(a3);
                      db(a3, d3, false);
                      break;
                    case "textarea":
                      Va(a3);
                      jb(a3);
                      break;
                    case "option":
                      d3.value != null && a3.setAttribute("value", "" + Sa(d3.value));
                      break;
                    case "select":
                      a3.multiple = !!d3.multiple;
                      f3 = d3.value;
                      f3 != null ? fb(a3, !!d3.multiple, f3, false) : d3.defaultValue != null && fb(a3, !!d3.multiple, d3.defaultValue, true);
                      break;
                    default:
                      typeof e8.onClick === "function" && (a3.onclick = Bf);
                  }
                  switch (c) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                      d3 = !!d3.autoFocus;
                      break a;
                    case "img":
                      d3 = true;
                      break a;
                    default:
                      d3 = false;
                  }
                }
                d3 && (b4.flags |= 4);
              }
              b4.ref !== null && (b4.flags |= 512, b4.flags |= 2097152);
            }
            S3(b4);
            return null;
          case 6:
            if (a3 && b4.stateNode != null)
              Cj(a3, b4, a3.memoizedProps, d3);
            else {
              if (typeof d3 !== "string" && b4.stateNode === null)
                throw Error(p3(166));
              c = xh(wh.current);
              xh(uh.current);
              if (Gg(b4)) {
                d3 = b4.stateNode;
                c = b4.memoizedProps;
                d3[Of] = b4;
                if (f3 = d3.nodeValue !== c) {
                  if (a3 = xg, a3 !== null)
                    switch (a3.tag) {
                      case 3:
                        Af(d3.nodeValue, c, (a3.mode & 1) !== 0);
                        break;
                      case 5:
                        a3.memoizedProps.suppressHydrationWarning !== true && Af(d3.nodeValue, c, (a3.mode & 1) !== 0);
                    }
                }
                f3 && (b4.flags |= 4);
              } else
                d3 = (c.nodeType === 9 ? c : c.ownerDocument).createTextNode(d3), d3[Of] = b4, b4.stateNode = d3;
            }
            S3(b4);
            return null;
          case 13:
            E2(L2);
            d3 = b4.memoizedState;
            if (a3 === null || a3.memoizedState !== null && a3.memoizedState.dehydrated !== null) {
              if (I2 && yg !== null && (b4.mode & 1) !== 0 && (b4.flags & 128) === 0)
                Hg(), Ig(), b4.flags |= 98560, f3 = false;
              else if (f3 = Gg(b4), d3 !== null && d3.dehydrated !== null) {
                if (a3 === null) {
                  if (!f3)
                    throw Error(p3(318));
                  f3 = b4.memoizedState;
                  f3 = f3 !== null ? f3.dehydrated : null;
                  if (!f3)
                    throw Error(p3(317));
                  f3[Of] = b4;
                } else
                  Ig(), (b4.flags & 128) === 0 && (b4.memoizedState = null), b4.flags |= 4;
                S3(b4);
                f3 = false;
              } else
                zg !== null && (Fj(zg), zg = null), f3 = true;
              if (!f3)
                return b4.flags & 65536 ? b4 : null;
            }
            if ((b4.flags & 128) !== 0)
              return b4.lanes = c, b4;
            d3 = d3 !== null;
            d3 !== (a3 !== null && a3.memoizedState !== null) && d3 && (b4.child.flags |= 8192, (b4.mode & 1) !== 0 && (a3 === null || (L2.current & 1) !== 0 ? T2 === 0 && (T2 = 3) : tj()));
            b4.updateQueue !== null && (b4.flags |= 4);
            S3(b4);
            return null;
          case 4:
            return zh(), Aj(a3, b4), a3 === null && sf(b4.stateNode.containerInfo), S3(b4), null;
          case 10:
            return ah(b4.type._context), S3(b4), null;
          case 17:
            return Zf(b4.type) && $f(), S3(b4), null;
          case 19:
            E2(L2);
            f3 = b4.memoizedState;
            if (f3 === null)
              return S3(b4), null;
            d3 = (b4.flags & 128) !== 0;
            g2 = f3.rendering;
            if (g2 === null)
              if (d3)
                Dj(f3, false);
              else {
                if (T2 !== 0 || a3 !== null && (a3.flags & 128) !== 0)
                  for (a3 = b4.child; a3 !== null; ) {
                    g2 = Ch(a3);
                    if (g2 !== null) {
                      b4.flags |= 128;
                      Dj(f3, false);
                      d3 = g2.updateQueue;
                      d3 !== null && (b4.updateQueue = d3, b4.flags |= 4);
                      b4.subtreeFlags = 0;
                      d3 = c;
                      for (c = b4.child; c !== null; )
                        f3 = c, a3 = d3, f3.flags &= 14680066, g2 = f3.alternate, g2 === null ? (f3.childLanes = 0, f3.lanes = a3, f3.child = null, f3.subtreeFlags = 0, f3.memoizedProps = null, f3.memoizedState = null, f3.updateQueue = null, f3.dependencies = null, f3.stateNode = null) : (f3.childLanes = g2.childLanes, f3.lanes = g2.lanes, f3.child = g2.child, f3.subtreeFlags = 0, f3.deletions = null, f3.memoizedProps = g2.memoizedProps, f3.memoizedState = g2.memoizedState, f3.updateQueue = g2.updateQueue, f3.type = g2.type, a3 = g2.dependencies, f3.dependencies = a3 === null ? null : { lanes: a3.lanes, firstContext: a3.firstContext }), c = c.sibling;
                      G2(L2, L2.current & 1 | 2);
                      return b4.child;
                    }
                    a3 = a3.sibling;
                  }
                f3.tail !== null && B3() > Gj && (b4.flags |= 128, d3 = true, Dj(f3, false), b4.lanes = 4194304);
              }
            else {
              if (!d3)
                if (a3 = Ch(g2), a3 !== null) {
                  if (b4.flags |= 128, d3 = true, c = a3.updateQueue, c !== null && (b4.updateQueue = c, b4.flags |= 4), Dj(f3, true), f3.tail === null && f3.tailMode === "hidden" && !g2.alternate && !I2)
                    return S3(b4), null;
                } else
                  2 * B3() - f3.renderingStartTime > Gj && c !== 1073741824 && (b4.flags |= 128, d3 = true, Dj(f3, false), b4.lanes = 4194304);
              f3.isBackwards ? (g2.sibling = b4.child, b4.child = g2) : (c = f3.last, c !== null ? c.sibling = g2 : b4.child = g2, f3.last = g2);
            }
            if (f3.tail !== null)
              return b4 = f3.tail, f3.rendering = b4, f3.tail = b4.sibling, f3.renderingStartTime = B3(), b4.sibling = null, c = L2.current, G2(L2, d3 ? c & 1 | 2 : c & 1), b4;
            S3(b4);
            return null;
          case 22:
          case 23:
            return Hj(), d3 = b4.memoizedState !== null, a3 !== null && a3.memoizedState !== null !== d3 && (b4.flags |= 8192), d3 && (b4.mode & 1) !== 0 ? (fj & 1073741824) !== 0 && (S3(b4), b4.subtreeFlags & 6 && (b4.flags |= 8192)) : S3(b4), null;
          case 24:
            return null;
          case 25:
            return null;
        }
        throw Error(p3(156, b4.tag));
      }
      function Ij(a3, b4) {
        wg(b4);
        switch (b4.tag) {
          case 1:
            return Zf(b4.type) && $f(), a3 = b4.flags, a3 & 65536 ? (b4.flags = a3 & -65537 | 128, b4) : null;
          case 3:
            return zh(), E2(Wf), E2(H), Eh(), a3 = b4.flags, (a3 & 65536) !== 0 && (a3 & 128) === 0 ? (b4.flags = a3 & -65537 | 128, b4) : null;
          case 5:
            return Bh(b4), null;
          case 13:
            E2(L2);
            a3 = b4.memoizedState;
            if (a3 !== null && a3.dehydrated !== null) {
              if (b4.alternate === null)
                throw Error(p3(340));
              Ig();
            }
            a3 = b4.flags;
            return a3 & 65536 ? (b4.flags = a3 & -65537 | 128, b4) : null;
          case 19:
            return E2(L2), null;
          case 4:
            return zh(), null;
          case 10:
            return ah(b4.type._context), null;
          case 22:
          case 23:
            return Hj(), null;
          case 24:
            return null;
          default:
            return null;
        }
      }
      var Jj = false;
      var U = false;
      var Kj = typeof WeakSet === "function" ? WeakSet : Set;
      var V2 = null;
      function Lj(a3, b4) {
        var c = a3.ref;
        if (c !== null)
          if (typeof c === "function")
            try {
              c(null);
            } catch (d3) {
              W(a3, b4, d3);
            }
          else
            c.current = null;
      }
      function Mj(a3, b4, c) {
        try {
          c();
        } catch (d3) {
          W(a3, b4, d3);
        }
      }
      var Nj = false;
      function Oj(a3, b4) {
        Cf = dd;
        a3 = Me();
        if (Ne(a3)) {
          if ("selectionStart" in a3)
            var c = { start: a3.selectionStart, end: a3.selectionEnd };
          else
            a: {
              c = (c = a3.ownerDocument) && c.defaultView || window;
              var d3 = c.getSelection && c.getSelection();
              if (d3 && d3.rangeCount !== 0) {
                c = d3.anchorNode;
                var e8 = d3.anchorOffset, f3 = d3.focusNode;
                d3 = d3.focusOffset;
                try {
                  c.nodeType, f3.nodeType;
                } catch (F) {
                  c = null;
                  break a;
                }
                var g2 = 0, h4 = -1, k = -1, l5 = 0, m4 = 0, q = a3, r4 = null;
                b:
                  for (; ; ) {
                    for (var y2; ; ) {
                      q !== c || e8 !== 0 && q.nodeType !== 3 || (h4 = g2 + e8);
                      q !== f3 || d3 !== 0 && q.nodeType !== 3 || (k = g2 + d3);
                      q.nodeType === 3 && (g2 += q.nodeValue.length);
                      if ((y2 = q.firstChild) === null)
                        break;
                      r4 = q;
                      q = y2;
                    }
                    for (; ; ) {
                      if (q === a3)
                        break b;
                      r4 === c && ++l5 === e8 && (h4 = g2);
                      r4 === f3 && ++m4 === d3 && (k = g2);
                      if ((y2 = q.nextSibling) !== null)
                        break;
                      q = r4;
                      r4 = q.parentNode;
                    }
                    q = y2;
                  }
                c = h4 === -1 || k === -1 ? null : { start: h4, end: k };
              } else
                c = null;
            }
          c = c || { start: 0, end: 0 };
        } else
          c = null;
        Df = { focusedElem: a3, selectionRange: c };
        dd = false;
        for (V2 = b4; V2 !== null; )
          if (b4 = V2, a3 = b4.child, (b4.subtreeFlags & 1028) !== 0 && a3 !== null)
            a3.return = b4, V2 = a3;
          else
            for (; V2 !== null; ) {
              b4 = V2;
              try {
                var n3 = b4.alternate;
                if ((b4.flags & 1024) !== 0)
                  switch (b4.tag) {
                    case 0:
                    case 11:
                    case 15:
                      break;
                    case 1:
                      if (n3 !== null) {
                        var t6 = n3.memoizedProps, J = n3.memoizedState, x3 = b4.stateNode, w3 = x3.getSnapshotBeforeUpdate(b4.elementType === b4.type ? t6 : Ci(b4.type, t6), J);
                        x3.__reactInternalSnapshotBeforeUpdate = w3;
                      }
                      break;
                    case 3:
                      var u3 = b4.stateNode.containerInfo;
                      u3.nodeType === 1 ? u3.textContent = "" : u3.nodeType === 9 && u3.documentElement && u3.removeChild(u3.documentElement);
                      break;
                    case 5:
                    case 6:
                    case 4:
                    case 17:
                      break;
                    default:
                      throw Error(p3(163));
                  }
              } catch (F) {
                W(b4, b4.return, F);
              }
              a3 = b4.sibling;
              if (a3 !== null) {
                a3.return = b4.return;
                V2 = a3;
                break;
              }
              V2 = b4.return;
            }
        n3 = Nj;
        Nj = false;
        return n3;
      }
      function Pj(a3, b4, c) {
        var d3 = b4.updateQueue;
        d3 = d3 !== null ? d3.lastEffect : null;
        if (d3 !== null) {
          var e8 = d3 = d3.next;
          do {
            if ((e8.tag & a3) === a3) {
              var f3 = e8.destroy;
              e8.destroy = void 0;
              f3 !== void 0 && Mj(b4, c, f3);
            }
            e8 = e8.next;
          } while (e8 !== d3);
        }
      }
      function Qj(a3, b4) {
        b4 = b4.updateQueue;
        b4 = b4 !== null ? b4.lastEffect : null;
        if (b4 !== null) {
          var c = b4 = b4.next;
          do {
            if ((c.tag & a3) === a3) {
              var d3 = c.create;
              c.destroy = d3();
            }
            c = c.next;
          } while (c !== b4);
        }
      }
      function Rj(a3) {
        var b4 = a3.ref;
        if (b4 !== null) {
          var c = a3.stateNode;
          switch (a3.tag) {
            case 5:
              a3 = c;
              break;
            default:
              a3 = c;
          }
          typeof b4 === "function" ? b4(a3) : b4.current = a3;
        }
      }
      function Sj(a3) {
        var b4 = a3.alternate;
        b4 !== null && (a3.alternate = null, Sj(b4));
        a3.child = null;
        a3.deletions = null;
        a3.sibling = null;
        a3.tag === 5 && (b4 = a3.stateNode, b4 !== null && (delete b4[Of], delete b4[Pf], delete b4[of], delete b4[Qf], delete b4[Rf]));
        a3.stateNode = null;
        a3.return = null;
        a3.dependencies = null;
        a3.memoizedProps = null;
        a3.memoizedState = null;
        a3.pendingProps = null;
        a3.stateNode = null;
        a3.updateQueue = null;
      }
      function Tj(a3) {
        return a3.tag === 5 || a3.tag === 3 || a3.tag === 4;
      }
      function Uj(a3) {
        a:
          for (; ; ) {
            for (; a3.sibling === null; ) {
              if (a3.return === null || Tj(a3.return))
                return null;
              a3 = a3.return;
            }
            a3.sibling.return = a3.return;
            for (a3 = a3.sibling; a3.tag !== 5 && a3.tag !== 6 && a3.tag !== 18; ) {
              if (a3.flags & 2)
                continue a;
              if (a3.child === null || a3.tag === 4)
                continue a;
              else
                a3.child.return = a3, a3 = a3.child;
            }
            if (!(a3.flags & 2))
              return a3.stateNode;
          }
      }
      function Vj(a3, b4, c) {
        var d3 = a3.tag;
        if (d3 === 5 || d3 === 6)
          a3 = a3.stateNode, b4 ? c.nodeType === 8 ? c.parentNode.insertBefore(a3, b4) : c.insertBefore(a3, b4) : (c.nodeType === 8 ? (b4 = c.parentNode, b4.insertBefore(a3, c)) : (b4 = c, b4.appendChild(a3)), c = c._reactRootContainer, c !== null && c !== void 0 || b4.onclick !== null || (b4.onclick = Bf));
        else if (d3 !== 4 && (a3 = a3.child, a3 !== null))
          for (Vj(a3, b4, c), a3 = a3.sibling; a3 !== null; )
            Vj(a3, b4, c), a3 = a3.sibling;
      }
      function Wj(a3, b4, c) {
        var d3 = a3.tag;
        if (d3 === 5 || d3 === 6)
          a3 = a3.stateNode, b4 ? c.insertBefore(a3, b4) : c.appendChild(a3);
        else if (d3 !== 4 && (a3 = a3.child, a3 !== null))
          for (Wj(a3, b4, c), a3 = a3.sibling; a3 !== null; )
            Wj(a3, b4, c), a3 = a3.sibling;
      }
      var X = null;
      var Xj = false;
      function Yj(a3, b4, c) {
        for (c = c.child; c !== null; )
          Zj(a3, b4, c), c = c.sibling;
      }
      function Zj(a3, b4, c) {
        if (lc && typeof lc.onCommitFiberUnmount === "function")
          try {
            lc.onCommitFiberUnmount(kc, c);
          } catch (h4) {
          }
        switch (c.tag) {
          case 5:
            U || Lj(c, b4);
          case 6:
            var d3 = X, e8 = Xj;
            X = null;
            Yj(a3, b4, c);
            X = d3;
            Xj = e8;
            X !== null && (Xj ? (a3 = X, c = c.stateNode, a3.nodeType === 8 ? a3.parentNode.removeChild(c) : a3.removeChild(c)) : X.removeChild(c.stateNode));
            break;
          case 18:
            X !== null && (Xj ? (a3 = X, c = c.stateNode, a3.nodeType === 8 ? Kf(a3.parentNode, c) : a3.nodeType === 1 && Kf(a3, c), bd(a3)) : Kf(X, c.stateNode));
            break;
          case 4:
            d3 = X;
            e8 = Xj;
            X = c.stateNode.containerInfo;
            Xj = true;
            Yj(a3, b4, c);
            X = d3;
            Xj = e8;
            break;
          case 0:
          case 11:
          case 14:
          case 15:
            if (!U && (d3 = c.updateQueue, d3 !== null && (d3 = d3.lastEffect, d3 !== null))) {
              e8 = d3 = d3.next;
              do {
                var f3 = e8, g2 = f3.destroy;
                f3 = f3.tag;
                g2 !== void 0 && ((f3 & 2) !== 0 ? Mj(c, b4, g2) : (f3 & 4) !== 0 && Mj(c, b4, g2));
                e8 = e8.next;
              } while (e8 !== d3);
            }
            Yj(a3, b4, c);
            break;
          case 1:
            if (!U && (Lj(c, b4), d3 = c.stateNode, typeof d3.componentWillUnmount === "function"))
              try {
                d3.props = c.memoizedProps, d3.state = c.memoizedState, d3.componentWillUnmount();
              } catch (h4) {
                W(c, b4, h4);
              }
            Yj(a3, b4, c);
            break;
          case 21:
            Yj(a3, b4, c);
            break;
          case 22:
            c.mode & 1 ? (U = (d3 = U) || c.memoizedState !== null, Yj(a3, b4, c), U = d3) : Yj(a3, b4, c);
            break;
          default:
            Yj(a3, b4, c);
        }
      }
      function ak(a3) {
        var b4 = a3.updateQueue;
        if (b4 !== null) {
          a3.updateQueue = null;
          var c = a3.stateNode;
          c === null && (c = a3.stateNode = new Kj());
          b4.forEach(function(b5) {
            var d3 = bk.bind(null, a3, b5);
            c.has(b5) || (c.add(b5), b5.then(d3, d3));
          });
        }
      }
      function ck(a3, b4) {
        var c = b4.deletions;
        if (c !== null)
          for (var d3 = 0; d3 < c.length; d3++) {
            var e8 = c[d3];
            try {
              var f3 = a3, g2 = b4, h4 = g2;
              a:
                for (; h4 !== null; ) {
                  switch (h4.tag) {
                    case 5:
                      X = h4.stateNode;
                      Xj = false;
                      break a;
                    case 3:
                      X = h4.stateNode.containerInfo;
                      Xj = true;
                      break a;
                    case 4:
                      X = h4.stateNode.containerInfo;
                      Xj = true;
                      break a;
                  }
                  h4 = h4.return;
                }
              if (X === null)
                throw Error(p3(160));
              Zj(f3, g2, e8);
              X = null;
              Xj = false;
              var k = e8.alternate;
              k !== null && (k.return = null);
              e8.return = null;
            } catch (l5) {
              W(e8, b4, l5);
            }
          }
        if (b4.subtreeFlags & 12854)
          for (b4 = b4.child; b4 !== null; )
            dk(b4, a3), b4 = b4.sibling;
      }
      function dk(a3, b4) {
        var c = a3.alternate, d3 = a3.flags;
        switch (a3.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            ck(b4, a3);
            ek(a3);
            if (d3 & 4) {
              try {
                Pj(3, a3, a3.return), Qj(3, a3);
              } catch (t6) {
                W(a3, a3.return, t6);
              }
              try {
                Pj(5, a3, a3.return);
              } catch (t6) {
                W(a3, a3.return, t6);
              }
            }
            break;
          case 1:
            ck(b4, a3);
            ek(a3);
            d3 & 512 && c !== null && Lj(c, c.return);
            break;
          case 5:
            ck(b4, a3);
            ek(a3);
            d3 & 512 && c !== null && Lj(c, c.return);
            if (a3.flags & 32) {
              var e8 = a3.stateNode;
              try {
                ob(e8, "");
              } catch (t6) {
                W(a3, a3.return, t6);
              }
            }
            if (d3 & 4 && (e8 = a3.stateNode, e8 != null)) {
              var f3 = a3.memoizedProps, g2 = c !== null ? c.memoizedProps : f3, h4 = a3.type, k = a3.updateQueue;
              a3.updateQueue = null;
              if (k !== null)
                try {
                  h4 === "input" && f3.type === "radio" && f3.name != null && ab(e8, f3);
                  vb(h4, g2);
                  var l5 = vb(h4, f3);
                  for (g2 = 0; g2 < k.length; g2 += 2) {
                    var m4 = k[g2], q = k[g2 + 1];
                    m4 === "style" ? sb(e8, q) : m4 === "dangerouslySetInnerHTML" ? nb(e8, q) : m4 === "children" ? ob(e8, q) : ta(e8, m4, q, l5);
                  }
                  switch (h4) {
                    case "input":
                      bb(e8, f3);
                      break;
                    case "textarea":
                      ib(e8, f3);
                      break;
                    case "select":
                      var r4 = e8._wrapperState.wasMultiple;
                      e8._wrapperState.wasMultiple = !!f3.multiple;
                      var y2 = f3.value;
                      y2 != null ? fb(e8, !!f3.multiple, y2, false) : r4 !== !!f3.multiple && (f3.defaultValue != null ? fb(e8, !!f3.multiple, f3.defaultValue, true) : fb(e8, !!f3.multiple, f3.multiple ? [] : "", false));
                  }
                  e8[Pf] = f3;
                } catch (t6) {
                  W(a3, a3.return, t6);
                }
            }
            break;
          case 6:
            ck(b4, a3);
            ek(a3);
            if (d3 & 4) {
              if (a3.stateNode === null)
                throw Error(p3(162));
              e8 = a3.stateNode;
              f3 = a3.memoizedProps;
              try {
                e8.nodeValue = f3;
              } catch (t6) {
                W(a3, a3.return, t6);
              }
            }
            break;
          case 3:
            ck(b4, a3);
            ek(a3);
            if (d3 & 4 && c !== null && c.memoizedState.isDehydrated)
              try {
                bd(b4.containerInfo);
              } catch (t6) {
                W(a3, a3.return, t6);
              }
            break;
          case 4:
            ck(b4, a3);
            ek(a3);
            break;
          case 13:
            ck(b4, a3);
            ek(a3);
            e8 = a3.child;
            e8.flags & 8192 && (f3 = e8.memoizedState !== null, e8.stateNode.isHidden = f3, !f3 || e8.alternate !== null && e8.alternate.memoizedState !== null || (fk = B3()));
            d3 & 4 && ak(a3);
            break;
          case 22:
            m4 = c !== null && c.memoizedState !== null;
            a3.mode & 1 ? (U = (l5 = U) || m4, ck(b4, a3), U = l5) : ck(b4, a3);
            ek(a3);
            if (d3 & 8192) {
              l5 = a3.memoizedState !== null;
              if ((a3.stateNode.isHidden = l5) && !m4 && (a3.mode & 1) !== 0)
                for (V2 = a3, m4 = a3.child; m4 !== null; ) {
                  for (q = V2 = m4; V2 !== null; ) {
                    r4 = V2;
                    y2 = r4.child;
                    switch (r4.tag) {
                      case 0:
                      case 11:
                      case 14:
                      case 15:
                        Pj(4, r4, r4.return);
                        break;
                      case 1:
                        Lj(r4, r4.return);
                        var n3 = r4.stateNode;
                        if (typeof n3.componentWillUnmount === "function") {
                          d3 = r4;
                          c = r4.return;
                          try {
                            b4 = d3, n3.props = b4.memoizedProps, n3.state = b4.memoizedState, n3.componentWillUnmount();
                          } catch (t6) {
                            W(d3, c, t6);
                          }
                        }
                        break;
                      case 5:
                        Lj(r4, r4.return);
                        break;
                      case 22:
                        if (r4.memoizedState !== null) {
                          gk(q);
                          continue;
                        }
                    }
                    y2 !== null ? (y2.return = r4, V2 = y2) : gk(q);
                  }
                  m4 = m4.sibling;
                }
              a:
                for (m4 = null, q = a3; ; ) {
                  if (q.tag === 5) {
                    if (m4 === null) {
                      m4 = q;
                      try {
                        e8 = q.stateNode, l5 ? (f3 = e8.style, typeof f3.setProperty === "function" ? f3.setProperty("display", "none", "important") : f3.display = "none") : (h4 = q.stateNode, k = q.memoizedProps.style, g2 = k !== void 0 && k !== null && k.hasOwnProperty("display") ? k.display : null, h4.style.display = rb("display", g2));
                      } catch (t6) {
                        W(a3, a3.return, t6);
                      }
                    }
                  } else if (q.tag === 6) {
                    if (m4 === null)
                      try {
                        q.stateNode.nodeValue = l5 ? "" : q.memoizedProps;
                      } catch (t6) {
                        W(a3, a3.return, t6);
                      }
                  } else if ((q.tag !== 22 && q.tag !== 23 || q.memoizedState === null || q === a3) && q.child !== null) {
                    q.child.return = q;
                    q = q.child;
                    continue;
                  }
                  if (q === a3)
                    break a;
                  for (; q.sibling === null; ) {
                    if (q.return === null || q.return === a3)
                      break a;
                    m4 === q && (m4 = null);
                    q = q.return;
                  }
                  m4 === q && (m4 = null);
                  q.sibling.return = q.return;
                  q = q.sibling;
                }
            }
            break;
          case 19:
            ck(b4, a3);
            ek(a3);
            d3 & 4 && ak(a3);
            break;
          case 21:
            break;
          default:
            ck(b4, a3), ek(a3);
        }
      }
      function ek(a3) {
        var b4 = a3.flags;
        if (b4 & 2) {
          try {
            a: {
              for (var c = a3.return; c !== null; ) {
                if (Tj(c)) {
                  var d3 = c;
                  break a;
                }
                c = c.return;
              }
              throw Error(p3(160));
            }
            switch (d3.tag) {
              case 5:
                var e8 = d3.stateNode;
                d3.flags & 32 && (ob(e8, ""), d3.flags &= -33);
                var f3 = Uj(a3);
                Wj(a3, f3, e8);
                break;
              case 3:
              case 4:
                var g2 = d3.stateNode.containerInfo, h4 = Uj(a3);
                Vj(a3, h4, g2);
                break;
              default:
                throw Error(p3(161));
            }
          } catch (k) {
            W(a3, a3.return, k);
          }
          a3.flags &= -3;
        }
        b4 & 4096 && (a3.flags &= -4097);
      }
      function hk(a3, b4, c) {
        V2 = a3;
        ik(a3, b4, c);
      }
      function ik(a3, b4, c) {
        for (var d3 = (a3.mode & 1) !== 0; V2 !== null; ) {
          var e8 = V2, f3 = e8.child;
          if (e8.tag === 22 && d3) {
            var g2 = e8.memoizedState !== null || Jj;
            if (!g2) {
              var h4 = e8.alternate, k = h4 !== null && h4.memoizedState !== null || U;
              h4 = Jj;
              var l5 = U;
              Jj = g2;
              if ((U = k) && !l5)
                for (V2 = e8; V2 !== null; )
                  g2 = V2, k = g2.child, g2.tag === 22 && g2.memoizedState !== null ? jk(e8) : k !== null ? (k.return = g2, V2 = k) : jk(e8);
              for (; f3 !== null; )
                V2 = f3, ik(f3, b4, c), f3 = f3.sibling;
              V2 = e8;
              Jj = h4;
              U = l5;
            }
            kk(a3, b4, c);
          } else
            (e8.subtreeFlags & 8772) !== 0 && f3 !== null ? (f3.return = e8, V2 = f3) : kk(a3, b4, c);
        }
      }
      function kk(a3) {
        for (; V2 !== null; ) {
          var b4 = V2;
          if ((b4.flags & 8772) !== 0) {
            var c = b4.alternate;
            try {
              if ((b4.flags & 8772) !== 0)
                switch (b4.tag) {
                  case 0:
                  case 11:
                  case 15:
                    U || Qj(5, b4);
                    break;
                  case 1:
                    var d3 = b4.stateNode;
                    if (b4.flags & 4 && !U)
                      if (c === null)
                        d3.componentDidMount();
                      else {
                        var e8 = b4.elementType === b4.type ? c.memoizedProps : Ci(b4.type, c.memoizedProps);
                        d3.componentDidUpdate(e8, c.memoizedState, d3.__reactInternalSnapshotBeforeUpdate);
                      }
                    var f3 = b4.updateQueue;
                    f3 !== null && sh(b4, f3, d3);
                    break;
                  case 3:
                    var g2 = b4.updateQueue;
                    if (g2 !== null) {
                      c = null;
                      if (b4.child !== null)
                        switch (b4.child.tag) {
                          case 5:
                            c = b4.child.stateNode;
                            break;
                          case 1:
                            c = b4.child.stateNode;
                        }
                      sh(b4, g2, c);
                    }
                    break;
                  case 5:
                    var h4 = b4.stateNode;
                    if (c === null && b4.flags & 4) {
                      c = h4;
                      var k = b4.memoizedProps;
                      switch (b4.type) {
                        case "button":
                        case "input":
                        case "select":
                        case "textarea":
                          k.autoFocus && c.focus();
                          break;
                        case "img":
                          k.src && (c.src = k.src);
                      }
                    }
                    break;
                  case 6:
                    break;
                  case 4:
                    break;
                  case 12:
                    break;
                  case 13:
                    if (b4.memoizedState === null) {
                      var l5 = b4.alternate;
                      if (l5 !== null) {
                        var m4 = l5.memoizedState;
                        if (m4 !== null) {
                          var q = m4.dehydrated;
                          q !== null && bd(q);
                        }
                      }
                    }
                    break;
                  case 19:
                  case 17:
                  case 21:
                  case 22:
                  case 23:
                  case 25:
                    break;
                  default:
                    throw Error(p3(163));
                }
              U || b4.flags & 512 && Rj(b4);
            } catch (r4) {
              W(b4, b4.return, r4);
            }
          }
          if (b4 === a3) {
            V2 = null;
            break;
          }
          c = b4.sibling;
          if (c !== null) {
            c.return = b4.return;
            V2 = c;
            break;
          }
          V2 = b4.return;
        }
      }
      function gk(a3) {
        for (; V2 !== null; ) {
          var b4 = V2;
          if (b4 === a3) {
            V2 = null;
            break;
          }
          var c = b4.sibling;
          if (c !== null) {
            c.return = b4.return;
            V2 = c;
            break;
          }
          V2 = b4.return;
        }
      }
      function jk(a3) {
        for (; V2 !== null; ) {
          var b4 = V2;
          try {
            switch (b4.tag) {
              case 0:
              case 11:
              case 15:
                var c = b4.return;
                try {
                  Qj(4, b4);
                } catch (k) {
                  W(b4, c, k);
                }
                break;
              case 1:
                var d3 = b4.stateNode;
                if (typeof d3.componentDidMount === "function") {
                  var e8 = b4.return;
                  try {
                    d3.componentDidMount();
                  } catch (k) {
                    W(b4, e8, k);
                  }
                }
                var f3 = b4.return;
                try {
                  Rj(b4);
                } catch (k) {
                  W(b4, f3, k);
                }
                break;
              case 5:
                var g2 = b4.return;
                try {
                  Rj(b4);
                } catch (k) {
                  W(b4, g2, k);
                }
            }
          } catch (k) {
            W(b4, b4.return, k);
          }
          if (b4 === a3) {
            V2 = null;
            break;
          }
          var h4 = b4.sibling;
          if (h4 !== null) {
            h4.return = b4.return;
            V2 = h4;
            break;
          }
          V2 = b4.return;
        }
      }
      var lk = Math.ceil;
      var mk = ua.ReactCurrentDispatcher;
      var nk = ua.ReactCurrentOwner;
      var ok = ua.ReactCurrentBatchConfig;
      var K3 = 0;
      var Q2 = null;
      var Y = null;
      var Z = 0;
      var fj = 0;
      var ej = Uf(0);
      var T2 = 0;
      var pk = null;
      var rh = 0;
      var qk = 0;
      var rk = 0;
      var sk = null;
      var tk = null;
      var fk = 0;
      var Gj = Infinity;
      var uk = null;
      var Oi = false;
      var Pi = null;
      var Ri = null;
      var vk = false;
      var wk = null;
      var xk = 0;
      var yk = 0;
      var zk = null;
      var Ak = -1;
      var Bk = 0;
      function R3() {
        return (K3 & 6) !== 0 ? B3() : Ak !== -1 ? Ak : Ak = B3();
      }
      function yi(a3) {
        if ((a3.mode & 1) === 0)
          return 1;
        if ((K3 & 2) !== 0 && Z !== 0)
          return Z & -Z;
        if (Kg.transition !== null)
          return Bk === 0 && (Bk = yc()), Bk;
        a3 = C2;
        if (a3 !== 0)
          return a3;
        a3 = window.event;
        a3 = a3 === void 0 ? 16 : jd(a3.type);
        return a3;
      }
      function gi(a3, b4, c, d3) {
        if (50 < yk)
          throw yk = 0, zk = null, Error(p3(185));
        Ac(a3, c, d3);
        if ((K3 & 2) === 0 || a3 !== Q2)
          a3 === Q2 && ((K3 & 2) === 0 && (qk |= c), T2 === 4 && Ck(a3, Z)), Dk(a3, d3), c === 1 && K3 === 0 && (b4.mode & 1) === 0 && (Gj = B3() + 500, fg && jg());
      }
      function Dk(a3, b4) {
        var c = a3.callbackNode;
        wc(a3, b4);
        var d3 = uc(a3, a3 === Q2 ? Z : 0);
        if (d3 === 0)
          c !== null && bc(c), a3.callbackNode = null, a3.callbackPriority = 0;
        else if (b4 = d3 & -d3, a3.callbackPriority !== b4) {
          c != null && bc(c);
          if (b4 === 1)
            a3.tag === 0 ? ig(Ek.bind(null, a3)) : hg(Ek.bind(null, a3)), Jf(function() {
              (K3 & 6) === 0 && jg();
            }), c = null;
          else {
            switch (Dc(d3)) {
              case 1:
                c = fc;
                break;
              case 4:
                c = gc;
                break;
              case 16:
                c = hc;
                break;
              case 536870912:
                c = jc;
                break;
              default:
                c = hc;
            }
            c = Fk(c, Gk.bind(null, a3));
          }
          a3.callbackPriority = b4;
          a3.callbackNode = c;
        }
      }
      function Gk(a3, b4) {
        Ak = -1;
        Bk = 0;
        if ((K3 & 6) !== 0)
          throw Error(p3(327));
        var c = a3.callbackNode;
        if (Hk() && a3.callbackNode !== c)
          return null;
        var d3 = uc(a3, a3 === Q2 ? Z : 0);
        if (d3 === 0)
          return null;
        if ((d3 & 30) !== 0 || (d3 & a3.expiredLanes) !== 0 || b4)
          b4 = Ik(a3, d3);
        else {
          b4 = d3;
          var e8 = K3;
          K3 |= 2;
          var f3 = Jk();
          if (Q2 !== a3 || Z !== b4)
            uk = null, Gj = B3() + 500, Kk(a3, b4);
          do
            try {
              Lk();
              break;
            } catch (h4) {
              Mk(a3, h4);
            }
          while (1);
          $g();
          mk.current = f3;
          K3 = e8;
          Y !== null ? b4 = 0 : (Q2 = null, Z = 0, b4 = T2);
        }
        if (b4 !== 0) {
          b4 === 2 && (e8 = xc(a3), e8 !== 0 && (d3 = e8, b4 = Nk(a3, e8)));
          if (b4 === 1)
            throw c = pk, Kk(a3, 0), Ck(a3, d3), Dk(a3, B3()), c;
          if (b4 === 6)
            Ck(a3, d3);
          else {
            e8 = a3.current.alternate;
            if ((d3 & 30) === 0 && !Ok(e8) && (b4 = Ik(a3, d3), b4 === 2 && (f3 = xc(a3), f3 !== 0 && (d3 = f3, b4 = Nk(a3, f3))), b4 === 1))
              throw c = pk, Kk(a3, 0), Ck(a3, d3), Dk(a3, B3()), c;
            a3.finishedWork = e8;
            a3.finishedLanes = d3;
            switch (b4) {
              case 0:
              case 1:
                throw Error(p3(345));
              case 2:
                Pk(a3, tk, uk);
                break;
              case 3:
                Ck(a3, d3);
                if ((d3 & 130023424) === d3 && (b4 = fk + 500 - B3(), 10 < b4)) {
                  if (uc(a3, 0) !== 0)
                    break;
                  e8 = a3.suspendedLanes;
                  if ((e8 & d3) !== d3) {
                    R3();
                    a3.pingedLanes |= a3.suspendedLanes & e8;
                    break;
                  }
                  a3.timeoutHandle = Ff(Pk.bind(null, a3, tk, uk), b4);
                  break;
                }
                Pk(a3, tk, uk);
                break;
              case 4:
                Ck(a3, d3);
                if ((d3 & 4194240) === d3)
                  break;
                b4 = a3.eventTimes;
                for (e8 = -1; 0 < d3; ) {
                  var g2 = 31 - oc(d3);
                  f3 = 1 << g2;
                  g2 = b4[g2];
                  g2 > e8 && (e8 = g2);
                  d3 &= ~f3;
                }
                d3 = e8;
                d3 = B3() - d3;
                d3 = (120 > d3 ? 120 : 480 > d3 ? 480 : 1080 > d3 ? 1080 : 1920 > d3 ? 1920 : 3e3 > d3 ? 3e3 : 4320 > d3 ? 4320 : 1960 * lk(d3 / 1960)) - d3;
                if (10 < d3) {
                  a3.timeoutHandle = Ff(Pk.bind(null, a3, tk, uk), d3);
                  break;
                }
                Pk(a3, tk, uk);
                break;
              case 5:
                Pk(a3, tk, uk);
                break;
              default:
                throw Error(p3(329));
            }
          }
        }
        Dk(a3, B3());
        return a3.callbackNode === c ? Gk.bind(null, a3) : null;
      }
      function Nk(a3, b4) {
        var c = sk;
        a3.current.memoizedState.isDehydrated && (Kk(a3, b4).flags |= 256);
        a3 = Ik(a3, b4);
        a3 !== 2 && (b4 = tk, tk = c, b4 !== null && Fj(b4));
        return a3;
      }
      function Fj(a3) {
        tk === null ? tk = a3 : tk.push.apply(tk, a3);
      }
      function Ok(a3) {
        for (var b4 = a3; ; ) {
          if (b4.flags & 16384) {
            var c = b4.updateQueue;
            if (c !== null && (c = c.stores, c !== null))
              for (var d3 = 0; d3 < c.length; d3++) {
                var e8 = c[d3], f3 = e8.getSnapshot;
                e8 = e8.value;
                try {
                  if (!He(f3(), e8))
                    return false;
                } catch (g2) {
                  return false;
                }
              }
          }
          c = b4.child;
          if (b4.subtreeFlags & 16384 && c !== null)
            c.return = b4, b4 = c;
          else {
            if (b4 === a3)
              break;
            for (; b4.sibling === null; ) {
              if (b4.return === null || b4.return === a3)
                return true;
              b4 = b4.return;
            }
            b4.sibling.return = b4.return;
            b4 = b4.sibling;
          }
        }
        return true;
      }
      function Ck(a3, b4) {
        b4 &= ~rk;
        b4 &= ~qk;
        a3.suspendedLanes |= b4;
        a3.pingedLanes &= ~b4;
        for (a3 = a3.expirationTimes; 0 < b4; ) {
          var c = 31 - oc(b4), d3 = 1 << c;
          a3[c] = -1;
          b4 &= ~d3;
        }
      }
      function Ek(a3) {
        if ((K3 & 6) !== 0)
          throw Error(p3(327));
        Hk();
        var b4 = uc(a3, 0);
        if ((b4 & 1) === 0)
          return Dk(a3, B3()), null;
        var c = Ik(a3, b4);
        if (a3.tag !== 0 && c === 2) {
          var d3 = xc(a3);
          d3 !== 0 && (b4 = d3, c = Nk(a3, d3));
        }
        if (c === 1)
          throw c = pk, Kk(a3, 0), Ck(a3, b4), Dk(a3, B3()), c;
        if (c === 6)
          throw Error(p3(345));
        a3.finishedWork = a3.current.alternate;
        a3.finishedLanes = b4;
        Pk(a3, tk, uk);
        Dk(a3, B3());
        return null;
      }
      function Qk(a3, b4) {
        var c = K3;
        K3 |= 1;
        try {
          return a3(b4);
        } finally {
          K3 = c, K3 === 0 && (Gj = B3() + 500, fg && jg());
        }
      }
      function Rk(a3) {
        wk !== null && wk.tag === 0 && (K3 & 6) === 0 && Hk();
        var b4 = K3;
        K3 |= 1;
        var c = ok.transition, d3 = C2;
        try {
          if (ok.transition = null, C2 = 1, a3)
            return a3();
        } finally {
          C2 = d3, ok.transition = c, K3 = b4, (K3 & 6) === 0 && jg();
        }
      }
      function Hj() {
        fj = ej.current;
        E2(ej);
      }
      function Kk(a3, b4) {
        a3.finishedWork = null;
        a3.finishedLanes = 0;
        var c = a3.timeoutHandle;
        c !== -1 && (a3.timeoutHandle = -1, Gf(c));
        if (Y !== null)
          for (c = Y.return; c !== null; ) {
            var d3 = c;
            wg(d3);
            switch (d3.tag) {
              case 1:
                d3 = d3.type.childContextTypes;
                d3 !== null && d3 !== void 0 && $f();
                break;
              case 3:
                zh();
                E2(Wf);
                E2(H);
                Eh();
                break;
              case 5:
                Bh(d3);
                break;
              case 4:
                zh();
                break;
              case 13:
                E2(L2);
                break;
              case 19:
                E2(L2);
                break;
              case 10:
                ah(d3.type._context);
                break;
              case 22:
              case 23:
                Hj();
            }
            c = c.return;
          }
        Q2 = a3;
        Y = a3 = Pg(a3.current, null);
        Z = fj = b4;
        T2 = 0;
        pk = null;
        rk = qk = rh = 0;
        tk = sk = null;
        if (fh !== null) {
          for (b4 = 0; b4 < fh.length; b4++)
            if (c = fh[b4], d3 = c.interleaved, d3 !== null) {
              c.interleaved = null;
              var e8 = d3.next, f3 = c.pending;
              if (f3 !== null) {
                var g2 = f3.next;
                f3.next = e8;
                d3.next = g2;
              }
              c.pending = d3;
            }
          fh = null;
        }
        return a3;
      }
      function Mk(a3, b4) {
        do {
          var c = Y;
          try {
            $g();
            Fh.current = Rh;
            if (Ih) {
              for (var d3 = M2.memoizedState; d3 !== null; ) {
                var e8 = d3.queue;
                e8 !== null && (e8.pending = null);
                d3 = d3.next;
              }
              Ih = false;
            }
            Hh = 0;
            O = N = M2 = null;
            Jh = false;
            Kh = 0;
            nk.current = null;
            if (c === null || c.return === null) {
              T2 = 1;
              pk = b4;
              Y = null;
              break;
            }
            a: {
              var f3 = a3, g2 = c.return, h4 = c, k = b4;
              b4 = Z;
              h4.flags |= 32768;
              if (k !== null && typeof k === "object" && typeof k.then === "function") {
                var l5 = k, m4 = h4, q = m4.tag;
                if ((m4.mode & 1) === 0 && (q === 0 || q === 11 || q === 15)) {
                  var r4 = m4.alternate;
                  r4 ? (m4.updateQueue = r4.updateQueue, m4.memoizedState = r4.memoizedState, m4.lanes = r4.lanes) : (m4.updateQueue = null, m4.memoizedState = null);
                }
                var y2 = Ui(g2);
                if (y2 !== null) {
                  y2.flags &= -257;
                  Vi(y2, g2, h4, f3, b4);
                  y2.mode & 1 && Si(f3, l5, b4);
                  b4 = y2;
                  k = l5;
                  var n3 = b4.updateQueue;
                  if (n3 === null) {
                    var t6 = new Set();
                    t6.add(k);
                    b4.updateQueue = t6;
                  } else
                    n3.add(k);
                  break a;
                } else {
                  if ((b4 & 1) === 0) {
                    Si(f3, l5, b4);
                    tj();
                    break a;
                  }
                  k = Error(p3(426));
                }
              } else if (I2 && h4.mode & 1) {
                var J = Ui(g2);
                if (J !== null) {
                  (J.flags & 65536) === 0 && (J.flags |= 256);
                  Vi(J, g2, h4, f3, b4);
                  Jg(Ji(k, h4));
                  break a;
                }
              }
              f3 = k = Ji(k, h4);
              T2 !== 4 && (T2 = 2);
              sk === null ? sk = [f3] : sk.push(f3);
              f3 = g2;
              do {
                switch (f3.tag) {
                  case 3:
                    f3.flags |= 65536;
                    b4 &= -b4;
                    f3.lanes |= b4;
                    var x3 = Ni(f3, k, b4);
                    ph(f3, x3);
                    break a;
                  case 1:
                    h4 = k;
                    var w3 = f3.type, u3 = f3.stateNode;
                    if ((f3.flags & 128) === 0 && (typeof w3.getDerivedStateFromError === "function" || u3 !== null && typeof u3.componentDidCatch === "function" && (Ri === null || !Ri.has(u3)))) {
                      f3.flags |= 65536;
                      b4 &= -b4;
                      f3.lanes |= b4;
                      var F = Qi(f3, h4, b4);
                      ph(f3, F);
                      break a;
                    }
                }
                f3 = f3.return;
              } while (f3 !== null);
            }
            Sk(c);
          } catch (na) {
            b4 = na;
            Y === c && c !== null && (Y = c = c.return);
            continue;
          }
          break;
        } while (1);
      }
      function Jk() {
        var a3 = mk.current;
        mk.current = Rh;
        return a3 === null ? Rh : a3;
      }
      function tj() {
        if (T2 === 0 || T2 === 3 || T2 === 2)
          T2 = 4;
        Q2 === null || (rh & 268435455) === 0 && (qk & 268435455) === 0 || Ck(Q2, Z);
      }
      function Ik(a3, b4) {
        var c = K3;
        K3 |= 2;
        var d3 = Jk();
        if (Q2 !== a3 || Z !== b4)
          uk = null, Kk(a3, b4);
        do
          try {
            Tk();
            break;
          } catch (e8) {
            Mk(a3, e8);
          }
        while (1);
        $g();
        K3 = c;
        mk.current = d3;
        if (Y !== null)
          throw Error(p3(261));
        Q2 = null;
        Z = 0;
        return T2;
      }
      function Tk() {
        for (; Y !== null; )
          Uk(Y);
      }
      function Lk() {
        for (; Y !== null && !cc(); )
          Uk(Y);
      }
      function Uk(a3) {
        var b4 = Vk(a3.alternate, a3, fj);
        a3.memoizedProps = a3.pendingProps;
        b4 === null ? Sk(a3) : Y = b4;
        nk.current = null;
      }
      function Sk(a3) {
        var b4 = a3;
        do {
          var c = b4.alternate;
          a3 = b4.return;
          if ((b4.flags & 32768) === 0) {
            if (c = Ej(c, b4, fj), c !== null) {
              Y = c;
              return;
            }
          } else {
            c = Ij(c, b4);
            if (c !== null) {
              c.flags &= 32767;
              Y = c;
              return;
            }
            if (a3 !== null)
              a3.flags |= 32768, a3.subtreeFlags = 0, a3.deletions = null;
            else {
              T2 = 6;
              Y = null;
              return;
            }
          }
          b4 = b4.sibling;
          if (b4 !== null) {
            Y = b4;
            return;
          }
          Y = b4 = a3;
        } while (b4 !== null);
        T2 === 0 && (T2 = 5);
      }
      function Pk(a3, b4, c) {
        var d3 = C2, e8 = ok.transition;
        try {
          ok.transition = null, C2 = 1, Wk(a3, b4, c, d3);
        } finally {
          ok.transition = e8, C2 = d3;
        }
        return null;
      }
      function Wk(a3, b4, c, d3) {
        do
          Hk();
        while (wk !== null);
        if ((K3 & 6) !== 0)
          throw Error(p3(327));
        c = a3.finishedWork;
        var e8 = a3.finishedLanes;
        if (c === null)
          return null;
        a3.finishedWork = null;
        a3.finishedLanes = 0;
        if (c === a3.current)
          throw Error(p3(177));
        a3.callbackNode = null;
        a3.callbackPriority = 0;
        var f3 = c.lanes | c.childLanes;
        Bc(a3, f3);
        a3 === Q2 && (Y = Q2 = null, Z = 0);
        (c.subtreeFlags & 2064) === 0 && (c.flags & 2064) === 0 || vk || (vk = true, Fk(hc, function() {
          Hk();
          return null;
        }));
        f3 = (c.flags & 15990) !== 0;
        if ((c.subtreeFlags & 15990) !== 0 || f3) {
          f3 = ok.transition;
          ok.transition = null;
          var g2 = C2;
          C2 = 1;
          var h4 = K3;
          K3 |= 4;
          nk.current = null;
          Oj(a3, c);
          dk(c, a3);
          Oe(Df);
          dd = !!Cf;
          Df = Cf = null;
          a3.current = c;
          hk(c, a3, e8);
          dc();
          K3 = h4;
          C2 = g2;
          ok.transition = f3;
        } else
          a3.current = c;
        vk && (vk = false, wk = a3, xk = e8);
        f3 = a3.pendingLanes;
        f3 === 0 && (Ri = null);
        mc(c.stateNode, d3);
        Dk(a3, B3());
        if (b4 !== null)
          for (d3 = a3.onRecoverableError, c = 0; c < b4.length; c++)
            e8 = b4[c], d3(e8.value, { componentStack: e8.stack, digest: e8.digest });
        if (Oi)
          throw Oi = false, a3 = Pi, Pi = null, a3;
        (xk & 1) !== 0 && a3.tag !== 0 && Hk();
        f3 = a3.pendingLanes;
        (f3 & 1) !== 0 ? a3 === zk ? yk++ : (yk = 0, zk = a3) : yk = 0;
        jg();
        return null;
      }
      function Hk() {
        if (wk !== null) {
          var a3 = Dc(xk), b4 = ok.transition, c = C2;
          try {
            ok.transition = null;
            C2 = 16 > a3 ? 16 : a3;
            if (wk === null)
              var d3 = false;
            else {
              a3 = wk;
              wk = null;
              xk = 0;
              if ((K3 & 6) !== 0)
                throw Error(p3(331));
              var e8 = K3;
              K3 |= 4;
              for (V2 = a3.current; V2 !== null; ) {
                var f3 = V2, g2 = f3.child;
                if ((V2.flags & 16) !== 0) {
                  var h4 = f3.deletions;
                  if (h4 !== null) {
                    for (var k = 0; k < h4.length; k++) {
                      var l5 = h4[k];
                      for (V2 = l5; V2 !== null; ) {
                        var m4 = V2;
                        switch (m4.tag) {
                          case 0:
                          case 11:
                          case 15:
                            Pj(8, m4, f3);
                        }
                        var q = m4.child;
                        if (q !== null)
                          q.return = m4, V2 = q;
                        else
                          for (; V2 !== null; ) {
                            m4 = V2;
                            var r4 = m4.sibling, y2 = m4.return;
                            Sj(m4);
                            if (m4 === l5) {
                              V2 = null;
                              break;
                            }
                            if (r4 !== null) {
                              r4.return = y2;
                              V2 = r4;
                              break;
                            }
                            V2 = y2;
                          }
                      }
                    }
                    var n3 = f3.alternate;
                    if (n3 !== null) {
                      var t6 = n3.child;
                      if (t6 !== null) {
                        n3.child = null;
                        do {
                          var J = t6.sibling;
                          t6.sibling = null;
                          t6 = J;
                        } while (t6 !== null);
                      }
                    }
                    V2 = f3;
                  }
                }
                if ((f3.subtreeFlags & 2064) !== 0 && g2 !== null)
                  g2.return = f3, V2 = g2;
                else
                  b:
                    for (; V2 !== null; ) {
                      f3 = V2;
                      if ((f3.flags & 2048) !== 0)
                        switch (f3.tag) {
                          case 0:
                          case 11:
                          case 15:
                            Pj(9, f3, f3.return);
                        }
                      var x3 = f3.sibling;
                      if (x3 !== null) {
                        x3.return = f3.return;
                        V2 = x3;
                        break b;
                      }
                      V2 = f3.return;
                    }
              }
              var w3 = a3.current;
              for (V2 = w3; V2 !== null; ) {
                g2 = V2;
                var u3 = g2.child;
                if ((g2.subtreeFlags & 2064) !== 0 && u3 !== null)
                  u3.return = g2, V2 = u3;
                else
                  b:
                    for (g2 = w3; V2 !== null; ) {
                      h4 = V2;
                      if ((h4.flags & 2048) !== 0)
                        try {
                          switch (h4.tag) {
                            case 0:
                            case 11:
                            case 15:
                              Qj(9, h4);
                          }
                        } catch (na) {
                          W(h4, h4.return, na);
                        }
                      if (h4 === g2) {
                        V2 = null;
                        break b;
                      }
                      var F = h4.sibling;
                      if (F !== null) {
                        F.return = h4.return;
                        V2 = F;
                        break b;
                      }
                      V2 = h4.return;
                    }
              }
              K3 = e8;
              jg();
              if (lc && typeof lc.onPostCommitFiberRoot === "function")
                try {
                  lc.onPostCommitFiberRoot(kc, a3);
                } catch (na) {
                }
              d3 = true;
            }
            return d3;
          } finally {
            C2 = c, ok.transition = b4;
          }
        }
        return false;
      }
      function Xk(a3, b4, c) {
        b4 = Ji(c, b4);
        b4 = Ni(a3, b4, 1);
        a3 = nh(a3, b4, 1);
        b4 = R3();
        a3 !== null && (Ac(a3, 1, b4), Dk(a3, b4));
      }
      function W(a3, b4, c) {
        if (a3.tag === 3)
          Xk(a3, a3, c);
        else
          for (; b4 !== null; ) {
            if (b4.tag === 3) {
              Xk(b4, a3, c);
              break;
            } else if (b4.tag === 1) {
              var d3 = b4.stateNode;
              if (typeof b4.type.getDerivedStateFromError === "function" || typeof d3.componentDidCatch === "function" && (Ri === null || !Ri.has(d3))) {
                a3 = Ji(c, a3);
                a3 = Qi(b4, a3, 1);
                b4 = nh(b4, a3, 1);
                a3 = R3();
                b4 !== null && (Ac(b4, 1, a3), Dk(b4, a3));
                break;
              }
            }
            b4 = b4.return;
          }
      }
      function Ti(a3, b4, c) {
        var d3 = a3.pingCache;
        d3 !== null && d3.delete(b4);
        b4 = R3();
        a3.pingedLanes |= a3.suspendedLanes & c;
        Q2 === a3 && (Z & c) === c && (T2 === 4 || T2 === 3 && (Z & 130023424) === Z && 500 > B3() - fk ? Kk(a3, 0) : rk |= c);
        Dk(a3, b4);
      }
      function Yk(a3, b4) {
        b4 === 0 && ((a3.mode & 1) === 0 ? b4 = 1 : (b4 = sc, sc <<= 1, (sc & 130023424) === 0 && (sc = 4194304)));
        var c = R3();
        a3 = ih(a3, b4);
        a3 !== null && (Ac(a3, b4, c), Dk(a3, c));
      }
      function uj(a3) {
        var b4 = a3.memoizedState, c = 0;
        b4 !== null && (c = b4.retryLane);
        Yk(a3, c);
      }
      function bk(a3, b4) {
        var c = 0;
        switch (a3.tag) {
          case 13:
            var d3 = a3.stateNode;
            var e8 = a3.memoizedState;
            e8 !== null && (c = e8.retryLane);
            break;
          case 19:
            d3 = a3.stateNode;
            break;
          default:
            throw Error(p3(314));
        }
        d3 !== null && d3.delete(b4);
        Yk(a3, c);
      }
      var Vk;
      Vk = function(a3, b4, c) {
        if (a3 !== null)
          if (a3.memoizedProps !== b4.pendingProps || Wf.current)
            dh = true;
          else {
            if ((a3.lanes & c) === 0 && (b4.flags & 128) === 0)
              return dh = false, yj(a3, b4, c);
            dh = (a3.flags & 131072) !== 0 ? true : false;
          }
        else
          dh = false, I2 && (b4.flags & 1048576) !== 0 && ug(b4, ng, b4.index);
        b4.lanes = 0;
        switch (b4.tag) {
          case 2:
            var d3 = b4.type;
            ij(a3, b4);
            a3 = b4.pendingProps;
            var e8 = Yf(b4, H.current);
            ch(b4, c);
            e8 = Nh(null, b4, d3, a3, e8, c);
            var f3 = Sh();
            b4.flags |= 1;
            typeof e8 === "object" && e8 !== null && typeof e8.render === "function" && e8.$$typeof === void 0 ? (b4.tag = 1, b4.memoizedState = null, b4.updateQueue = null, Zf(d3) ? (f3 = true, cg(b4)) : f3 = false, b4.memoizedState = e8.state !== null && e8.state !== void 0 ? e8.state : null, kh(b4), e8.updater = Ei, b4.stateNode = e8, e8._reactInternals = b4, Ii(b4, d3, a3, c), b4 = jj(null, b4, d3, true, f3, c)) : (b4.tag = 0, I2 && f3 && vg(b4), Xi(null, b4, e8, c), b4 = b4.child);
            return b4;
          case 16:
            d3 = b4.elementType;
            a: {
              ij(a3, b4);
              a3 = b4.pendingProps;
              e8 = d3._init;
              d3 = e8(d3._payload);
              b4.type = d3;
              e8 = b4.tag = Zk(d3);
              a3 = Ci(d3, a3);
              switch (e8) {
                case 0:
                  b4 = cj(null, b4, d3, a3, c);
                  break a;
                case 1:
                  b4 = hj(null, b4, d3, a3, c);
                  break a;
                case 11:
                  b4 = Yi(null, b4, d3, a3, c);
                  break a;
                case 14:
                  b4 = $i(null, b4, d3, Ci(d3.type, a3), c);
                  break a;
              }
              throw Error(p3(306, d3, ""));
            }
            return b4;
          case 0:
            return d3 = b4.type, e8 = b4.pendingProps, e8 = b4.elementType === d3 ? e8 : Ci(d3, e8), cj(a3, b4, d3, e8, c);
          case 1:
            return d3 = b4.type, e8 = b4.pendingProps, e8 = b4.elementType === d3 ? e8 : Ci(d3, e8), hj(a3, b4, d3, e8, c);
          case 3:
            a: {
              kj(b4);
              if (a3 === null)
                throw Error(p3(387));
              d3 = b4.pendingProps;
              f3 = b4.memoizedState;
              e8 = f3.element;
              lh(a3, b4);
              qh(b4, d3, null, c);
              var g2 = b4.memoizedState;
              d3 = g2.element;
              if (f3.isDehydrated)
                if (f3 = { element: d3, isDehydrated: false, cache: g2.cache, pendingSuspenseBoundaries: g2.pendingSuspenseBoundaries, transitions: g2.transitions }, b4.updateQueue.baseState = f3, b4.memoizedState = f3, b4.flags & 256) {
                  e8 = Ji(Error(p3(423)), b4);
                  b4 = lj(a3, b4, d3, c, e8);
                  break a;
                } else if (d3 !== e8) {
                  e8 = Ji(Error(p3(424)), b4);
                  b4 = lj(a3, b4, d3, c, e8);
                  break a;
                } else
                  for (yg = Lf(b4.stateNode.containerInfo.firstChild), xg = b4, I2 = true, zg = null, c = Vg(b4, null, d3, c), b4.child = c; c; )
                    c.flags = c.flags & -3 | 4096, c = c.sibling;
              else {
                Ig();
                if (d3 === e8) {
                  b4 = Zi(a3, b4, c);
                  break a;
                }
                Xi(a3, b4, d3, c);
              }
              b4 = b4.child;
            }
            return b4;
          case 5:
            return Ah(b4), a3 === null && Eg(b4), d3 = b4.type, e8 = b4.pendingProps, f3 = a3 !== null ? a3.memoizedProps : null, g2 = e8.children, Ef(d3, e8) ? g2 = null : f3 !== null && Ef(d3, f3) && (b4.flags |= 32), gj(a3, b4), Xi(a3, b4, g2, c), b4.child;
          case 6:
            return a3 === null && Eg(b4), null;
          case 13:
            return oj(a3, b4, c);
          case 4:
            return yh(b4, b4.stateNode.containerInfo), d3 = b4.pendingProps, a3 === null ? b4.child = Ug(b4, null, d3, c) : Xi(a3, b4, d3, c), b4.child;
          case 11:
            return d3 = b4.type, e8 = b4.pendingProps, e8 = b4.elementType === d3 ? e8 : Ci(d3, e8), Yi(a3, b4, d3, e8, c);
          case 7:
            return Xi(a3, b4, b4.pendingProps, c), b4.child;
          case 8:
            return Xi(a3, b4, b4.pendingProps.children, c), b4.child;
          case 12:
            return Xi(a3, b4, b4.pendingProps.children, c), b4.child;
          case 10:
            a: {
              d3 = b4.type._context;
              e8 = b4.pendingProps;
              f3 = b4.memoizedProps;
              g2 = e8.value;
              G2(Wg, d3._currentValue);
              d3._currentValue = g2;
              if (f3 !== null)
                if (He(f3.value, g2)) {
                  if (f3.children === e8.children && !Wf.current) {
                    b4 = Zi(a3, b4, c);
                    break a;
                  }
                } else
                  for (f3 = b4.child, f3 !== null && (f3.return = b4); f3 !== null; ) {
                    var h4 = f3.dependencies;
                    if (h4 !== null) {
                      g2 = f3.child;
                      for (var k = h4.firstContext; k !== null; ) {
                        if (k.context === d3) {
                          if (f3.tag === 1) {
                            k = mh(-1, c & -c);
                            k.tag = 2;
                            var l5 = f3.updateQueue;
                            if (l5 !== null) {
                              l5 = l5.shared;
                              var m4 = l5.pending;
                              m4 === null ? k.next = k : (k.next = m4.next, m4.next = k);
                              l5.pending = k;
                            }
                          }
                          f3.lanes |= c;
                          k = f3.alternate;
                          k !== null && (k.lanes |= c);
                          bh(f3.return, c, b4);
                          h4.lanes |= c;
                          break;
                        }
                        k = k.next;
                      }
                    } else if (f3.tag === 10)
                      g2 = f3.type === b4.type ? null : f3.child;
                    else if (f3.tag === 18) {
                      g2 = f3.return;
                      if (g2 === null)
                        throw Error(p3(341));
                      g2.lanes |= c;
                      h4 = g2.alternate;
                      h4 !== null && (h4.lanes |= c);
                      bh(g2, c, b4);
                      g2 = f3.sibling;
                    } else
                      g2 = f3.child;
                    if (g2 !== null)
                      g2.return = f3;
                    else
                      for (g2 = f3; g2 !== null; ) {
                        if (g2 === b4) {
                          g2 = null;
                          break;
                        }
                        f3 = g2.sibling;
                        if (f3 !== null) {
                          f3.return = g2.return;
                          g2 = f3;
                          break;
                        }
                        g2 = g2.return;
                      }
                    f3 = g2;
                  }
              Xi(a3, b4, e8.children, c);
              b4 = b4.child;
            }
            return b4;
          case 9:
            return e8 = b4.type, d3 = b4.pendingProps.children, ch(b4, c), e8 = eh(e8), d3 = d3(e8), b4.flags |= 1, Xi(a3, b4, d3, c), b4.child;
          case 14:
            return d3 = b4.type, e8 = Ci(d3, b4.pendingProps), e8 = Ci(d3.type, e8), $i(a3, b4, d3, e8, c);
          case 15:
            return bj(a3, b4, b4.type, b4.pendingProps, c);
          case 17:
            return d3 = b4.type, e8 = b4.pendingProps, e8 = b4.elementType === d3 ? e8 : Ci(d3, e8), ij(a3, b4), b4.tag = 1, Zf(d3) ? (a3 = true, cg(b4)) : a3 = false, ch(b4, c), Gi(b4, d3, e8), Ii(b4, d3, e8, c), jj(null, b4, d3, true, a3, c);
          case 19:
            return xj(a3, b4, c);
          case 22:
            return dj(a3, b4, c);
        }
        throw Error(p3(156, b4.tag));
      };
      function Fk(a3, b4) {
        return ac(a3, b4);
      }
      function $k(a3, b4, c, d3) {
        this.tag = a3;
        this.key = c;
        this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null;
        this.index = 0;
        this.ref = null;
        this.pendingProps = b4;
        this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null;
        this.mode = d3;
        this.subtreeFlags = this.flags = 0;
        this.deletions = null;
        this.childLanes = this.lanes = 0;
        this.alternate = null;
      }
      function Bg(a3, b4, c, d3) {
        return new $k(a3, b4, c, d3);
      }
      function aj(a3) {
        a3 = a3.prototype;
        return !(!a3 || !a3.isReactComponent);
      }
      function Zk(a3) {
        if (typeof a3 === "function")
          return aj(a3) ? 1 : 0;
        if (a3 !== void 0 && a3 !== null) {
          a3 = a3.$$typeof;
          if (a3 === Da)
            return 11;
          if (a3 === Ga)
            return 14;
        }
        return 2;
      }
      function Pg(a3, b4) {
        var c = a3.alternate;
        c === null ? (c = Bg(a3.tag, b4, a3.key, a3.mode), c.elementType = a3.elementType, c.type = a3.type, c.stateNode = a3.stateNode, c.alternate = a3, a3.alternate = c) : (c.pendingProps = b4, c.type = a3.type, c.flags = 0, c.subtreeFlags = 0, c.deletions = null);
        c.flags = a3.flags & 14680064;
        c.childLanes = a3.childLanes;
        c.lanes = a3.lanes;
        c.child = a3.child;
        c.memoizedProps = a3.memoizedProps;
        c.memoizedState = a3.memoizedState;
        c.updateQueue = a3.updateQueue;
        b4 = a3.dependencies;
        c.dependencies = b4 === null ? null : { lanes: b4.lanes, firstContext: b4.firstContext };
        c.sibling = a3.sibling;
        c.index = a3.index;
        c.ref = a3.ref;
        return c;
      }
      function Rg(a3, b4, c, d3, e8, f3) {
        var g2 = 2;
        d3 = a3;
        if (typeof a3 === "function")
          aj(a3) && (g2 = 1);
        else if (typeof a3 === "string")
          g2 = 5;
        else
          a:
            switch (a3) {
              case ya:
                return Tg(c.children, e8, f3, b4);
              case za:
                g2 = 8;
                e8 |= 8;
                break;
              case Aa:
                return a3 = Bg(12, c, b4, e8 | 2), a3.elementType = Aa, a3.lanes = f3, a3;
              case Ea:
                return a3 = Bg(13, c, b4, e8), a3.elementType = Ea, a3.lanes = f3, a3;
              case Fa:
                return a3 = Bg(19, c, b4, e8), a3.elementType = Fa, a3.lanes = f3, a3;
              case Ia:
                return pj(c, e8, f3, b4);
              default:
                if (typeof a3 === "object" && a3 !== null)
                  switch (a3.$$typeof) {
                    case Ba:
                      g2 = 10;
                      break a;
                    case Ca:
                      g2 = 9;
                      break a;
                    case Da:
                      g2 = 11;
                      break a;
                    case Ga:
                      g2 = 14;
                      break a;
                    case Ha:
                      g2 = 16;
                      d3 = null;
                      break a;
                  }
                throw Error(p3(130, a3 == null ? a3 : typeof a3, ""));
            }
        b4 = Bg(g2, c, b4, e8);
        b4.elementType = a3;
        b4.type = d3;
        b4.lanes = f3;
        return b4;
      }
      function Tg(a3, b4, c, d3) {
        a3 = Bg(7, a3, d3, b4);
        a3.lanes = c;
        return a3;
      }
      function pj(a3, b4, c, d3) {
        a3 = Bg(22, a3, d3, b4);
        a3.elementType = Ia;
        a3.lanes = c;
        a3.stateNode = { isHidden: false };
        return a3;
      }
      function Qg(a3, b4, c) {
        a3 = Bg(6, a3, null, b4);
        a3.lanes = c;
        return a3;
      }
      function Sg(a3, b4, c) {
        b4 = Bg(4, a3.children !== null ? a3.children : [], a3.key, b4);
        b4.lanes = c;
        b4.stateNode = { containerInfo: a3.containerInfo, pendingChildren: null, implementation: a3.implementation };
        return b4;
      }
      function al(a3, b4, c, d3, e8) {
        this.tag = b4;
        this.containerInfo = a3;
        this.finishedWork = this.pingCache = this.current = this.pendingChildren = null;
        this.timeoutHandle = -1;
        this.callbackNode = this.pendingContext = this.context = null;
        this.callbackPriority = 0;
        this.eventTimes = zc(0);
        this.expirationTimes = zc(-1);
        this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0;
        this.entanglements = zc(0);
        this.identifierPrefix = d3;
        this.onRecoverableError = e8;
        this.mutableSourceEagerHydrationData = null;
      }
      function bl(a3, b4, c, d3, e8, f3, g2, h4, k) {
        a3 = new al(a3, b4, c, h4, k);
        b4 === 1 ? (b4 = 1, f3 === true && (b4 |= 8)) : b4 = 0;
        f3 = Bg(3, null, null, b4);
        a3.current = f3;
        f3.stateNode = a3;
        f3.memoizedState = { element: d3, isDehydrated: c, cache: null, transitions: null, pendingSuspenseBoundaries: null };
        kh(f3);
        return a3;
      }
      function cl(a3, b4, c) {
        var d3 = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
        return { $$typeof: wa, key: d3 == null ? null : "" + d3, children: a3, containerInfo: b4, implementation: c };
      }
      function dl(a3) {
        if (!a3)
          return Vf;
        a3 = a3._reactInternals;
        a: {
          if (Vb(a3) !== a3 || a3.tag !== 1)
            throw Error(p3(170));
          var b4 = a3;
          do {
            switch (b4.tag) {
              case 3:
                b4 = b4.stateNode.context;
                break a;
              case 1:
                if (Zf(b4.type)) {
                  b4 = b4.stateNode.__reactInternalMemoizedMergedChildContext;
                  break a;
                }
            }
            b4 = b4.return;
          } while (b4 !== null);
          throw Error(p3(171));
        }
        if (a3.tag === 1) {
          var c = a3.type;
          if (Zf(c))
            return bg(a3, c, b4);
        }
        return b4;
      }
      function el(a3, b4, c, d3, e8, f3, g2, h4, k) {
        a3 = bl(c, d3, true, a3, e8, f3, g2, h4, k);
        a3.context = dl(null);
        c = a3.current;
        d3 = R3();
        e8 = yi(c);
        f3 = mh(d3, e8);
        f3.callback = b4 !== void 0 && b4 !== null ? b4 : null;
        nh(c, f3, e8);
        a3.current.lanes = e8;
        Ac(a3, e8, d3);
        Dk(a3, d3);
        return a3;
      }
      function fl(a3, b4, c, d3) {
        var e8 = b4.current, f3 = R3(), g2 = yi(e8);
        c = dl(c);
        b4.context === null ? b4.context = c : b4.pendingContext = c;
        b4 = mh(f3, g2);
        b4.payload = { element: a3 };
        d3 = d3 === void 0 ? null : d3;
        d3 !== null && (b4.callback = d3);
        a3 = nh(e8, b4, g2);
        a3 !== null && (gi(a3, e8, g2, f3), oh(a3, e8, g2));
        return g2;
      }
      function gl(a3) {
        a3 = a3.current;
        if (!a3.child)
          return null;
        switch (a3.child.tag) {
          case 5:
            return a3.child.stateNode;
          default:
            return a3.child.stateNode;
        }
      }
      function hl(a3, b4) {
        a3 = a3.memoizedState;
        if (a3 !== null && a3.dehydrated !== null) {
          var c = a3.retryLane;
          a3.retryLane = c !== 0 && c < b4 ? c : b4;
        }
      }
      function il(a3, b4) {
        hl(a3, b4);
        (a3 = a3.alternate) && hl(a3, b4);
      }
      function jl() {
        return null;
      }
      var kl = typeof reportError === "function" ? reportError : function(a3) {
        console.error(a3);
      };
      function ll(a3) {
        this._internalRoot = a3;
      }
      ml.prototype.render = ll.prototype.render = function(a3) {
        var b4 = this._internalRoot;
        if (b4 === null)
          throw Error(p3(409));
        fl(a3, b4, null, null);
      };
      ml.prototype.unmount = ll.prototype.unmount = function() {
        var a3 = this._internalRoot;
        if (a3 !== null) {
          this._internalRoot = null;
          var b4 = a3.containerInfo;
          Rk(function() {
            fl(null, a3, null, null);
          });
          b4[uf] = null;
        }
      };
      function ml(a3) {
        this._internalRoot = a3;
      }
      ml.prototype.unstable_scheduleHydration = function(a3) {
        if (a3) {
          var b4 = Hc();
          a3 = { blockedOn: null, target: a3, priority: b4 };
          for (var c = 0; c < Qc.length && b4 !== 0 && b4 < Qc[c].priority; c++)
            ;
          Qc.splice(c, 0, a3);
          c === 0 && Vc(a3);
        }
      };
      function nl(a3) {
        return !(!a3 || a3.nodeType !== 1 && a3.nodeType !== 9 && a3.nodeType !== 11);
      }
      function ol(a3) {
        return !(!a3 || a3.nodeType !== 1 && a3.nodeType !== 9 && a3.nodeType !== 11 && (a3.nodeType !== 8 || a3.nodeValue !== " react-mount-point-unstable "));
      }
      function pl() {
      }
      function ql(a3, b4, c, d3, e8) {
        if (e8) {
          if (typeof d3 === "function") {
            var f3 = d3;
            d3 = function() {
              var a4 = gl(g2);
              f3.call(a4);
            };
          }
          var g2 = el(b4, d3, a3, 0, null, false, false, "", pl);
          a3._reactRootContainer = g2;
          a3[uf] = g2.current;
          sf(a3.nodeType === 8 ? a3.parentNode : a3);
          Rk();
          return g2;
        }
        for (; e8 = a3.lastChild; )
          a3.removeChild(e8);
        if (typeof d3 === "function") {
          var h4 = d3;
          d3 = function() {
            var a4 = gl(k);
            h4.call(a4);
          };
        }
        var k = bl(a3, 0, false, null, null, false, false, "", pl);
        a3._reactRootContainer = k;
        a3[uf] = k.current;
        sf(a3.nodeType === 8 ? a3.parentNode : a3);
        Rk(function() {
          fl(b4, k, c, d3);
        });
        return k;
      }
      function rl(a3, b4, c, d3, e8) {
        var f3 = c._reactRootContainer;
        if (f3) {
          var g2 = f3;
          if (typeof e8 === "function") {
            var h4 = e8;
            e8 = function() {
              var a4 = gl(g2);
              h4.call(a4);
            };
          }
          fl(b4, g2, a3, e8);
        } else
          g2 = ql(c, b4, a3, e8, d3);
        return gl(g2);
      }
      Ec = function(a3) {
        switch (a3.tag) {
          case 3:
            var b4 = a3.stateNode;
            if (b4.current.memoizedState.isDehydrated) {
              var c = tc(b4.pendingLanes);
              c !== 0 && (Cc(b4, c | 1), Dk(b4, B3()), (K3 & 6) === 0 && (Gj = B3() + 500, jg()));
            }
            break;
          case 13:
            Rk(function() {
              var b5 = ih(a3, 1);
              if (b5 !== null) {
                var c2 = R3();
                gi(b5, a3, 1, c2);
              }
            }), il(a3, 1);
        }
      };
      Fc = function(a3) {
        if (a3.tag === 13) {
          var b4 = ih(a3, 134217728);
          if (b4 !== null) {
            var c = R3();
            gi(b4, a3, 134217728, c);
          }
          il(a3, 134217728);
        }
      };
      Gc = function(a3) {
        if (a3.tag === 13) {
          var b4 = yi(a3), c = ih(a3, b4);
          if (c !== null) {
            var d3 = R3();
            gi(c, a3, b4, d3);
          }
          il(a3, b4);
        }
      };
      Hc = function() {
        return C2;
      };
      Ic = function(a3, b4) {
        var c = C2;
        try {
          return C2 = a3, b4();
        } finally {
          C2 = c;
        }
      };
      yb = function(a3, b4, c) {
        switch (b4) {
          case "input":
            bb(a3, c);
            b4 = c.name;
            if (c.type === "radio" && b4 != null) {
              for (c = a3; c.parentNode; )
                c = c.parentNode;
              c = c.querySelectorAll("input[name=" + JSON.stringify("" + b4) + '][type="radio"]');
              for (b4 = 0; b4 < c.length; b4++) {
                var d3 = c[b4];
                if (d3 !== a3 && d3.form === a3.form) {
                  var e8 = Db(d3);
                  if (!e8)
                    throw Error(p3(90));
                  Wa(d3);
                  bb(d3, e8);
                }
              }
            }
            break;
          case "textarea":
            ib(a3, c);
            break;
          case "select":
            b4 = c.value, b4 != null && fb(a3, !!c.multiple, b4, false);
        }
      };
      Gb = Qk;
      Hb = Rk;
      var sl = { usingClientEntryPoint: false, Events: [Cb, ue2, Db, Eb, Fb, Qk] };
      var tl = { findFiberByHostInstance: Wc, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" };
      var ul = { bundleType: tl.bundleType, version: tl.version, rendererPackageName: tl.rendererPackageName, rendererConfig: tl.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: ua.ReactCurrentDispatcher, findHostInstanceByFiber: function(a3) {
        a3 = Zb(a3);
        return a3 === null ? null : a3.stateNode;
      }, findFiberByHostInstance: tl.findFiberByHostInstance || jl, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
      if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ !== "undefined") {
        vl = __REACT_DEVTOOLS_GLOBAL_HOOK__;
        if (!vl.isDisabled && vl.supportsFiber)
          try {
            kc = vl.inject(ul), lc = vl;
          } catch (a3) {
          }
      }
      var vl;
      exports.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = sl;
      exports.createPortal = function(a3, b4) {
        var c = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
        if (!nl(b4))
          throw Error(p3(200));
        return cl(a3, b4, null, c);
      };
      exports.createRoot = function(a3, b4) {
        if (!nl(a3))
          throw Error(p3(299));
        var c = false, d3 = "", e8 = kl;
        b4 !== null && b4 !== void 0 && (b4.unstable_strictMode === true && (c = true), b4.identifierPrefix !== void 0 && (d3 = b4.identifierPrefix), b4.onRecoverableError !== void 0 && (e8 = b4.onRecoverableError));
        b4 = bl(a3, 1, false, null, null, c, false, d3, e8);
        a3[uf] = b4.current;
        sf(a3.nodeType === 8 ? a3.parentNode : a3);
        return new ll(b4);
      };
      exports.findDOMNode = function(a3) {
        if (a3 == null)
          return null;
        if (a3.nodeType === 1)
          return a3;
        var b4 = a3._reactInternals;
        if (b4 === void 0) {
          if (typeof a3.render === "function")
            throw Error(p3(188));
          a3 = Object.keys(a3).join(",");
          throw Error(p3(268, a3));
        }
        a3 = Zb(b4);
        a3 = a3 === null ? null : a3.stateNode;
        return a3;
      };
      exports.flushSync = function(a3) {
        return Rk(a3);
      };
      exports.hydrate = function(a3, b4, c) {
        if (!ol(b4))
          throw Error(p3(200));
        return rl(null, a3, b4, true, c);
      };
      exports.hydrateRoot = function(a3, b4, c) {
        if (!nl(a3))
          throw Error(p3(405));
        var d3 = c != null && c.hydratedSources || null, e8 = false, f3 = "", g2 = kl;
        c !== null && c !== void 0 && (c.unstable_strictMode === true && (e8 = true), c.identifierPrefix !== void 0 && (f3 = c.identifierPrefix), c.onRecoverableError !== void 0 && (g2 = c.onRecoverableError));
        b4 = el(b4, null, a3, 1, c != null ? c : null, e8, false, f3, g2);
        a3[uf] = b4.current;
        sf(a3);
        if (d3)
          for (a3 = 0; a3 < d3.length; a3++)
            c = d3[a3], e8 = c._getVersion, e8 = e8(c._source), b4.mutableSourceEagerHydrationData == null ? b4.mutableSourceEagerHydrationData = [c, e8] : b4.mutableSourceEagerHydrationData.push(c, e8);
        return new ml(b4);
      };
      exports.render = function(a3, b4, c) {
        if (!ol(b4))
          throw Error(p3(200));
        return rl(null, a3, b4, false, c);
      };
      exports.unmountComponentAtNode = function(a3) {
        if (!ol(a3))
          throw Error(p3(40));
        return a3._reactRootContainer ? (Rk(function() {
          rl(null, null, a3, false, function() {
            a3._reactRootContainer = null;
            a3[uf] = null;
          });
        }), true) : false;
      };
      exports.unstable_batchedUpdates = Qk;
      exports.unstable_renderSubtreeIntoContainer = function(a3, b4, c, d3) {
        if (!ol(c))
          throw Error(p3(200));
        if (a3 == null || a3._reactInternals === void 0)
          throw Error(p3(38));
        return rl(a3, b4, c, false, d3);
      };
      exports.version = "18.3.1-next-f1338f8080-20240426";
    }
  });

  // node_modules/react-dom/index.js
  var require_react_dom = __commonJS({
    "node_modules/react-dom/index.js"(exports, module) {
      "use strict";
      function checkDCE() {
        if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ === "undefined" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function") {
          return;
        }
        if (false) {
          throw new Error("^_^");
        }
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(checkDCE);
        } catch (err) {
          console.error(err);
        }
      }
      if (true) {
        checkDCE();
        module.exports = require_react_dom_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // node_modules/@use-gesture/core/dist/maths-83bc6f64.cjs.prod.js
  var require_maths_83bc6f64_cjs_prod = __commonJS({
    "node_modules/@use-gesture/core/dist/maths-83bc6f64.cjs.prod.js"(exports) {
      "use strict";
      function clamp2(v2, min, max) {
        return Math.max(min, Math.min(v2, max));
      }
      var V2 = {
        toVector(v2, fallback) {
          if (v2 === void 0)
            v2 = fallback;
          return Array.isArray(v2) ? v2 : [v2, v2];
        },
        add(v1, v2) {
          return [v1[0] + v2[0], v1[1] + v2[1]];
        },
        sub(v1, v2) {
          return [v1[0] - v2[0], v1[1] - v2[1]];
        },
        addTo(v1, v2) {
          v1[0] += v2[0];
          v1[1] += v2[1];
        },
        subTo(v1, v2) {
          v1[0] -= v2[0];
          v1[1] -= v2[1];
        }
      };
      function rubberband(distance, dimension, constant) {
        if (dimension === 0 || Math.abs(dimension) === Infinity)
          return Math.pow(distance, constant * 5);
        return distance * dimension * constant / (dimension + constant * distance);
      }
      function rubberbandIfOutOfBounds(position, min, max, constant = 0.15) {
        if (constant === 0)
          return clamp2(position, min, max);
        if (position < min)
          return -rubberband(min - position, max - min, constant) + min;
        if (position > max)
          return +rubberband(position - max, max - min, constant) + max;
        return position;
      }
      function computeRubberband(bounds, [Vx, Vy], [Rx, Ry]) {
        const [[X0, X1], [Y0, Y1]] = bounds;
        return [rubberbandIfOutOfBounds(Vx, X0, X1, Rx), rubberbandIfOutOfBounds(Vy, Y0, Y1, Ry)];
      }
      exports.V = V2;
      exports.computeRubberband = computeRubberband;
      exports.rubberbandIfOutOfBounds = rubberbandIfOutOfBounds;
    }
  });

  // node_modules/@use-gesture/core/dist/actions-89e642c9.cjs.prod.js
  var require_actions_89e642c9_cjs_prod = __commonJS({
    "node_modules/@use-gesture/core/dist/actions-89e642c9.cjs.prod.js"(exports) {
      "use strict";
      var maths = require_maths_83bc6f64_cjs_prod();
      function _toPrimitive(input, hint) {
        if (typeof input !== "object" || input === null)
          return input;
        var prim = input[Symbol.toPrimitive];
        if (prim !== void 0) {
          var res = prim.call(input, hint || "default");
          if (typeof res !== "object")
            return res;
          throw new TypeError("@@toPrimitive must return a primitive value.");
        }
        return (hint === "string" ? String : Number)(input);
      }
      function _toPropertyKey(arg) {
        var key = _toPrimitive(arg, "string");
        return typeof key === "symbol" ? key : String(key);
      }
      function _defineProperty(obj, key, value) {
        key = _toPropertyKey(key);
        if (key in obj) {
          Object.defineProperty(obj, key, {
            value,
            enumerable: true,
            configurable: true,
            writable: true
          });
        } else {
          obj[key] = value;
        }
        return obj;
      }
      function ownKeys(e8, r4) {
        var t6 = Object.keys(e8);
        if (Object.getOwnPropertySymbols) {
          var o5 = Object.getOwnPropertySymbols(e8);
          r4 && (o5 = o5.filter(function(r5) {
            return Object.getOwnPropertyDescriptor(e8, r5).enumerable;
          })), t6.push.apply(t6, o5);
        }
        return t6;
      }
      function _objectSpread2(e8) {
        for (var r4 = 1; r4 < arguments.length; r4++) {
          var t6 = arguments[r4] != null ? arguments[r4] : {};
          r4 % 2 ? ownKeys(Object(t6), true).forEach(function(r5) {
            _defineProperty(e8, r5, t6[r5]);
          }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e8, Object.getOwnPropertyDescriptors(t6)) : ownKeys(Object(t6)).forEach(function(r5) {
            Object.defineProperty(e8, r5, Object.getOwnPropertyDescriptor(t6, r5));
          });
        }
        return e8;
      }
      var EVENT_TYPE_MAP = {
        pointer: {
          start: "down",
          change: "move",
          end: "up"
        },
        mouse: {
          start: "down",
          change: "move",
          end: "up"
        },
        touch: {
          start: "start",
          change: "move",
          end: "end"
        },
        gesture: {
          start: "start",
          change: "change",
          end: "end"
        }
      };
      function capitalize(string) {
        if (!string)
          return "";
        return string[0].toUpperCase() + string.slice(1);
      }
      var actionsWithoutCaptureSupported = ["enter", "leave"];
      function hasCapture(capture = false, actionKey) {
        return capture && !actionsWithoutCaptureSupported.includes(actionKey);
      }
      function toHandlerProp(device, action = "", capture = false) {
        const deviceProps = EVENT_TYPE_MAP[device];
        const actionKey = deviceProps ? deviceProps[action] || action : action;
        return "on" + capitalize(device) + capitalize(actionKey) + (hasCapture(capture, actionKey) ? "Capture" : "");
      }
      var pointerCaptureEvents = ["gotpointercapture", "lostpointercapture"];
      function parseProp(prop) {
        let eventKey = prop.substring(2).toLowerCase();
        const passive = !!~eventKey.indexOf("passive");
        if (passive)
          eventKey = eventKey.replace("passive", "");
        const captureKey = pointerCaptureEvents.includes(eventKey) ? "capturecapture" : "capture";
        const capture = !!~eventKey.indexOf(captureKey);
        if (capture)
          eventKey = eventKey.replace("capture", "");
        return {
          device: eventKey,
          capture,
          passive
        };
      }
      function toDomEventType(device, action = "") {
        const deviceProps = EVENT_TYPE_MAP[device];
        const actionKey = deviceProps ? deviceProps[action] || action : action;
        return device + actionKey;
      }
      function isTouch(event) {
        return "touches" in event;
      }
      function getPointerType(event) {
        if (isTouch(event))
          return "touch";
        if ("pointerType" in event)
          return event.pointerType;
        return "mouse";
      }
      function getCurrentTargetTouchList(event) {
        return Array.from(event.touches).filter((e8) => {
          var _event$currentTarget, _event$currentTarget$;
          return e8.target === event.currentTarget || ((_event$currentTarget = event.currentTarget) === null || _event$currentTarget === void 0 || (_event$currentTarget$ = _event$currentTarget.contains) === null || _event$currentTarget$ === void 0 ? void 0 : _event$currentTarget$.call(_event$currentTarget, e8.target));
        });
      }
      function getTouchList(event) {
        return event.type === "touchend" || event.type === "touchcancel" ? event.changedTouches : event.targetTouches;
      }
      function getValueEvent(event) {
        return isTouch(event) ? getTouchList(event)[0] : event;
      }
      function distanceAngle(P1, P2) {
        try {
          const dx = P2.clientX - P1.clientX;
          const dy = P2.clientY - P1.clientY;
          const cx = (P2.clientX + P1.clientX) / 2;
          const cy = (P2.clientY + P1.clientY) / 2;
          const distance = Math.hypot(dx, dy);
          const angle = -(Math.atan2(dx, dy) * 180) / Math.PI;
          const origin = [cx, cy];
          return {
            angle,
            distance,
            origin
          };
        } catch (_unused) {
        }
        return null;
      }
      function touchIds(event) {
        return getCurrentTargetTouchList(event).map((touch) => touch.identifier);
      }
      function touchDistanceAngle(event, ids) {
        const [P1, P2] = Array.from(event.touches).filter((touch) => ids.includes(touch.identifier));
        return distanceAngle(P1, P2);
      }
      function pointerId(event) {
        const valueEvent = getValueEvent(event);
        return isTouch(event) ? valueEvent.identifier : valueEvent.pointerId;
      }
      function pointerValues(event) {
        const valueEvent = getValueEvent(event);
        return [valueEvent.clientX, valueEvent.clientY];
      }
      var LINE_HEIGHT = 40;
      var PAGE_HEIGHT = 800;
      function wheelValues(event) {
        let {
          deltaX,
          deltaY,
          deltaMode
        } = event;
        if (deltaMode === 1) {
          deltaX *= LINE_HEIGHT;
          deltaY *= LINE_HEIGHT;
        } else if (deltaMode === 2) {
          deltaX *= PAGE_HEIGHT;
          deltaY *= PAGE_HEIGHT;
        }
        return [deltaX, deltaY];
      }
      function scrollValues(event) {
        var _ref, _ref2;
        const {
          scrollX,
          scrollY,
          scrollLeft,
          scrollTop
        } = event.currentTarget;
        return [(_ref = scrollX !== null && scrollX !== void 0 ? scrollX : scrollLeft) !== null && _ref !== void 0 ? _ref : 0, (_ref2 = scrollY !== null && scrollY !== void 0 ? scrollY : scrollTop) !== null && _ref2 !== void 0 ? _ref2 : 0];
      }
      function getEventDetails(event) {
        const payload = {};
        if ("buttons" in event)
          payload.buttons = event.buttons;
        if ("shiftKey" in event) {
          const {
            shiftKey,
            altKey,
            metaKey,
            ctrlKey
          } = event;
          Object.assign(payload, {
            shiftKey,
            altKey,
            metaKey,
            ctrlKey
          });
        }
        return payload;
      }
      function call(v2, ...args) {
        if (typeof v2 === "function") {
          return v2(...args);
        } else {
          return v2;
        }
      }
      function noop() {
      }
      function chain(...fns) {
        if (fns.length === 0)
          return noop;
        if (fns.length === 1)
          return fns[0];
        return function() {
          let result;
          for (const fn of fns) {
            result = fn.apply(this, arguments) || result;
          }
          return result;
        };
      }
      function assignDefault(value, fallback) {
        return Object.assign({}, fallback, value || {});
      }
      var BEFORE_LAST_KINEMATICS_DELAY = 32;
      var Engine = class {
        constructor(ctrl, args, key) {
          this.ctrl = ctrl;
          this.args = args;
          this.key = key;
          if (!this.state) {
            this.state = {};
            this.computeValues([0, 0]);
            this.computeInitial();
            if (this.init)
              this.init();
            this.reset();
          }
        }
        get state() {
          return this.ctrl.state[this.key];
        }
        set state(state) {
          this.ctrl.state[this.key] = state;
        }
        get shared() {
          return this.ctrl.state.shared;
        }
        get eventStore() {
          return this.ctrl.gestureEventStores[this.key];
        }
        get timeoutStore() {
          return this.ctrl.gestureTimeoutStores[this.key];
        }
        get config() {
          return this.ctrl.config[this.key];
        }
        get sharedConfig() {
          return this.ctrl.config.shared;
        }
        get handler() {
          return this.ctrl.handlers[this.key];
        }
        reset() {
          const {
            state,
            shared,
            ingKey,
            args
          } = this;
          shared[ingKey] = state._active = state.active = state._blocked = state._force = false;
          state._step = [false, false];
          state.intentional = false;
          state._movement = [0, 0];
          state._distance = [0, 0];
          state._direction = [0, 0];
          state._delta = [0, 0];
          state._bounds = [[-Infinity, Infinity], [-Infinity, Infinity]];
          state.args = args;
          state.axis = void 0;
          state.memo = void 0;
          state.elapsedTime = state.timeDelta = 0;
          state.direction = [0, 0];
          state.distance = [0, 0];
          state.overflow = [0, 0];
          state._movementBound = [false, false];
          state.velocity = [0, 0];
          state.movement = [0, 0];
          state.delta = [0, 0];
          state.timeStamp = 0;
        }
        start(event) {
          const state = this.state;
          const config = this.config;
          if (!state._active) {
            this.reset();
            this.computeInitial();
            state._active = true;
            state.target = event.target;
            state.currentTarget = event.currentTarget;
            state.lastOffset = config.from ? call(config.from, state) : state.offset;
            state.offset = state.lastOffset;
            state.startTime = state.timeStamp = event.timeStamp;
          }
        }
        computeValues(values) {
          const state = this.state;
          state._values = values;
          state.values = this.config.transform(values);
        }
        computeInitial() {
          const state = this.state;
          state._initial = state._values;
          state.initial = state.values;
        }
        compute(event) {
          const {
            state,
            config,
            shared
          } = this;
          state.args = this.args;
          let dt = 0;
          if (event) {
            state.event = event;
            if (config.preventDefault && event.cancelable)
              state.event.preventDefault();
            state.type = event.type;
            shared.touches = this.ctrl.pointerIds.size || this.ctrl.touchIds.size;
            shared.locked = !!document.pointerLockElement;
            Object.assign(shared, getEventDetails(event));
            shared.down = shared.pressed = shared.buttons % 2 === 1 || shared.touches > 0;
            dt = event.timeStamp - state.timeStamp;
            state.timeStamp = event.timeStamp;
            state.elapsedTime = state.timeStamp - state.startTime;
          }
          if (state._active) {
            const _absoluteDelta = state._delta.map(Math.abs);
            maths.V.addTo(state._distance, _absoluteDelta);
          }
          if (this.axisIntent)
            this.axisIntent(event);
          const [_m0, _m1] = state._movement;
          const [t0, t1] = config.threshold;
          const {
            _step,
            values
          } = state;
          if (config.hasCustomTransform) {
            if (_step[0] === false)
              _step[0] = Math.abs(_m0) >= t0 && values[0];
            if (_step[1] === false)
              _step[1] = Math.abs(_m1) >= t1 && values[1];
          } else {
            if (_step[0] === false)
              _step[0] = Math.abs(_m0) >= t0 && Math.sign(_m0) * t0;
            if (_step[1] === false)
              _step[1] = Math.abs(_m1) >= t1 && Math.sign(_m1) * t1;
          }
          state.intentional = _step[0] !== false || _step[1] !== false;
          if (!state.intentional)
            return;
          const movement = [0, 0];
          if (config.hasCustomTransform) {
            const [v0, v1] = values;
            movement[0] = _step[0] !== false ? v0 - _step[0] : 0;
            movement[1] = _step[1] !== false ? v1 - _step[1] : 0;
          } else {
            movement[0] = _step[0] !== false ? _m0 - _step[0] : 0;
            movement[1] = _step[1] !== false ? _m1 - _step[1] : 0;
          }
          if (this.restrictToAxis && !state._blocked)
            this.restrictToAxis(movement);
          const previousOffset = state.offset;
          const gestureIsActive = state._active && !state._blocked || state.active;
          if (gestureIsActive) {
            state.first = state._active && !state.active;
            state.last = !state._active && state.active;
            state.active = shared[this.ingKey] = state._active;
            if (event) {
              if (state.first) {
                if ("bounds" in config)
                  state._bounds = call(config.bounds, state);
                if (this.setup)
                  this.setup();
              }
              state.movement = movement;
              this.computeOffset();
            }
          }
          const [ox, oy] = state.offset;
          const [[x0, x1], [y0, y1]] = state._bounds;
          state.overflow = [ox < x0 ? -1 : ox > x1 ? 1 : 0, oy < y0 ? -1 : oy > y1 ? 1 : 0];
          state._movementBound[0] = state.overflow[0] ? state._movementBound[0] === false ? state._movement[0] : state._movementBound[0] : false;
          state._movementBound[1] = state.overflow[1] ? state._movementBound[1] === false ? state._movement[1] : state._movementBound[1] : false;
          const rubberband = state._active ? config.rubberband || [0, 0] : [0, 0];
          state.offset = maths.computeRubberband(state._bounds, state.offset, rubberband);
          state.delta = maths.V.sub(state.offset, previousOffset);
          this.computeMovement();
          if (gestureIsActive && (!state.last || dt > BEFORE_LAST_KINEMATICS_DELAY)) {
            state.delta = maths.V.sub(state.offset, previousOffset);
            const absoluteDelta = state.delta.map(Math.abs);
            maths.V.addTo(state.distance, absoluteDelta);
            state.direction = state.delta.map(Math.sign);
            state._direction = state._delta.map(Math.sign);
            if (!state.first && dt > 0) {
              state.velocity = [absoluteDelta[0] / dt, absoluteDelta[1] / dt];
              state.timeDelta = dt;
            }
          }
        }
        emit() {
          const state = this.state;
          const shared = this.shared;
          const config = this.config;
          if (!state._active)
            this.clean();
          if ((state._blocked || !state.intentional) && !state._force && !config.triggerAllEvents)
            return;
          const memo19 = this.handler(_objectSpread2(_objectSpread2(_objectSpread2({}, shared), state), {}, {
            [this.aliasKey]: state.values
          }));
          if (memo19 !== void 0)
            state.memo = memo19;
        }
        clean() {
          this.eventStore.clean();
          this.timeoutStore.clean();
        }
      };
      function selectAxis([dx, dy], threshold) {
        const absDx = Math.abs(dx);
        const absDy = Math.abs(dy);
        if (absDx > absDy && absDx > threshold) {
          return "x";
        }
        if (absDy > absDx && absDy > threshold) {
          return "y";
        }
        return void 0;
      }
      var CoordinatesEngine = class extends Engine {
        constructor(...args) {
          super(...args);
          _defineProperty(this, "aliasKey", "xy");
        }
        reset() {
          super.reset();
          this.state.axis = void 0;
        }
        init() {
          this.state.offset = [0, 0];
          this.state.lastOffset = [0, 0];
        }
        computeOffset() {
          this.state.offset = maths.V.add(this.state.lastOffset, this.state.movement);
        }
        computeMovement() {
          this.state.movement = maths.V.sub(this.state.offset, this.state.lastOffset);
        }
        axisIntent(event) {
          const state = this.state;
          const config = this.config;
          if (!state.axis && event) {
            const threshold = typeof config.axisThreshold === "object" ? config.axisThreshold[getPointerType(event)] : config.axisThreshold;
            state.axis = selectAxis(state._movement, threshold);
          }
          state._blocked = (config.lockDirection || !!config.axis) && !state.axis || !!config.axis && config.axis !== state.axis;
        }
        restrictToAxis(v2) {
          if (this.config.axis || this.config.lockDirection) {
            switch (this.state.axis) {
              case "x":
                v2[1] = 0;
                break;
              case "y":
                v2[0] = 0;
                break;
            }
          }
        }
      };
      var identity = (v2) => v2;
      var DEFAULT_RUBBERBAND = 0.15;
      var commonConfigResolver = {
        enabled(value = true) {
          return value;
        },
        eventOptions(value, _k, config) {
          return _objectSpread2(_objectSpread2({}, config.shared.eventOptions), value);
        },
        preventDefault(value = false) {
          return value;
        },
        triggerAllEvents(value = false) {
          return value;
        },
        rubberband(value = 0) {
          switch (value) {
            case true:
              return [DEFAULT_RUBBERBAND, DEFAULT_RUBBERBAND];
            case false:
              return [0, 0];
            default:
              return maths.V.toVector(value);
          }
        },
        from(value) {
          if (typeof value === "function")
            return value;
          if (value != null)
            return maths.V.toVector(value);
        },
        transform(value, _k, config) {
          const transform = value || config.shared.transform;
          this.hasCustomTransform = !!transform;
          return transform || identity;
        },
        threshold(value) {
          return maths.V.toVector(value, 0);
        }
      };
      var DEFAULT_AXIS_THRESHOLD = 0;
      var coordinatesConfigResolver = _objectSpread2(_objectSpread2({}, commonConfigResolver), {}, {
        axis(_v, _k, {
          axis
        }) {
          this.lockDirection = axis === "lock";
          if (!this.lockDirection)
            return axis;
        },
        axisThreshold(value = DEFAULT_AXIS_THRESHOLD) {
          return value;
        },
        bounds(value = {}) {
          if (typeof value === "function") {
            return (state) => coordinatesConfigResolver.bounds(value(state));
          }
          if ("current" in value) {
            return () => value.current;
          }
          if (typeof HTMLElement === "function" && value instanceof HTMLElement) {
            return value;
          }
          const {
            left = -Infinity,
            right = Infinity,
            top = -Infinity,
            bottom = Infinity
          } = value;
          return [[left, right], [top, bottom]];
        }
      });
      var KEYS_DELTA_MAP = {
        ArrowRight: (displacement, factor = 1) => [displacement * factor, 0],
        ArrowLeft: (displacement, factor = 1) => [-1 * displacement * factor, 0],
        ArrowUp: (displacement, factor = 1) => [0, -1 * displacement * factor],
        ArrowDown: (displacement, factor = 1) => [0, displacement * factor]
      };
      var DragEngine = class extends CoordinatesEngine {
        constructor(...args) {
          super(...args);
          _defineProperty(this, "ingKey", "dragging");
        }
        reset() {
          super.reset();
          const state = this.state;
          state._pointerId = void 0;
          state._pointerActive = false;
          state._keyboardActive = false;
          state._preventScroll = false;
          state._delayed = false;
          state.swipe = [0, 0];
          state.tap = false;
          state.canceled = false;
          state.cancel = this.cancel.bind(this);
        }
        setup() {
          const state = this.state;
          if (state._bounds instanceof HTMLElement) {
            const boundRect = state._bounds.getBoundingClientRect();
            const targetRect = state.currentTarget.getBoundingClientRect();
            const _bounds = {
              left: boundRect.left - targetRect.left + state.offset[0],
              right: boundRect.right - targetRect.right + state.offset[0],
              top: boundRect.top - targetRect.top + state.offset[1],
              bottom: boundRect.bottom - targetRect.bottom + state.offset[1]
            };
            state._bounds = coordinatesConfigResolver.bounds(_bounds);
          }
        }
        cancel() {
          const state = this.state;
          if (state.canceled)
            return;
          state.canceled = true;
          state._active = false;
          setTimeout(() => {
            this.compute();
            this.emit();
          }, 0);
        }
        setActive() {
          this.state._active = this.state._pointerActive || this.state._keyboardActive;
        }
        clean() {
          this.pointerClean();
          this.state._pointerActive = false;
          this.state._keyboardActive = false;
          super.clean();
        }
        pointerDown(event) {
          const config = this.config;
          const state = this.state;
          if (event.buttons != null && (Array.isArray(config.pointerButtons) ? !config.pointerButtons.includes(event.buttons) : config.pointerButtons !== -1 && config.pointerButtons !== event.buttons))
            return;
          const ctrlIds = this.ctrl.setEventIds(event);
          if (config.pointerCapture) {
            event.target.setPointerCapture(event.pointerId);
          }
          if (ctrlIds && ctrlIds.size > 1 && state._pointerActive)
            return;
          this.start(event);
          this.setupPointer(event);
          state._pointerId = pointerId(event);
          state._pointerActive = true;
          this.computeValues(pointerValues(event));
          this.computeInitial();
          if (config.preventScrollAxis && getPointerType(event) !== "mouse") {
            state._active = false;
            this.setupScrollPrevention(event);
          } else if (config.delay > 0) {
            this.setupDelayTrigger(event);
            if (config.triggerAllEvents) {
              this.compute(event);
              this.emit();
            }
          } else {
            this.startPointerDrag(event);
          }
        }
        startPointerDrag(event) {
          const state = this.state;
          state._active = true;
          state._preventScroll = true;
          state._delayed = false;
          this.compute(event);
          this.emit();
        }
        pointerMove(event) {
          const state = this.state;
          const config = this.config;
          if (!state._pointerActive)
            return;
          const id = pointerId(event);
          if (state._pointerId !== void 0 && id !== state._pointerId)
            return;
          const _values = pointerValues(event);
          if (document.pointerLockElement === event.target) {
            state._delta = [event.movementX, event.movementY];
          } else {
            state._delta = maths.V.sub(_values, state._values);
            this.computeValues(_values);
          }
          maths.V.addTo(state._movement, state._delta);
          this.compute(event);
          if (state._delayed && state.intentional) {
            this.timeoutStore.remove("dragDelay");
            state.active = false;
            this.startPointerDrag(event);
            return;
          }
          if (config.preventScrollAxis && !state._preventScroll) {
            if (state.axis) {
              if (state.axis === config.preventScrollAxis || config.preventScrollAxis === "xy") {
                state._active = false;
                this.clean();
                return;
              } else {
                this.timeoutStore.remove("startPointerDrag");
                this.startPointerDrag(event);
                return;
              }
            } else {
              return;
            }
          }
          this.emit();
        }
        pointerUp(event) {
          this.ctrl.setEventIds(event);
          try {
            if (this.config.pointerCapture && event.target.hasPointerCapture(event.pointerId)) {
              ;
              event.target.releasePointerCapture(event.pointerId);
            }
          } catch (_unused) {
          }
          const state = this.state;
          const config = this.config;
          if (!state._active || !state._pointerActive)
            return;
          const id = pointerId(event);
          if (state._pointerId !== void 0 && id !== state._pointerId)
            return;
          this.state._pointerActive = false;
          this.setActive();
          this.compute(event);
          const [dx, dy] = state._distance;
          state.tap = dx <= config.tapsThreshold && dy <= config.tapsThreshold;
          if (state.tap && config.filterTaps) {
            state._force = true;
          } else {
            const [_dx, _dy] = state._delta;
            const [_mx, _my] = state._movement;
            const [svx, svy] = config.swipe.velocity;
            const [sx, sy] = config.swipe.distance;
            const sdt = config.swipe.duration;
            if (state.elapsedTime < sdt) {
              const _vx = Math.abs(_dx / state.timeDelta);
              const _vy = Math.abs(_dy / state.timeDelta);
              if (_vx > svx && Math.abs(_mx) > sx)
                state.swipe[0] = Math.sign(_dx);
              if (_vy > svy && Math.abs(_my) > sy)
                state.swipe[1] = Math.sign(_dy);
            }
          }
          this.emit();
        }
        pointerClick(event) {
          if (!this.state.tap && event.detail > 0) {
            event.preventDefault();
            event.stopPropagation();
          }
        }
        setupPointer(event) {
          const config = this.config;
          const device = config.device;
          if (config.pointerLock) {
            event.currentTarget.requestPointerLock();
          }
          if (!config.pointerCapture) {
            this.eventStore.add(this.sharedConfig.window, device, "change", this.pointerMove.bind(this));
            this.eventStore.add(this.sharedConfig.window, device, "end", this.pointerUp.bind(this));
            this.eventStore.add(this.sharedConfig.window, device, "cancel", this.pointerUp.bind(this));
          }
        }
        pointerClean() {
          if (this.config.pointerLock && document.pointerLockElement === this.state.currentTarget) {
            document.exitPointerLock();
          }
        }
        preventScroll(event) {
          if (this.state._preventScroll && event.cancelable) {
            event.preventDefault();
          }
        }
        setupScrollPrevention(event) {
          this.state._preventScroll = false;
          persistEvent(event);
          const remove = this.eventStore.add(this.sharedConfig.window, "touch", "change", this.preventScroll.bind(this), {
            passive: false
          });
          this.eventStore.add(this.sharedConfig.window, "touch", "end", remove);
          this.eventStore.add(this.sharedConfig.window, "touch", "cancel", remove);
          this.timeoutStore.add("startPointerDrag", this.startPointerDrag.bind(this), this.config.preventScrollDelay, event);
        }
        setupDelayTrigger(event) {
          this.state._delayed = true;
          this.timeoutStore.add("dragDelay", () => {
            this.state._step = [0, 0];
            this.startPointerDrag(event);
          }, this.config.delay);
        }
        keyDown(event) {
          const deltaFn = KEYS_DELTA_MAP[event.key];
          if (deltaFn) {
            const state = this.state;
            const factor = event.shiftKey ? 10 : event.altKey ? 0.1 : 1;
            this.start(event);
            state._delta = deltaFn(this.config.keyboardDisplacement, factor);
            state._keyboardActive = true;
            maths.V.addTo(state._movement, state._delta);
            this.compute(event);
            this.emit();
          }
        }
        keyUp(event) {
          if (!(event.key in KEYS_DELTA_MAP))
            return;
          this.state._keyboardActive = false;
          this.setActive();
          this.compute(event);
          this.emit();
        }
        bind(bindFunction) {
          const device = this.config.device;
          bindFunction(device, "start", this.pointerDown.bind(this));
          if (this.config.pointerCapture) {
            bindFunction(device, "change", this.pointerMove.bind(this));
            bindFunction(device, "end", this.pointerUp.bind(this));
            bindFunction(device, "cancel", this.pointerUp.bind(this));
            bindFunction("lostPointerCapture", "", this.pointerUp.bind(this));
          }
          if (this.config.keys) {
            bindFunction("key", "down", this.keyDown.bind(this));
            bindFunction("key", "up", this.keyUp.bind(this));
          }
          if (this.config.filterTaps) {
            bindFunction("click", "", this.pointerClick.bind(this), {
              capture: true,
              passive: false
            });
          }
        }
      };
      function persistEvent(event) {
        "persist" in event && typeof event.persist === "function" && event.persist();
      }
      var isBrowser = typeof window !== "undefined" && window.document && window.document.createElement;
      function supportsTouchEvents() {
        return isBrowser && "ontouchstart" in window;
      }
      function isTouchScreen() {
        return supportsTouchEvents() || isBrowser && window.navigator.maxTouchPoints > 1;
      }
      function supportsPointerEvents() {
        return isBrowser && "onpointerdown" in window;
      }
      function supportsPointerLock() {
        return isBrowser && "exitPointerLock" in window.document;
      }
      function supportsGestureEvents() {
        try {
          return "constructor" in GestureEvent;
        } catch (e8) {
          return false;
        }
      }
      var SUPPORT = {
        isBrowser,
        gesture: supportsGestureEvents(),
        touch: supportsTouchEvents(),
        touchscreen: isTouchScreen(),
        pointer: supportsPointerEvents(),
        pointerLock: supportsPointerLock()
      };
      var DEFAULT_PREVENT_SCROLL_DELAY = 250;
      var DEFAULT_DRAG_DELAY = 180;
      var DEFAULT_SWIPE_VELOCITY = 0.5;
      var DEFAULT_SWIPE_DISTANCE = 50;
      var DEFAULT_SWIPE_DURATION = 250;
      var DEFAULT_KEYBOARD_DISPLACEMENT = 10;
      var DEFAULT_DRAG_AXIS_THRESHOLD = {
        mouse: 0,
        touch: 0,
        pen: 8
      };
      var dragConfigResolver = _objectSpread2(_objectSpread2({}, coordinatesConfigResolver), {}, {
        device(_v, _k, {
          pointer: {
            touch = false,
            lock = false,
            mouse = false
          } = {}
        }) {
          this.pointerLock = lock && SUPPORT.pointerLock;
          if (SUPPORT.touch && touch)
            return "touch";
          if (this.pointerLock)
            return "mouse";
          if (SUPPORT.pointer && !mouse)
            return "pointer";
          if (SUPPORT.touch)
            return "touch";
          return "mouse";
        },
        preventScrollAxis(value, _k, {
          preventScroll
        }) {
          this.preventScrollDelay = typeof preventScroll === "number" ? preventScroll : preventScroll || preventScroll === void 0 && value ? DEFAULT_PREVENT_SCROLL_DELAY : void 0;
          if (!SUPPORT.touchscreen || preventScroll === false)
            return void 0;
          return value ? value : preventScroll !== void 0 ? "y" : void 0;
        },
        pointerCapture(_v, _k, {
          pointer: {
            capture = true,
            buttons = 1,
            keys = true
          } = {}
        }) {
          this.pointerButtons = buttons;
          this.keys = keys;
          return !this.pointerLock && this.device === "pointer" && capture;
        },
        threshold(value, _k, {
          filterTaps = false,
          tapsThreshold = 3,
          axis = void 0
        }) {
          const threshold = maths.V.toVector(value, filterTaps ? tapsThreshold : axis ? 1 : 0);
          this.filterTaps = filterTaps;
          this.tapsThreshold = tapsThreshold;
          return threshold;
        },
        swipe({
          velocity = DEFAULT_SWIPE_VELOCITY,
          distance = DEFAULT_SWIPE_DISTANCE,
          duration = DEFAULT_SWIPE_DURATION
        } = {}) {
          return {
            velocity: this.transform(maths.V.toVector(velocity)),
            distance: this.transform(maths.V.toVector(distance)),
            duration
          };
        },
        delay(value = 0) {
          switch (value) {
            case true:
              return DEFAULT_DRAG_DELAY;
            case false:
              return 0;
            default:
              return value;
          }
        },
        axisThreshold(value) {
          if (!value)
            return DEFAULT_DRAG_AXIS_THRESHOLD;
          return _objectSpread2(_objectSpread2({}, DEFAULT_DRAG_AXIS_THRESHOLD), value);
        },
        keyboardDisplacement(value = DEFAULT_KEYBOARD_DISPLACEMENT) {
          return value;
        }
      });
      function clampStateInternalMovementToBounds(state) {
        const [ox, oy] = state.overflow;
        const [dx, dy] = state._delta;
        const [dirx, diry] = state._direction;
        if (ox < 0 && dx > 0 && dirx < 0 || ox > 0 && dx < 0 && dirx > 0) {
          state._movement[0] = state._movementBound[0];
        }
        if (oy < 0 && dy > 0 && diry < 0 || oy > 0 && dy < 0 && diry > 0) {
          state._movement[1] = state._movementBound[1];
        }
      }
      var SCALE_ANGLE_RATIO_INTENT_DEG = 30;
      var PINCH_WHEEL_RATIO = 100;
      var PinchEngine = class extends Engine {
        constructor(...args) {
          super(...args);
          _defineProperty(this, "ingKey", "pinching");
          _defineProperty(this, "aliasKey", "da");
        }
        init() {
          this.state.offset = [1, 0];
          this.state.lastOffset = [1, 0];
          this.state._pointerEvents = new Map();
        }
        reset() {
          super.reset();
          const state = this.state;
          state._touchIds = [];
          state.canceled = false;
          state.cancel = this.cancel.bind(this);
          state.turns = 0;
        }
        computeOffset() {
          const {
            type,
            movement,
            lastOffset
          } = this.state;
          if (type === "wheel") {
            this.state.offset = maths.V.add(movement, lastOffset);
          } else {
            this.state.offset = [(1 + movement[0]) * lastOffset[0], movement[1] + lastOffset[1]];
          }
        }
        computeMovement() {
          const {
            offset,
            lastOffset
          } = this.state;
          this.state.movement = [offset[0] / lastOffset[0], offset[1] - lastOffset[1]];
        }
        axisIntent() {
          const state = this.state;
          const [_m0, _m1] = state._movement;
          if (!state.axis) {
            const axisMovementDifference = Math.abs(_m0) * SCALE_ANGLE_RATIO_INTENT_DEG - Math.abs(_m1);
            if (axisMovementDifference < 0)
              state.axis = "angle";
            else if (axisMovementDifference > 0)
              state.axis = "scale";
          }
        }
        restrictToAxis(v2) {
          if (this.config.lockDirection) {
            if (this.state.axis === "scale")
              v2[1] = 0;
            else if (this.state.axis === "angle")
              v2[0] = 0;
          }
        }
        cancel() {
          const state = this.state;
          if (state.canceled)
            return;
          setTimeout(() => {
            state.canceled = true;
            state._active = false;
            this.compute();
            this.emit();
          }, 0);
        }
        touchStart(event) {
          this.ctrl.setEventIds(event);
          const state = this.state;
          const ctrlTouchIds = this.ctrl.touchIds;
          if (state._active) {
            if (state._touchIds.every((id) => ctrlTouchIds.has(id)))
              return;
          }
          if (ctrlTouchIds.size < 2)
            return;
          this.start(event);
          state._touchIds = Array.from(ctrlTouchIds).slice(0, 2);
          const payload = touchDistanceAngle(event, state._touchIds);
          if (!payload)
            return;
          this.pinchStart(event, payload);
        }
        pointerStart(event) {
          if (event.buttons != null && event.buttons % 2 !== 1)
            return;
          this.ctrl.setEventIds(event);
          event.target.setPointerCapture(event.pointerId);
          const state = this.state;
          const _pointerEvents = state._pointerEvents;
          const ctrlPointerIds = this.ctrl.pointerIds;
          if (state._active) {
            if (Array.from(_pointerEvents.keys()).every((id) => ctrlPointerIds.has(id)))
              return;
          }
          if (_pointerEvents.size < 2) {
            _pointerEvents.set(event.pointerId, event);
          }
          if (state._pointerEvents.size < 2)
            return;
          this.start(event);
          const payload = distanceAngle(...Array.from(_pointerEvents.values()));
          if (!payload)
            return;
          this.pinchStart(event, payload);
        }
        pinchStart(event, payload) {
          const state = this.state;
          state.origin = payload.origin;
          this.computeValues([payload.distance, payload.angle]);
          this.computeInitial();
          this.compute(event);
          this.emit();
        }
        touchMove(event) {
          if (!this.state._active)
            return;
          const payload = touchDistanceAngle(event, this.state._touchIds);
          if (!payload)
            return;
          this.pinchMove(event, payload);
        }
        pointerMove(event) {
          const _pointerEvents = this.state._pointerEvents;
          if (_pointerEvents.has(event.pointerId)) {
            _pointerEvents.set(event.pointerId, event);
          }
          if (!this.state._active)
            return;
          const payload = distanceAngle(...Array.from(_pointerEvents.values()));
          if (!payload)
            return;
          this.pinchMove(event, payload);
        }
        pinchMove(event, payload) {
          const state = this.state;
          const prev_a = state._values[1];
          const delta_a = payload.angle - prev_a;
          let delta_turns = 0;
          if (Math.abs(delta_a) > 270)
            delta_turns += Math.sign(delta_a);
          this.computeValues([payload.distance, payload.angle - 360 * delta_turns]);
          state.origin = payload.origin;
          state.turns = delta_turns;
          state._movement = [state._values[0] / state._initial[0] - 1, state._values[1] - state._initial[1]];
          this.compute(event);
          this.emit();
        }
        touchEnd(event) {
          this.ctrl.setEventIds(event);
          if (!this.state._active)
            return;
          if (this.state._touchIds.some((id) => !this.ctrl.touchIds.has(id))) {
            this.state._active = false;
            this.compute(event);
            this.emit();
          }
        }
        pointerEnd(event) {
          const state = this.state;
          this.ctrl.setEventIds(event);
          try {
            event.target.releasePointerCapture(event.pointerId);
          } catch (_unused) {
          }
          if (state._pointerEvents.has(event.pointerId)) {
            state._pointerEvents.delete(event.pointerId);
          }
          if (!state._active)
            return;
          if (state._pointerEvents.size < 2) {
            state._active = false;
            this.compute(event);
            this.emit();
          }
        }
        gestureStart(event) {
          if (event.cancelable)
            event.preventDefault();
          const state = this.state;
          if (state._active)
            return;
          this.start(event);
          this.computeValues([event.scale, event.rotation]);
          state.origin = [event.clientX, event.clientY];
          this.compute(event);
          this.emit();
        }
        gestureMove(event) {
          if (event.cancelable)
            event.preventDefault();
          if (!this.state._active)
            return;
          const state = this.state;
          this.computeValues([event.scale, event.rotation]);
          state.origin = [event.clientX, event.clientY];
          const _previousMovement = state._movement;
          state._movement = [event.scale - 1, event.rotation];
          state._delta = maths.V.sub(state._movement, _previousMovement);
          this.compute(event);
          this.emit();
        }
        gestureEnd(event) {
          if (!this.state._active)
            return;
          this.state._active = false;
          this.compute(event);
          this.emit();
        }
        wheel(event) {
          const modifierKey = this.config.modifierKey;
          if (modifierKey && (Array.isArray(modifierKey) ? !modifierKey.find((k) => event[k]) : !event[modifierKey]))
            return;
          if (!this.state._active)
            this.wheelStart(event);
          else
            this.wheelChange(event);
          this.timeoutStore.add("wheelEnd", this.wheelEnd.bind(this));
        }
        wheelStart(event) {
          this.start(event);
          this.wheelChange(event);
        }
        wheelChange(event) {
          const isR3f = "uv" in event;
          if (!isR3f) {
            if (event.cancelable) {
              event.preventDefault();
            }
          }
          const state = this.state;
          state._delta = [-wheelValues(event)[1] / PINCH_WHEEL_RATIO * state.offset[0], 0];
          maths.V.addTo(state._movement, state._delta);
          clampStateInternalMovementToBounds(state);
          this.state.origin = [event.clientX, event.clientY];
          this.compute(event);
          this.emit();
        }
        wheelEnd() {
          if (!this.state._active)
            return;
          this.state._active = false;
          this.compute();
          this.emit();
        }
        bind(bindFunction) {
          const device = this.config.device;
          if (!!device) {
            bindFunction(device, "start", this[device + "Start"].bind(this));
            bindFunction(device, "change", this[device + "Move"].bind(this));
            bindFunction(device, "end", this[device + "End"].bind(this));
            bindFunction(device, "cancel", this[device + "End"].bind(this));
            bindFunction("lostPointerCapture", "", this[device + "End"].bind(this));
          }
          if (this.config.pinchOnWheel) {
            bindFunction("wheel", "", this.wheel.bind(this), {
              passive: false
            });
          }
        }
      };
      var pinchConfigResolver = _objectSpread2(_objectSpread2({}, commonConfigResolver), {}, {
        device(_v, _k, {
          shared,
          pointer: {
            touch = false
          } = {}
        }) {
          const sharedConfig = shared;
          if (sharedConfig.target && !SUPPORT.touch && SUPPORT.gesture)
            return "gesture";
          if (SUPPORT.touch && touch)
            return "touch";
          if (SUPPORT.touchscreen) {
            if (SUPPORT.pointer)
              return "pointer";
            if (SUPPORT.touch)
              return "touch";
          }
        },
        bounds(_v, _k, {
          scaleBounds = {},
          angleBounds = {}
        }) {
          const _scaleBounds = (state) => {
            const D2 = assignDefault(call(scaleBounds, state), {
              min: -Infinity,
              max: Infinity
            });
            return [D2.min, D2.max];
          };
          const _angleBounds = (state) => {
            const A2 = assignDefault(call(angleBounds, state), {
              min: -Infinity,
              max: Infinity
            });
            return [A2.min, A2.max];
          };
          if (typeof scaleBounds !== "function" && typeof angleBounds !== "function")
            return [_scaleBounds(), _angleBounds()];
          return (state) => [_scaleBounds(state), _angleBounds(state)];
        },
        threshold(value, _k, config) {
          this.lockDirection = config.axis === "lock";
          const threshold = maths.V.toVector(value, this.lockDirection ? [0.1, 3] : 0);
          return threshold;
        },
        modifierKey(value) {
          if (value === void 0)
            return "ctrlKey";
          return value;
        },
        pinchOnWheel(value = true) {
          return value;
        }
      });
      var MoveEngine = class extends CoordinatesEngine {
        constructor(...args) {
          super(...args);
          _defineProperty(this, "ingKey", "moving");
        }
        move(event) {
          if (this.config.mouseOnly && event.pointerType !== "mouse")
            return;
          if (!this.state._active)
            this.moveStart(event);
          else
            this.moveChange(event);
          this.timeoutStore.add("moveEnd", this.moveEnd.bind(this));
        }
        moveStart(event) {
          this.start(event);
          this.computeValues(pointerValues(event));
          this.compute(event);
          this.computeInitial();
          this.emit();
        }
        moveChange(event) {
          if (!this.state._active)
            return;
          const values = pointerValues(event);
          const state = this.state;
          state._delta = maths.V.sub(values, state._values);
          maths.V.addTo(state._movement, state._delta);
          this.computeValues(values);
          this.compute(event);
          this.emit();
        }
        moveEnd(event) {
          if (!this.state._active)
            return;
          this.state._active = false;
          this.compute(event);
          this.emit();
        }
        bind(bindFunction) {
          bindFunction("pointer", "change", this.move.bind(this));
          bindFunction("pointer", "leave", this.moveEnd.bind(this));
        }
      };
      var moveConfigResolver = _objectSpread2(_objectSpread2({}, coordinatesConfigResolver), {}, {
        mouseOnly: (value = true) => value
      });
      var ScrollEngine = class extends CoordinatesEngine {
        constructor(...args) {
          super(...args);
          _defineProperty(this, "ingKey", "scrolling");
        }
        scroll(event) {
          if (!this.state._active)
            this.start(event);
          this.scrollChange(event);
          this.timeoutStore.add("scrollEnd", this.scrollEnd.bind(this));
        }
        scrollChange(event) {
          if (event.cancelable)
            event.preventDefault();
          const state = this.state;
          const values = scrollValues(event);
          state._delta = maths.V.sub(values, state._values);
          maths.V.addTo(state._movement, state._delta);
          this.computeValues(values);
          this.compute(event);
          this.emit();
        }
        scrollEnd() {
          if (!this.state._active)
            return;
          this.state._active = false;
          this.compute();
          this.emit();
        }
        bind(bindFunction) {
          bindFunction("scroll", "", this.scroll.bind(this));
        }
      };
      var scrollConfigResolver = coordinatesConfigResolver;
      var WheelEngine = class extends CoordinatesEngine {
        constructor(...args) {
          super(...args);
          _defineProperty(this, "ingKey", "wheeling");
        }
        wheel(event) {
          if (!this.state._active)
            this.start(event);
          this.wheelChange(event);
          this.timeoutStore.add("wheelEnd", this.wheelEnd.bind(this));
        }
        wheelChange(event) {
          const state = this.state;
          state._delta = wheelValues(event);
          maths.V.addTo(state._movement, state._delta);
          clampStateInternalMovementToBounds(state);
          this.compute(event);
          this.emit();
        }
        wheelEnd() {
          if (!this.state._active)
            return;
          this.state._active = false;
          this.compute();
          this.emit();
        }
        bind(bindFunction) {
          bindFunction("wheel", "", this.wheel.bind(this));
        }
      };
      var wheelConfigResolver = coordinatesConfigResolver;
      var HoverEngine = class extends CoordinatesEngine {
        constructor(...args) {
          super(...args);
          _defineProperty(this, "ingKey", "hovering");
        }
        enter(event) {
          if (this.config.mouseOnly && event.pointerType !== "mouse")
            return;
          this.start(event);
          this.computeValues(pointerValues(event));
          this.compute(event);
          this.emit();
        }
        leave(event) {
          if (this.config.mouseOnly && event.pointerType !== "mouse")
            return;
          const state = this.state;
          if (!state._active)
            return;
          state._active = false;
          const values = pointerValues(event);
          state._movement = state._delta = maths.V.sub(values, state._values);
          this.computeValues(values);
          this.compute(event);
          state.delta = state.movement;
          this.emit();
        }
        bind(bindFunction) {
          bindFunction("pointer", "enter", this.enter.bind(this));
          bindFunction("pointer", "leave", this.leave.bind(this));
        }
      };
      var hoverConfigResolver = _objectSpread2(_objectSpread2({}, coordinatesConfigResolver), {}, {
        mouseOnly: (value = true) => value
      });
      var EngineMap = new Map();
      var ConfigResolverMap = new Map();
      function registerAction2(action) {
        EngineMap.set(action.key, action.engine);
        ConfigResolverMap.set(action.key, action.resolver);
      }
      var dragAction2 = {
        key: "drag",
        engine: DragEngine,
        resolver: dragConfigResolver
      };
      var hoverAction2 = {
        key: "hover",
        engine: HoverEngine,
        resolver: hoverConfigResolver
      };
      var moveAction2 = {
        key: "move",
        engine: MoveEngine,
        resolver: moveConfigResolver
      };
      var pinchAction2 = {
        key: "pinch",
        engine: PinchEngine,
        resolver: pinchConfigResolver
      };
      var scrollAction2 = {
        key: "scroll",
        engine: ScrollEngine,
        resolver: scrollConfigResolver
      };
      var wheelAction2 = {
        key: "wheel",
        engine: WheelEngine,
        resolver: wheelConfigResolver
      };
      exports.ConfigResolverMap = ConfigResolverMap;
      exports.EngineMap = EngineMap;
      exports.SUPPORT = SUPPORT;
      exports._defineProperty = _defineProperty;
      exports._objectSpread2 = _objectSpread2;
      exports.chain = chain;
      exports.dragAction = dragAction2;
      exports.hoverAction = hoverAction2;
      exports.isTouch = isTouch;
      exports.moveAction = moveAction2;
      exports.parseProp = parseProp;
      exports.pinchAction = pinchAction2;
      exports.registerAction = registerAction2;
      exports.scrollAction = scrollAction2;
      exports.toDomEventType = toDomEventType;
      exports.toHandlerProp = toHandlerProp;
      exports.touchIds = touchIds;
      exports.wheelAction = wheelAction2;
    }
  });

  // node_modules/@use-gesture/core/actions/dist/use-gesture-core-actions.cjs.prod.js
  var require_use_gesture_core_actions_cjs_prod = __commonJS({
    "node_modules/@use-gesture/core/actions/dist/use-gesture-core-actions.cjs.prod.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var actions_dist_useGestureCoreActions = require_actions_89e642c9_cjs_prod();
      require_maths_83bc6f64_cjs_prod();
      exports.ConfigResolverMap = actions_dist_useGestureCoreActions.ConfigResolverMap;
      exports.EngineMap = actions_dist_useGestureCoreActions.EngineMap;
      exports.dragAction = actions_dist_useGestureCoreActions.dragAction;
      exports.hoverAction = actions_dist_useGestureCoreActions.hoverAction;
      exports.moveAction = actions_dist_useGestureCoreActions.moveAction;
      exports.pinchAction = actions_dist_useGestureCoreActions.pinchAction;
      exports.registerAction = actions_dist_useGestureCoreActions.registerAction;
      exports.scrollAction = actions_dist_useGestureCoreActions.scrollAction;
      exports.wheelAction = actions_dist_useGestureCoreActions.wheelAction;
    }
  });

  // node_modules/@use-gesture/core/actions/dist/use-gesture-core-actions.cjs.js
  var require_use_gesture_core_actions_cjs = __commonJS({
    "node_modules/@use-gesture/core/actions/dist/use-gesture-core-actions.cjs.js"(exports, module) {
      "use strict";
      if (true) {
        module.exports = require_use_gesture_core_actions_cjs_prod();
      } else {
        module.exports = null;
      }
    }
  });

  // node_modules/@use-gesture/core/dist/use-gesture-core.cjs.prod.js
  var require_use_gesture_core_cjs_prod = __commonJS({
    "node_modules/@use-gesture/core/dist/use-gesture-core.cjs.prod.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var actions_dist_useGestureCoreActions = require_actions_89e642c9_cjs_prod();
      require_maths_83bc6f64_cjs_prod();
      function _objectWithoutPropertiesLoose2(source, excluded) {
        if (source == null)
          return {};
        var target = {};
        var sourceKeys = Object.keys(source);
        var key, i2;
        for (i2 = 0; i2 < sourceKeys.length; i2++) {
          key = sourceKeys[i2];
          if (excluded.indexOf(key) >= 0)
            continue;
          target[key] = source[key];
        }
        return target;
      }
      function _objectWithoutProperties(source, excluded) {
        if (source == null)
          return {};
        var target = _objectWithoutPropertiesLoose2(source, excluded);
        var key, i2;
        if (Object.getOwnPropertySymbols) {
          var sourceSymbolKeys = Object.getOwnPropertySymbols(source);
          for (i2 = 0; i2 < sourceSymbolKeys.length; i2++) {
            key = sourceSymbolKeys[i2];
            if (excluded.indexOf(key) >= 0)
              continue;
            if (!Object.prototype.propertyIsEnumerable.call(source, key))
              continue;
            target[key] = source[key];
          }
        }
        return target;
      }
      var sharedConfigResolver = {
        target(value) {
          if (value) {
            return () => "current" in value ? value.current : value;
          }
          return void 0;
        },
        enabled(value = true) {
          return value;
        },
        window(value = actions_dist_useGestureCoreActions.SUPPORT.isBrowser ? window : void 0) {
          return value;
        },
        eventOptions({
          passive = true,
          capture = false
        } = {}) {
          return {
            passive,
            capture
          };
        },
        transform(value) {
          return value;
        }
      };
      var _excluded = ["target", "eventOptions", "window", "enabled", "transform"];
      function resolveWith(config = {}, resolvers) {
        const result = {};
        for (const [key, resolver] of Object.entries(resolvers)) {
          switch (typeof resolver) {
            case "function":
              {
                result[key] = resolver.call(result, config[key], key, config);
              }
              break;
            case "object":
              result[key] = resolveWith(config[key], resolver);
              break;
            case "boolean":
              if (resolver)
                result[key] = config[key];
              break;
          }
        }
        return result;
      }
      function parse(newConfig, gestureKey, _config = {}) {
        const _ref = newConfig, {
          target,
          eventOptions,
          window: window2,
          enabled,
          transform
        } = _ref, rest = _objectWithoutProperties(_ref, _excluded);
        _config.shared = resolveWith({
          target,
          eventOptions,
          window: window2,
          enabled,
          transform
        }, sharedConfigResolver);
        if (gestureKey) {
          const resolver = actions_dist_useGestureCoreActions.ConfigResolverMap.get(gestureKey);
          _config[gestureKey] = resolveWith(actions_dist_useGestureCoreActions._objectSpread2({
            shared: _config.shared
          }, rest), resolver);
        } else {
          for (const key in rest) {
            const resolver = actions_dist_useGestureCoreActions.ConfigResolverMap.get(key);
            if (resolver) {
              _config[key] = resolveWith(actions_dist_useGestureCoreActions._objectSpread2({
                shared: _config.shared
              }, rest[key]), resolver);
            }
          }
        }
        return _config;
      }
      var EventStore = class {
        constructor(ctrl, gestureKey) {
          actions_dist_useGestureCoreActions._defineProperty(this, "_listeners", new Set());
          this._ctrl = ctrl;
          this._gestureKey = gestureKey;
        }
        add(element, device, action, handler, options) {
          const listeners = this._listeners;
          const type = actions_dist_useGestureCoreActions.toDomEventType(device, action);
          const _options = this._gestureKey ? this._ctrl.config[this._gestureKey].eventOptions : {};
          const eventOptions = actions_dist_useGestureCoreActions._objectSpread2(actions_dist_useGestureCoreActions._objectSpread2({}, _options), options);
          element.addEventListener(type, handler, eventOptions);
          const remove = () => {
            element.removeEventListener(type, handler, eventOptions);
            listeners.delete(remove);
          };
          listeners.add(remove);
          return remove;
        }
        clean() {
          this._listeners.forEach((remove) => remove());
          this._listeners.clear();
        }
      };
      var TimeoutStore = class {
        constructor() {
          actions_dist_useGestureCoreActions._defineProperty(this, "_timeouts", new Map());
        }
        add(key, callback, ms = 140, ...args) {
          this.remove(key);
          this._timeouts.set(key, window.setTimeout(callback, ms, ...args));
        }
        remove(key) {
          const timeout = this._timeouts.get(key);
          if (timeout)
            window.clearTimeout(timeout);
        }
        clean() {
          this._timeouts.forEach((timeout) => void window.clearTimeout(timeout));
          this._timeouts.clear();
        }
      };
      var Controller2 = class {
        constructor(handlers) {
          actions_dist_useGestureCoreActions._defineProperty(this, "gestures", new Set());
          actions_dist_useGestureCoreActions._defineProperty(this, "_targetEventStore", new EventStore(this));
          actions_dist_useGestureCoreActions._defineProperty(this, "gestureEventStores", {});
          actions_dist_useGestureCoreActions._defineProperty(this, "gestureTimeoutStores", {});
          actions_dist_useGestureCoreActions._defineProperty(this, "handlers", {});
          actions_dist_useGestureCoreActions._defineProperty(this, "config", {});
          actions_dist_useGestureCoreActions._defineProperty(this, "pointerIds", new Set());
          actions_dist_useGestureCoreActions._defineProperty(this, "touchIds", new Set());
          actions_dist_useGestureCoreActions._defineProperty(this, "state", {
            shared: {
              shiftKey: false,
              metaKey: false,
              ctrlKey: false,
              altKey: false
            }
          });
          resolveGestures(this, handlers);
        }
        setEventIds(event) {
          if (actions_dist_useGestureCoreActions.isTouch(event)) {
            this.touchIds = new Set(actions_dist_useGestureCoreActions.touchIds(event));
            return this.touchIds;
          } else if ("pointerId" in event) {
            if (event.type === "pointerup" || event.type === "pointercancel")
              this.pointerIds.delete(event.pointerId);
            else if (event.type === "pointerdown")
              this.pointerIds.add(event.pointerId);
            return this.pointerIds;
          }
        }
        applyHandlers(handlers, nativeHandlers) {
          this.handlers = handlers;
          this.nativeHandlers = nativeHandlers;
        }
        applyConfig(config, gestureKey) {
          this.config = parse(config, gestureKey, this.config);
        }
        clean() {
          this._targetEventStore.clean();
          for (const key of this.gestures) {
            this.gestureEventStores[key].clean();
            this.gestureTimeoutStores[key].clean();
          }
        }
        effect() {
          if (this.config.shared.target)
            this.bind();
          return () => this._targetEventStore.clean();
        }
        bind(...args) {
          const sharedConfig = this.config.shared;
          const props = {};
          let target;
          if (sharedConfig.target) {
            target = sharedConfig.target();
            if (!target)
              return;
          }
          if (sharedConfig.enabled) {
            for (const gestureKey of this.gestures) {
              const gestureConfig = this.config[gestureKey];
              const bindFunction = bindToProps(props, gestureConfig.eventOptions, !!target);
              if (gestureConfig.enabled) {
                const Engine = actions_dist_useGestureCoreActions.EngineMap.get(gestureKey);
                new Engine(this, args, gestureKey).bind(bindFunction);
              }
            }
            const nativeBindFunction = bindToProps(props, sharedConfig.eventOptions, !!target);
            for (const eventKey in this.nativeHandlers) {
              nativeBindFunction(eventKey, "", (event) => this.nativeHandlers[eventKey](actions_dist_useGestureCoreActions._objectSpread2(actions_dist_useGestureCoreActions._objectSpread2({}, this.state.shared), {}, {
                event,
                args
              })), void 0, true);
            }
          }
          for (const handlerProp in props) {
            props[handlerProp] = actions_dist_useGestureCoreActions.chain(...props[handlerProp]);
          }
          if (!target)
            return props;
          for (const handlerProp in props) {
            const {
              device,
              capture,
              passive
            } = actions_dist_useGestureCoreActions.parseProp(handlerProp);
            this._targetEventStore.add(target, device, "", props[handlerProp], {
              capture,
              passive
            });
          }
        }
      };
      function setupGesture(ctrl, gestureKey) {
        ctrl.gestures.add(gestureKey);
        ctrl.gestureEventStores[gestureKey] = new EventStore(ctrl, gestureKey);
        ctrl.gestureTimeoutStores[gestureKey] = new TimeoutStore();
      }
      function resolveGestures(ctrl, internalHandlers) {
        if (internalHandlers.drag)
          setupGesture(ctrl, "drag");
        if (internalHandlers.wheel)
          setupGesture(ctrl, "wheel");
        if (internalHandlers.scroll)
          setupGesture(ctrl, "scroll");
        if (internalHandlers.move)
          setupGesture(ctrl, "move");
        if (internalHandlers.pinch)
          setupGesture(ctrl, "pinch");
        if (internalHandlers.hover)
          setupGesture(ctrl, "hover");
      }
      var bindToProps = (props, eventOptions, withPassiveOption) => (device, action, handler, options = {}, isNative = false) => {
        var _options$capture, _options$passive;
        const capture = (_options$capture = options.capture) !== null && _options$capture !== void 0 ? _options$capture : eventOptions.capture;
        const passive = (_options$passive = options.passive) !== null && _options$passive !== void 0 ? _options$passive : eventOptions.passive;
        let handlerProp = isNative ? device : actions_dist_useGestureCoreActions.toHandlerProp(device, action, capture);
        if (withPassiveOption && passive)
          handlerProp += "Passive";
        props[handlerProp] = props[handlerProp] || [];
        props[handlerProp].push(handler);
      };
      var RE_NOT_NATIVE = /^on(Drag|Wheel|Scroll|Move|Pinch|Hover)/;
      function sortHandlers(_handlers2) {
        const native = {};
        const handlers = {};
        const actions = new Set();
        for (let key in _handlers2) {
          if (RE_NOT_NATIVE.test(key)) {
            actions.add(RegExp.lastMatch);
            handlers[key] = _handlers2[key];
          } else {
            native[key] = _handlers2[key];
          }
        }
        return [handlers, native, actions];
      }
      function registerGesture(actions, handlers, handlerKey, key, internalHandlers, config) {
        if (!actions.has(handlerKey))
          return;
        if (!actions_dist_useGestureCoreActions.EngineMap.has(key)) {
          return;
        }
        const startKey = handlerKey + "Start";
        const endKey = handlerKey + "End";
        const fn = (state) => {
          let memo19 = void 0;
          if (state.first && startKey in handlers)
            handlers[startKey](state);
          if (handlerKey in handlers)
            memo19 = handlers[handlerKey](state);
          if (state.last && endKey in handlers)
            handlers[endKey](state);
          return memo19;
        };
        internalHandlers[key] = fn;
        config[key] = config[key] || {};
      }
      function parseMergedHandlers2(mergedHandlers, mergedConfig) {
        const [handlers, nativeHandlers, actions] = sortHandlers(mergedHandlers);
        const internalHandlers = {};
        registerGesture(actions, handlers, "onDrag", "drag", internalHandlers, mergedConfig);
        registerGesture(actions, handlers, "onWheel", "wheel", internalHandlers, mergedConfig);
        registerGesture(actions, handlers, "onScroll", "scroll", internalHandlers, mergedConfig);
        registerGesture(actions, handlers, "onPinch", "pinch", internalHandlers, mergedConfig);
        registerGesture(actions, handlers, "onMove", "move", internalHandlers, mergedConfig);
        registerGesture(actions, handlers, "onHover", "hover", internalHandlers, mergedConfig);
        return {
          handlers: internalHandlers,
          config: mergedConfig,
          nativeHandlers
        };
      }
      exports.Controller = Controller2;
      exports.parseMergedHandlers = parseMergedHandlers2;
    }
  });

  // node_modules/@use-gesture/core/dist/use-gesture-core.cjs.js
  var require_use_gesture_core_cjs = __commonJS({
    "node_modules/@use-gesture/core/dist/use-gesture-core.cjs.js"(exports, module) {
      "use strict";
      if (true) {
        module.exports = require_use_gesture_core_cjs_prod();
      } else {
        module.exports = null;
      }
    }
  });

  // node_modules/@use-gesture/core/utils/dist/use-gesture-core-utils.cjs.prod.js
  var require_use_gesture_core_utils_cjs_prod = __commonJS({
    "node_modules/@use-gesture/core/utils/dist/use-gesture-core-utils.cjs.prod.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var maths = require_maths_83bc6f64_cjs_prod();
      exports.rubberbandIfOutOfBounds = maths.rubberbandIfOutOfBounds;
    }
  });

  // node_modules/@use-gesture/core/utils/dist/use-gesture-core-utils.cjs.js
  var require_use_gesture_core_utils_cjs = __commonJS({
    "node_modules/@use-gesture/core/utils/dist/use-gesture-core-utils.cjs.js"(exports, module) {
      "use strict";
      if (true) {
        module.exports = require_use_gesture_core_utils_cjs_prod();
      } else {
        module.exports = null;
      }
    }
  });

  // node_modules/@use-gesture/core/types/dist/use-gesture-core-types.cjs.prod.js
  var require_use_gesture_core_types_cjs_prod = __commonJS({
    "node_modules/@use-gesture/core/types/dist/use-gesture-core-types.cjs.prod.js"() {
      "use strict";
    }
  });

  // node_modules/@use-gesture/core/types/dist/use-gesture-core-types.cjs.js
  var require_use_gesture_core_types_cjs = __commonJS({
    "node_modules/@use-gesture/core/types/dist/use-gesture-core-types.cjs.js"(exports, module) {
      "use strict";
      if (true) {
        module.exports = require_use_gesture_core_types_cjs_prod();
      } else {
        module.exports = null;
      }
    }
  });

  // src/index.tsx
  var import_react54 = __toModule(require_react());
  var import_react_dom = __toModule(require_react_dom());

  // src/app.tsx
  var React12 = __toModule(require_react());

  // src/components/editor/editor.tsx
  var React4 = __toModule(require_react());

  // node_modules/@tldraw/core/dist/esm/index.js
  var import_react2 = __toModule(require_react());
  var import_react3 = __toModule(require_react());
  var import_react4 = __toModule(require_react());
  var import_react5 = __toModule(require_react());

  // node_modules/@use-gesture/react/dist/use-gesture-react.esm.js
  var use_gesture_react_esm_exports = {};
  __export(use_gesture_react_esm_exports, {
    createUseGesture: () => createUseGesture,
    useDrag: () => useDrag,
    useGesture: () => useGesture,
    useHover: () => useHover,
    useMove: () => useMove,
    usePinch: () => usePinch,
    useScroll: () => useScroll,
    useWheel: () => useWheel
  });
  var import_actions = __toModule(require_use_gesture_core_actions_cjs());
  __reExport(use_gesture_react_esm_exports, __toModule(require_use_gesture_core_actions_cjs()));
  var import_react = __toModule(require_react());
  var import_core = __toModule(require_use_gesture_core_cjs());
  __reExport(use_gesture_react_esm_exports, __toModule(require_use_gesture_core_utils_cjs()));
  __reExport(use_gesture_react_esm_exports, __toModule(require_use_gesture_core_types_cjs()));
  function useRecognizers(handlers, config = {}, gestureKey, nativeHandlers) {
    const ctrl = import_react.default.useMemo(() => new import_core.Controller(handlers), []);
    ctrl.applyHandlers(handlers, nativeHandlers);
    ctrl.applyConfig(config, gestureKey);
    import_react.default.useEffect(ctrl.effect.bind(ctrl));
    import_react.default.useEffect(() => {
      return ctrl.clean.bind(ctrl);
    }, []);
    if (config.target === void 0) {
      return ctrl.bind.bind(ctrl);
    }
    return void 0;
  }
  function useDrag(handler, config) {
    (0, import_actions.registerAction)(import_actions.dragAction);
    return useRecognizers({
      drag: handler
    }, config || {}, "drag");
  }
  function usePinch(handler, config) {
    (0, import_actions.registerAction)(import_actions.pinchAction);
    return useRecognizers({
      pinch: handler
    }, config || {}, "pinch");
  }
  function useWheel(handler, config) {
    (0, import_actions.registerAction)(import_actions.wheelAction);
    return useRecognizers({
      wheel: handler
    }, config || {}, "wheel");
  }
  function useScroll(handler, config) {
    (0, import_actions.registerAction)(import_actions.scrollAction);
    return useRecognizers({
      scroll: handler
    }, config || {}, "scroll");
  }
  function useMove(handler, config) {
    (0, import_actions.registerAction)(import_actions.moveAction);
    return useRecognizers({
      move: handler
    }, config || {}, "move");
  }
  function useHover(handler, config) {
    (0, import_actions.registerAction)(import_actions.hoverAction);
    return useRecognizers({
      hover: handler
    }, config || {}, "hover");
  }
  function createUseGesture(actions) {
    actions.forEach(import_actions.registerAction);
    return function useGesture2(_handlers2, _config) {
      const {
        handlers,
        nativeHandlers,
        config
      } = (0, import_core.parseMergedHandlers)(_handlers2, _config || {});
      return useRecognizers(handlers, config, void 0, nativeHandlers);
    };
  }
  function useGesture(handlers, config) {
    const hook = createUseGesture([import_actions.dragAction, import_actions.pinchAction, import_actions.scrollAction, import_actions.wheelAction, import_actions.moveAction, import_actions.hoverAction]);
    return hook(handlers, config || {});
  }

  // node_modules/@tldraw/core/node_modules/@tldraw/vec/dist/index.mjs
  var h = Object.defineProperty;
  var d = (s, n3, r4) => n3 in s ? h(s, n3, { enumerable: true, configurable: true, writable: true, value: r4 }) : s[n3] = r4;
  var m = (s, n3, r4) => (d(s, typeof n3 != "symbol" ? n3 + "" : n3, r4), r4);
  var t = class {
    static clamp(n3, r4, u3) {
      return Math.max(r4, typeof u3 != "undefined" ? Math.min(n3, u3) : n3);
    }
    static clampV(n3, r4, u3) {
      return n3.map((b4) => u3 ? t.clamp(b4, r4, u3) : t.clamp(b4, r4));
    }
    static cross(n3, r4, u3) {
      return (r4[0] - n3[0]) * (u3[1] - n3[1]) - (u3[0] - n3[0]) * (r4[1] - n3[1]);
    }
    static snap(n3, r4 = 1) {
      return [Math.round(n3[0] / r4) * r4, Math.round(n3[1] / r4) * r4];
    }
  };
  var e = t;
  m(e, "neg", (n3) => [-n3[0], -n3[1]]), m(e, "add", (n3, r4) => [n3[0] + r4[0], n3[1] + r4[1]]), m(e, "addScalar", (n3, r4) => [n3[0] + r4, n3[1] + r4]), m(e, "sub", (n3, r4) => [n3[0] - r4[0], n3[1] - r4[1]]), m(e, "subScalar", (n3, r4) => [n3[0] - r4, n3[1] - r4]), m(e, "vec", (n3, r4) => [r4[0] - n3[0], r4[1] - n3[1]]), m(e, "mul", (n3, r4) => [n3[0] * r4, n3[1] * r4]), m(e, "mulV", (n3, r4) => [n3[0] * r4[0], n3[1] * r4[1]]), m(e, "div", (n3, r4) => [n3[0] / r4, n3[1] / r4]), m(e, "divV", (n3, r4) => [n3[0] / r4[0], n3[1] / r4[1]]), m(e, "per", (n3) => [n3[1], -n3[0]]), m(e, "dpr", (n3, r4) => n3[0] * r4[0] + n3[1] * r4[1]), m(e, "cpr", (n3, r4) => n3[0] * r4[1] - r4[0] * n3[1]), m(e, "len2", (n3) => n3[0] * n3[0] + n3[1] * n3[1]), m(e, "len", (n3) => Math.hypot(n3[0], n3[1])), m(e, "pry", (n3, r4) => t.dpr(n3, r4) / t.len(r4)), m(e, "uni", (n3) => t.div(n3, t.len(n3))), m(e, "normalize", (n3) => t.uni(n3)), m(e, "tangent", (n3, r4) => t.uni(t.sub(n3, r4))), m(e, "dist2", (n3, r4) => t.len2(t.sub(n3, r4))), m(e, "dist", (n3, r4) => Math.hypot(n3[1] - r4[1], n3[0] - r4[0])), m(e, "fastDist", (n3, r4) => {
    let u3 = [r4[0] - n3[0], r4[1] - n3[1]], b4 = [Math.abs(u3[0]), Math.abs(u3[1])], a3 = 1 / Math.max(b4[0], b4[1]);
    return a3 = a3 * (1.29289 - (b4[0] + b4[1]) * a3 * 0.29289), [u3[0] * a3, u3[1] * a3];
  }), m(e, "ang", (n3, r4) => Math.atan2(t.cpr(n3, r4), t.dpr(n3, r4))), m(e, "angle", (n3, r4) => Math.atan2(r4[1] - n3[1], r4[0] - n3[0])), m(e, "med", (n3, r4) => t.mul(t.add(n3, r4), 0.5)), m(e, "rot", (n3, r4 = 0) => [n3[0] * Math.cos(r4) - n3[1] * Math.sin(r4), n3[0] * Math.sin(r4) + n3[1] * Math.cos(r4)]), m(e, "rotWith", (n3, r4, u3 = 0) => {
    if (u3 === 0)
      return n3;
    let b4 = Math.sin(u3), a3 = Math.cos(u3), i2 = n3[0] - r4[0], o5 = n3[1] - r4[1], c = i2 * a3 - o5 * b4, l5 = i2 * b4 + o5 * a3;
    return [c + r4[0], l5 + r4[1]];
  }), m(e, "isEqual", (n3, r4) => n3[0] === r4[0] && n3[1] === r4[1]), m(e, "lrp", (n3, r4, u3) => t.add(n3, t.mul(t.sub(r4, n3), u3))), m(e, "int", (n3, r4, u3, b4, a3 = 1) => {
    let i2 = (t.clamp(u3, b4) - u3) / (b4 - u3);
    return t.add(t.mul(n3, 1 - i2), t.mul(r4, a3));
  }), m(e, "ang3", (n3, r4, u3) => {
    let b4 = t.vec(r4, n3), a3 = t.vec(r4, u3);
    return t.ang(b4, a3);
  }), m(e, "abs", (n3) => [Math.abs(n3[0]), Math.abs(n3[1])]), m(e, "rescale", (n3, r4) => {
    let u3 = t.len(n3);
    return [r4 * n3[0] / u3, r4 * n3[1] / u3];
  }), m(e, "isLeft", (n3, r4, u3) => (r4[0] - n3[0]) * (u3[1] - n3[1]) - (u3[0] - n3[0]) * (r4[1] - n3[1])), m(e, "clockwise", (n3, r4, u3) => t.isLeft(n3, r4, u3) > 0), m(e, "toFixed", (n3) => n3.map((r4) => Math.round(r4 * 100) / 100)), m(e, "nearestPointOnLineThroughPoint", (n3, r4, u3) => t.add(n3, t.mul(r4, t.pry(t.sub(u3, n3), r4)))), m(e, "distanceToLineThroughPoint", (n3, r4, u3) => t.dist(u3, t.nearestPointOnLineThroughPoint(n3, r4, u3))), m(e, "nearestPointOnLineSegment", (n3, r4, u3, b4 = true) => {
    let a3 = t.uni(t.sub(r4, n3)), i2 = t.add(n3, t.mul(a3, t.pry(t.sub(u3, n3), a3)));
    if (b4) {
      if (i2[0] < Math.min(n3[0], r4[0]))
        return n3[0] < r4[0] ? n3 : r4;
      if (i2[0] > Math.max(n3[0], r4[0]))
        return n3[0] > r4[0] ? n3 : r4;
      if (i2[1] < Math.min(n3[1], r4[1]))
        return n3[1] < r4[1] ? n3 : r4;
      if (i2[1] > Math.max(n3[1], r4[1]))
        return n3[1] > r4[1] ? n3 : r4;
    }
    return i2;
  }), m(e, "distanceToLineSegment", (n3, r4, u3, b4 = true) => t.dist(u3, t.nearestPointOnLineSegment(n3, r4, u3, b4))), m(e, "nearestPointOnBounds", (n3, r4) => [t.clamp(r4[0], n3.minX, n3.maxX), t.clamp(r4[1], n3.minY, n3.maxY)]), m(e, "distanceToBounds", (n3, r4) => t.dist(r4, t.nearestPointOnBounds(n3, r4))), m(e, "nudge", (n3, r4, u3) => t.isEqual(n3, r4) ? n3 : t.add(n3, t.mul(t.uni(t.sub(r4, n3)), u3))), m(e, "nudgeAtAngle", (n3, r4, u3) => [Math.cos(r4) * u3 + n3[0], Math.sin(r4) * u3 + n3[1]]), m(e, "toPrecision", (n3, r4 = 4) => [+n3[0].toPrecision(r4), +n3[1].toPrecision(r4)]), m(e, "pointsBetween", (n3, r4, u3 = 6) => Array.from(Array(u3)).map((b4, a3) => {
    let i2 = a3 / (u3 - 1), o5 = Math.min(1, 0.5 + Math.abs(0.5 - i2));
    return [...t.lrp(n3, r4, i2), o5];
  })), m(e, "slope", (n3, r4) => n3[0] === r4[0] ? NaN : (n3[1] - r4[1]) / (n3[0] - r4[0])), m(e, "max", (...n3) => [Math.max(...n3.map((r4) => r4[0])), Math.max(...n3.map((r4) => r4[1]))]), m(e, "min", (...n3) => [Math.min(...n3.map((r4) => r4[0])), Math.min(...n3.map((r4) => r4[1]))]);

  // node_modules/@tldraw/core/dist/esm/index.js
  var import_react7 = __toModule(require_react());
  var import_react8 = __toModule(require_react());
  var import_react9 = __toModule(require_react());
  var import_react10 = __toModule(require_react());
  var import_react11 = __toModule(require_react());
  var import_react12 = __toModule(require_react());
  var import_react13 = __toModule(require_react());
  var import_react14 = __toModule(require_react());
  var import_react15 = __toModule(require_react());
  var import_react16 = __toModule(require_react());
  var import_react17 = __toModule(require_react());
  var import_react18 = __toModule(require_react());
  var import_react19 = __toModule(require_react());
  var import_react20 = __toModule(require_react());
  var import_react21 = __toModule(require_react());
  var import_react22 = __toModule(require_react());
  var import_react23 = __toModule(require_react());
  var import_react24 = __toModule(require_react());
  var import_react25 = __toModule(require_react());
  var import_react26 = __toModule(require_react());
  var import_react27 = __toModule(require_react());
  var import_react28 = __toModule(require_react());
  var import_react29 = __toModule(require_react());
  var import_react30 = __toModule(require_react());
  var import_react31 = __toModule(require_react());
  var import_react32 = __toModule(require_react());
  var import_react33 = __toModule(require_react());
  var import_react34 = __toModule(require_react());
  var import_react35 = __toModule(require_react());
  var import_react36 = __toModule(require_react());
  var import_react37 = __toModule(require_react());
  var import_react38 = __toModule(require_react());
  var import_react39 = __toModule(require_react());
  var import_react40 = __toModule(require_react());
  var import_react41 = __toModule(require_react());
  var import_react42 = __toModule(require_react());
  var import_react43 = __toModule(require_react());
  var import_react44 = __toModule(require_react());
  var import_react45 = __toModule(require_react());
  var import_react46 = __toModule(require_react());
  var import_react47 = __toModule(require_react());
  var import_react48 = __toModule(require_react());
  var import_react49 = __toModule(require_react());

  // node_modules/@tldraw/core/node_modules/@tldraw/intersect/dist/index.mjs
  function l(e8, ...n3) {
    return { didIntersect: n3.length > 0, message: e8, points: n3 };
  }
  function I(e8, n3, t6 = 0) {
    let r4 = [e8[0] + n3[0] / 2, e8[1] + n3[1] / 2], i2 = e.rotWith(e8, r4, t6), u3 = e.rotWith(e.add(e8, [n3[0], 0]), r4, t6), s = e.rotWith(e.add(e8, n3), r4, t6), o5 = e.rotWith(e.add(e8, [0, n3[1]]), r4, t6);
    return [["top", [i2, u3]], ["right", [u3, s]], ["bottom", [s, o5]], ["left", [o5, i2]]];
  }
  function B(e8, n3, t6, r4) {
    let i2 = e.sub(e8, t6), u3 = e.sub(r4, t6), s = e.sub(n3, e8), o5 = u3[0] * i2[1] - u3[1] * i2[0], c = s[0] * i2[1] - s[1] * i2[0], m4 = u3[1] * s[0] - u3[0] * s[1];
    if (o5 === 0 || c === 0)
      return l("coincident");
    if (m4 === 0)
      return l("parallel");
    if (m4 !== 0) {
      let b4 = o5 / m4, f3 = c / m4;
      if (0 <= b4 && b4 <= 1 && 0 <= f3 && f3 <= 1)
        return l("intersection", e.add(e8, e.mul(s, b4)));
    }
    return l("no intersection");
  }
  function S(e8, n3, t6) {
    let r4 = [];
    for (let i2 = 1; i2 < t6.length; i2++) {
      let u3 = B(e8, n3, t6[i2 - 1], t6[i2]);
      u3 && r4.push(...u3.points);
    }
    return r4.length === 0 ? l("no intersection") : l("intersection", ...t6);
  }
  function w(e8, n3, t6) {
    return I(e8, n3).reduce((i2, [u3, [s, o5]]) => {
      let c = S(s, o5, t6);
      return c.didIntersect && i2.push(l(u3, ...c.points)), i2;
    }, []).filter((i2) => i2.didIntersect);
  }
  function Q(e8, n3) {
    return w([n3.minX, n3.minY], [n3.width, n3.height], e8);
  }

  // node_modules/@tldraw/core/dist/esm/index.js
  var __defProp2 = Object.defineProperty;
  var __defProps2 = Object.defineProperties;
  var __getOwnPropDescs2 = Object.getOwnPropertyDescriptors;
  var __getOwnPropSymbols2 = Object.getOwnPropertySymbols;
  var __hasOwnProp2 = Object.prototype.hasOwnProperty;
  var __propIsEnum2 = Object.prototype.propertyIsEnumerable;
  var __defNormalProp2 = (obj, key, value) => key in obj ? __defProp2(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues2 = (a3, b4) => {
    for (var prop in b4 || (b4 = {}))
      if (__hasOwnProp2.call(b4, prop))
        __defNormalProp2(a3, prop, b4[prop]);
    if (__getOwnPropSymbols2)
      for (var prop of __getOwnPropSymbols2(b4)) {
        if (__propIsEnum2.call(b4, prop))
          __defNormalProp2(a3, prop, b4[prop]);
      }
    return a3;
  };
  var __spreadProps2 = (a3, b4) => __defProps2(a3, __getOwnPropDescs2(b4));
  var __objRest2 = (source, exclude) => {
    var target = {};
    for (var prop in source)
      if (__hasOwnProp2.call(source, prop) && exclude.indexOf(prop) < 0)
        target[prop] = source[prop];
    if (source != null && __getOwnPropSymbols2)
      for (var prop of __getOwnPropSymbols2(source)) {
        if (exclude.indexOf(prop) < 0 && __propIsEnum2.call(source, prop))
          target[prop] = source[prop];
      }
    return target;
  };
  var TLContext = (0, import_react4.createContext)({});
  function useTLContext() {
    const context2 = (0, import_react4.useContext)(TLContext);
    return context2;
  }
  function useZoomEvents(zoom, ref) {
    const rOriginPoint = (0, import_react5.useRef)(void 0);
    const rPinchPoint = (0, import_react5.useRef)(void 0);
    const rDelta = (0, import_react5.useRef)([0, 0]);
    const { inputs: inputs2, bounds, callbacks } = useTLContext();
    (0, import_react5.useEffect)(() => {
      const preventGesture = (event) => {
        event.preventDefault();
      };
      document.addEventListener("gesturestart", preventGesture);
      document.addEventListener("gesturechange", preventGesture);
      return () => {
        document.removeEventListener("gesturestart", preventGesture);
        document.removeEventListener("gesturechange", preventGesture);
      };
    }, []);
    useGesture({
      onWheel: ({ delta, event: e8 }) => {
        var _a, _b, _c, _d;
        if (e8.altKey && e8.buttons === 0) {
          const point = (_b = (_a = inputs2.pointer) == null ? void 0 : _a.point) != null ? _b : [bounds.width / 2, bounds.height / 2];
          const info2 = inputs2.pinch(point, point);
          (_c = callbacks.onZoom) == null ? void 0 : _c.call(callbacks, __spreadProps2(__spreadValues2({}, info2), { delta: [...point, -e8.deltaY] }), e8);
          return;
        }
        e8.preventDefault();
        if (inputs2.isPinching)
          return;
        if (e.isEqual(delta, [0, 0]))
          return;
        const info = inputs2.pan(delta, e8);
        (_d = callbacks.onPan) == null ? void 0 : _d.call(callbacks, info, e8);
      },
      onPinchStart: ({ origin, event }) => {
        var _a;
        const elm = ref.current;
        if (!elm || !(event.target === elm || elm.contains(event.target)))
          return;
        const info = inputs2.pinch(origin, origin);
        inputs2.isPinching = true;
        (_a = callbacks.onPinchStart) == null ? void 0 : _a.call(callbacks, info, event);
        rPinchPoint.current = info.point;
        rOriginPoint.current = info.origin;
        rDelta.current = [0, 0];
      },
      onPinchEnd: ({ origin, event }) => {
        var _a;
        const elm = ref.current;
        if (!(event.target === elm || (elm == null ? void 0 : elm.contains(event.target))))
          return;
        const info = inputs2.pinch(origin, origin);
        inputs2.isPinching = false;
        (_a = callbacks.onPinchEnd) == null ? void 0 : _a.call(callbacks, info, event);
        rPinchPoint.current = void 0;
        rOriginPoint.current = void 0;
        rDelta.current = [0, 0];
      },
      onPinch: ({ origin, offset, event }) => {
        var _a;
        const elm = ref.current;
        if (!(event.target === elm || (elm == null ? void 0 : elm.contains(event.target))))
          return;
        if (!rOriginPoint.current)
          return;
        const info = inputs2.pinch(origin, rOriginPoint.current);
        const trueDelta = e.sub(info.delta, rDelta.current);
        rDelta.current = info.delta;
        (_a = callbacks.onPinch) == null ? void 0 : _a.call(callbacks, __spreadProps2(__spreadValues2({}, info), {
          point: info.point,
          origin: rOriginPoint.current,
          delta: [...trueDelta, offset[0]]
        }), event);
        rPinchPoint.current = origin;
      }
    }, {
      target: ref,
      eventOptions: { passive: false },
      pinch: {
        from: zoom,
        scaleBounds: () => ({ from: inputs2.zoom, max: 5, min: 0.1 })
      }
    });
  }
  var TLBoundsEdge;
  (function(TLBoundsEdge2) {
    TLBoundsEdge2["Top"] = "top_edge";
    TLBoundsEdge2["Right"] = "right_edge";
    TLBoundsEdge2["Bottom"] = "bottom_edge";
    TLBoundsEdge2["Left"] = "left_edge";
  })(TLBoundsEdge || (TLBoundsEdge = {}));
  var TLBoundsCorner;
  (function(TLBoundsCorner2) {
    TLBoundsCorner2["TopLeft"] = "top_left_corner";
    TLBoundsCorner2["TopRight"] = "top_right_corner";
    TLBoundsCorner2["BottomRight"] = "bottom_right_corner";
    TLBoundsCorner2["BottomLeft"] = "bottom_left_corner";
  })(TLBoundsCorner || (TLBoundsCorner = {}));
  var SnapPoints;
  (function(SnapPoints2) {
    SnapPoints2["minX"] = "minX";
    SnapPoints2["midX"] = "midX";
    SnapPoints2["maxX"] = "maxX";
    SnapPoints2["minY"] = "minY";
    SnapPoints2["midY"] = "midY";
    SnapPoints2["maxY"] = "maxY";
  })(SnapPoints || (SnapPoints = {}));
  if (!String.prototype.replaceAll) {
    String.prototype.replaceAll = function(str, newStr) {
      if (Object.prototype.toString.call(str).toLowerCase() === "[object regexp]") {
        return this.replace(str, newStr);
      }
      return this.replace(new RegExp(str, "g"), newStr);
    };
  }
  var TAU = Math.PI * 2;
  var _Utils = class {
    static filterObject(obj, fn) {
      return Object.fromEntries(Object.entries(obj).filter(fn));
    }
    static lerp(y1, y2, mu) {
      mu = _Utils.clamp(mu, 0, 1);
      return y1 * (1 - mu) + y2 * mu;
    }
    static lerpColor(color1, color2, factor = 0.5) {
      function h2r(hex) {
        const result2 = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return [parseInt(result2[1], 16), parseInt(result2[2], 16), parseInt(result2[3], 16)];
      }
      function r2h(rgb) {
        return "#" + ((1 << 24) + (rgb[0] << 16) + (rgb[1] << 8) + rgb[2]).toString(16).slice(1);
      }
      const c1 = h2r(color1) || [0, 0, 0];
      const c2 = h2r(color2) || [0, 0, 0];
      const result = c1.slice();
      for (let i2 = 0; i2 < 3; i2++) {
        result[i2] = Math.round(result[i2] + factor * (c2[i2] - c1[i2]));
      }
      return r2h(result);
    }
    static modulate(value, rangeA, rangeB, clamp2 = false) {
      const [fromLow, fromHigh] = rangeA;
      const [v0, v1] = rangeB;
      const result = v0 + (value - fromLow) / (fromHigh - fromLow) * (v1 - v0);
      return clamp2 ? v0 < v1 ? Math.max(Math.min(result, v1), v0) : Math.max(Math.min(result, v0), v1) : result;
    }
    static clamp(n3, min, max) {
      return Math.max(min, typeof max !== "undefined" ? Math.min(n3, max) : n3);
    }
    static compress(s) {
      return s;
    }
    static decompress(s) {
      return s;
    }
    static deepClone(obj) {
      if (obj === null)
        return obj;
      if (Array.isArray(obj)) {
        return [...obj];
      }
      if (typeof obj === "object") {
        const clone = __spreadValues2({}, obj);
        Object.keys(clone).forEach((key) => clone[key] = typeof obj[key] === "object" ? _Utils.deepClone(obj[key]) : obj[key]);
        return clone;
      }
      return obj;
    }
    static rng(seed = "") {
      let x3 = 0;
      let y2 = 0;
      let z = 0;
      let w3 = 0;
      function next() {
        const t6 = x3 ^ x3 << 11;
        x3 = y2;
        y2 = z;
        z = w3;
        w3 ^= (w3 >>> 19 ^ t6 ^ t6 >>> 8) >>> 0;
        return w3 / 4294967296;
      }
      for (let k = 0; k < seed.length + 64; k++) {
        x3 ^= seed.charCodeAt(k) | 0;
        next();
      }
      return next;
    }
    static getRectangleSides(point, size, rotation = 0) {
      const center = [point[0] + size[0] / 2, point[1] + size[1] / 2];
      const tl = e.rotWith(point, center, rotation);
      const tr = e.rotWith(e.add(point, [size[0], 0]), center, rotation);
      const br = e.rotWith(e.add(point, size), center, rotation);
      const bl = e.rotWith(e.add(point, [0, size[1]]), center, rotation);
      return [
        ["top", [tl, tr]],
        ["right", [tr, br]],
        ["bottom", [br, bl]],
        ["left", [bl, tl]]
      ];
    }
    static getBoundsSides(bounds) {
      return this.getRectangleSides([bounds.minX, bounds.minY], [bounds.width, bounds.height]);
    }
    static shallowEqual(objA, objB) {
      if (objA === objB)
        return true;
      if (!objA || !objB)
        return false;
      const aKeys = Object.keys(objA);
      const bKeys = Object.keys(objB);
      const len = aKeys.length;
      if (bKeys.length !== len)
        return false;
      for (let i2 = 0; i2 < len; i2++) {
        const key = aKeys[i2];
        if (objA[key] !== objB[key] || !Object.prototype.hasOwnProperty.call(objB, key)) {
          return false;
        }
      }
      return true;
    }
    static getCircleTangentToPoint(C2, r4, P2, side) {
      const B3 = e.lrp(C2, P2, 0.5);
      const r1 = e.dist(C2, B3);
      const delta = e.sub(B3, C2);
      const d3 = e.len(delta);
      if (!(d3 <= r4 + r1 && d3 >= Math.abs(r4 - r1))) {
        return null;
      }
      const a3 = (r4 * r4 - r1 * r1 + d3 * d3) / (2 * d3);
      const n3 = 1 / d3;
      const p3 = e.add(C2, e.mul(delta, a3 * n3));
      const h4 = Math.sqrt(r4 * r4 - a3 * a3);
      const k = e.mul(e.per(delta), h4 * n3);
      return side === 0 ? e.add(p3, k) : e.sub(p3, k);
    }
    static getOuterTangentsOfCircles(C0, r0, C1, r1) {
      const a0 = e.angle(C0, C1);
      const d3 = e.dist(C0, C1);
      if (d3 < Math.abs(r1 - r0)) {
        return null;
      }
      const a1 = Math.acos((r0 - r1) / d3);
      const t0 = a0 + a1;
      const t1 = a0 - a1;
      return [
        [C0[0] + r0 * Math.cos(t1), C0[1] + r0 * Math.sin(t1)],
        [C1[0] + r1 * Math.cos(t1), C1[1] + r1 * Math.sin(t1)],
        [C0[0] + r0 * Math.cos(t0), C0[1] + r0 * Math.sin(t0)],
        [C1[0] + r1 * Math.cos(t0), C1[1] + r1 * Math.sin(t0)]
      ];
    }
    static getClosestPointOnCircle(C2, r4, P2) {
      const v2 = e.sub(C2, P2);
      return e.sub(C2, e.mul(e.div(v2, e.len(v2)), r4));
    }
    static circleFromThreePoints(A2, B3, C2) {
      const [x1, y1] = A2;
      const [x22, y2] = B3;
      const [x3, y3] = C2;
      const a3 = x1 * (y2 - y3) - y1 * (x22 - x3) + x22 * y3 - x3 * y2;
      const b4 = (x1 * x1 + y1 * y1) * (y3 - y2) + (x22 * x22 + y2 * y2) * (y1 - y3) + (x3 * x3 + y3 * y3) * (y2 - y1);
      const c = (x1 * x1 + y1 * y1) * (x22 - x3) + (x22 * x22 + y2 * y2) * (x3 - x1) + (x3 * x3 + y3 * y3) * (x1 - x22);
      const x4 = -b4 / (2 * a3);
      const y4 = -c / (2 * a3);
      return [x4, y4, Math.hypot(x4 - x1, y4 - y1)];
    }
    static perimeterOfEllipse(rx, ry) {
      const h4 = Math.pow(rx - ry, 2) / Math.pow(rx + ry, 2);
      const p3 = Math.PI * (rx + ry) * (1 + 3 * h4 / (10 + Math.sqrt(4 - 3 * h4)));
      return p3;
    }
    static shortAngleDist(a0, a1) {
      const max = Math.PI * 2;
      const da = (a1 - a0) % max;
      return 2 * da % max - da;
    }
    static longAngleDist(a0, a1) {
      return Math.PI * 2 - _Utils.shortAngleDist(a0, a1);
    }
    static lerpAngles(a0, a1, t6) {
      return a0 + _Utils.shortAngleDist(a0, a1) * t6;
    }
    static angleDelta(a0, a1) {
      return _Utils.shortAngleDist(a0, a1);
    }
    static getSweep(C2, A2, B3) {
      return _Utils.angleDelta(e.angle(C2, A2), e.angle(C2, B3));
    }
    static rotatePoint(A2, B3, angle) {
      const s = Math.sin(angle);
      const c = Math.cos(angle);
      const px = A2[0] - B3[0];
      const py = A2[1] - B3[1];
      const nx = px * c - py * s;
      const ny = px * s + py * c;
      return [nx + B3[0], ny + B3[1]];
    }
    static clampRadians(r4) {
      return (Math.PI * 2 + r4) % (Math.PI * 2);
    }
    static snapAngleToSegments(r4, segments) {
      const seg = Math.PI * 2 / segments;
      return Math.floor((_Utils.clampRadians(r4) + seg / 2) / seg) * seg;
    }
    static isAngleBetween(a3, b4, c) {
      if (c === a3 || c === b4)
        return true;
      const AB = (b4 - a3 + TAU) % TAU;
      const AC = (c - a3 + TAU) % TAU;
      return AB <= Math.PI !== AC > AB;
    }
    static degreesToRadians(d3) {
      return d3 * Math.PI / 180;
    }
    static radiansToDegrees(r4) {
      return r4 * 180 / Math.PI;
    }
    static getArcLength(C2, r4, A2, B3) {
      const sweep = _Utils.getSweep(C2, A2, B3);
      return r4 * (2 * Math.PI) * (sweep / (2 * Math.PI));
    }
    static getSweepFlag(A2, B3, C2) {
      const angleAC = e.angle(A2, C2);
      const angleAB = e.angle(A2, B3);
      const angleCAB = (angleAB - angleAC + 3 * Math.PI) % (2 * Math.PI) - Math.PI;
      return angleCAB > 0 ? 0 : 1;
    }
    static getLargeArcFlag(A2, C2, P2) {
      const anglePA = e.angle(P2, A2);
      const anglePC = e.angle(P2, C2);
      const angleAPC = (anglePC - anglePA + 3 * Math.PI) % (2 * Math.PI) - Math.PI;
      return Math.abs(angleAPC) > Math.PI / 2 ? 0 : 1;
    }
    static getArcDashOffset(C2, r4, A2, B3, step) {
      const del0 = _Utils.getSweepFlag(C2, A2, B3);
      const len0 = _Utils.getArcLength(C2, r4, A2, B3);
      const off0 = del0 < 0 ? len0 : 2 * Math.PI * C2[2] - len0;
      return -off0 / 2 + step;
    }
    static getEllipseDashOffset(A2, step) {
      const c = 2 * Math.PI * A2[2];
      return -c / 2 + -step;
    }
    static getTLBezierCurveSegments(points, tension = 0.4) {
      const len = points.length;
      const cpoints = [...points];
      if (len < 2) {
        throw Error("Curve must have at least two points.");
      }
      for (let i2 = 1; i2 < len - 1; i2++) {
        const p0 = points[i2 - 1];
        const p1 = points[i2];
        const p22 = points[i2 + 1];
        const pdx = p22[0] - p0[0];
        const pdy = p22[1] - p0[1];
        const pd = Math.hypot(pdx, pdy);
        const nx = pdx / pd;
        const ny = pdy / pd;
        const dp = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]);
        const dn = Math.hypot(p1[0] - p22[0], p1[1] - p22[1]);
        cpoints[i2] = [
          p1[0] - nx * dp * tension,
          p1[1] - ny * dp * tension,
          p1[0] + nx * dn * tension,
          p1[1] + ny * dn * tension,
          nx,
          ny
        ];
      }
      const d0 = Math.hypot(points[0][0] + cpoints[1][0]);
      cpoints[0][2] = (points[0][0] + cpoints[1][0]) / 2;
      cpoints[0][3] = (points[0][1] + cpoints[1][1]) / 2;
      cpoints[0][4] = (cpoints[1][0] - points[0][0]) / d0;
      cpoints[0][5] = (cpoints[1][1] - points[0][1]) / d0;
      const d1 = Math.hypot(points[len - 1][1] + cpoints[len - 1][1]);
      cpoints[len - 1][0] = (points[len - 1][0] + cpoints[len - 2][2]) / 2;
      cpoints[len - 1][1] = (points[len - 1][1] + cpoints[len - 2][3]) / 2;
      cpoints[len - 1][4] = (cpoints[len - 2][2] - points[len - 1][0]) / -d1;
      cpoints[len - 1][5] = (cpoints[len - 2][3] - points[len - 1][1]) / -d1;
      const results = [];
      for (let i2 = 1; i2 < cpoints.length; i2++) {
        results.push({
          start: points[i2 - 1].slice(0, 2),
          tangentStart: cpoints[i2 - 1].slice(2, 4),
          normalStart: cpoints[i2 - 1].slice(4, 6),
          pressureStart: 2 + ((i2 - 1) % 2 === 0 ? 1.5 : 0),
          end: points[i2].slice(0, 2),
          tangentEnd: cpoints[i2].slice(0, 2),
          normalEnd: cpoints[i2].slice(4, 6),
          pressureEnd: 2 + (i2 % 2 === 0 ? 1.5 : 0)
        });
      }
      return results;
    }
    static computePointOnCurve(t6, points) {
      if (t6 === 0) {
        return points[0];
      }
      const order = points.length - 1;
      if (t6 === 1) {
        return points[order];
      }
      const mt = 1 - t6;
      let p3 = points;
      if (order === 0) {
        return points[0];
      }
      if (order === 1) {
        return [mt * p3[0][0] + t6 * p3[1][0], mt * p3[0][1] + t6 * p3[1][1]];
      }
      const mt2 = mt * mt;
      const t22 = t6 * t6;
      let a3;
      let b4;
      let c;
      let d3 = 0;
      if (order === 2) {
        p3 = [p3[0], p3[1], p3[2], [0, 0]];
        a3 = mt2;
        b4 = mt * t6 * 2;
        c = t22;
      } else {
        a3 = mt2 * mt;
        b4 = mt2 * t6 * 3;
        c = mt * t22 * 3;
        d3 = t6 * t22;
      }
      return [
        a3 * p3[0][0] + b4 * p3[1][0] + c * p3[2][0] + d3 * p3[3][0],
        a3 * p3[0][1] + b4 * p3[1][1] + c * p3[2][1] + d3 * p3[3][1]
      ];
    }
    static cubicBezier(tx, x1, y1, x22, y2) {
      const x0 = 0;
      const y0 = 0;
      const x3 = 1;
      const y3 = 1;
      const A2 = x3 - 3 * x22 + 3 * x1 - x0;
      const B3 = 3 * x22 - 6 * x1 + 3 * x0;
      const C2 = 3 * x1 - 3 * x0;
      const D2 = x0;
      const E2 = y3 - 3 * y2 + 3 * y1 - y0;
      const F = 3 * y2 - 6 * y1 + 3 * y0;
      const G2 = 3 * y1 - 3 * y0;
      const H = y0;
      const iterations = 5;
      let i2;
      let slope;
      let x4;
      let t6 = tx;
      for (i2 = 0; i2 < iterations; i2++) {
        x4 = A2 * t6 * t6 * t6 + B3 * t6 * t6 + C2 * t6 + D2;
        slope = 1 / (3 * A2 * t6 * t6 + 2 * B3 * t6 + C2);
        t6 -= (x4 - tx) * slope;
        t6 = t6 > 1 ? 1 : t6 < 0 ? 0 : t6;
      }
      return Math.abs(E2 * t6 * t6 * t6 + F * t6 * t6 + G2 * t6 * H);
    }
    static getSpline(pts, k = 0.5) {
      let p0;
      let [p1, p22, p3] = pts;
      const results = [];
      for (let i2 = 1, len = pts.length; i2 < len; i2++) {
        p0 = p1;
        p1 = p22;
        p22 = p3;
        p3 = pts[i2 + 2] ? pts[i2 + 2] : p22;
        results.push({
          cp1x: p1[0] + (p22[0] - p0[0]) / 6 * k,
          cp1y: p1[1] + (p22[1] - p0[1]) / 6 * k,
          cp2x: p22[0] - (p3[0] - p1[0]) / 6 * k,
          cp2y: p22[1] - (p3[1] - p1[1]) / 6 * k,
          px: pts[i2][0],
          py: pts[i2][1]
        });
      }
      return results;
    }
    static getCurvePoints(pts, tension = 0.5, isClosed = false, numOfSegments = 3) {
      const _pts = [...pts];
      const len = pts.length;
      const res = [];
      let t1x, t2x, t1y, t2y, c1, c2, c3, c4, st, st2, st3;
      if (isClosed) {
        _pts.unshift(_pts[len - 1]);
        _pts.push(_pts[0]);
      } else {
        _pts.unshift(_pts[0]);
        _pts.push(_pts[len - 1]);
      }
      for (let i2 = 1; i2 < _pts.length - 2; i2++) {
        for (let t6 = 0; t6 <= numOfSegments; t6++) {
          st = t6 / numOfSegments;
          st2 = Math.pow(st, 2);
          st3 = Math.pow(st, 3);
          c1 = 2 * st3 - 3 * st2 + 1;
          c2 = -(2 * st3) + 3 * st2;
          c3 = st3 - 2 * st2 + st;
          c4 = st3 - st2;
          t1x = (_pts[i2 + 1][0] - _pts[i2 - 1][0]) * tension;
          t2x = (_pts[i2 + 2][0] - _pts[i2][0]) * tension;
          t1y = (_pts[i2 + 1][1] - _pts[i2 - 1][1]) * tension;
          t2y = (_pts[i2 + 2][1] - _pts[i2][1]) * tension;
          res.push([
            c1 * _pts[i2][0] + c2 * _pts[i2 + 1][0] + c3 * t1x + c4 * t2x,
            c1 * _pts[i2][1] + c2 * _pts[i2 + 1][1] + c3 * t1y + c4 * t2y
          ]);
        }
      }
      res.push(pts[pts.length - 1]);
      return res;
    }
    static simplify(points, tolerance = 1) {
      const len = points.length;
      const a3 = points[0];
      const b4 = points[len - 1];
      const [x1, y1] = a3;
      const [x22, y2] = b4;
      if (len > 2) {
        let distance = 0;
        let index = 0;
        const max = Math.hypot(y2 - y1, x22 - x1);
        for (let i2 = 1; i2 < len - 1; i2++) {
          const [x0, y0] = points[i2];
          const d3 = Math.abs((y2 - y1) * x0 - (x22 - x1) * y0 + x22 * y1 - y2 * x1) / max;
          if (distance > d3)
            continue;
          distance = d3;
          index = i2;
        }
        if (distance > tolerance) {
          const l0 = _Utils.simplify(points.slice(0, index + 1), tolerance);
          const l1 = _Utils.simplify(points.slice(index + 1), tolerance);
          return l0.concat(l1.slice(1));
        }
      }
      return [a3, b4];
    }
    static pointInCircle(A2, C2, r4) {
      return e.dist(A2, C2) <= r4;
    }
    static pointInEllipse(A2, C2, rx, ry, rotation = 0) {
      rotation = rotation || 0;
      const cos = Math.cos(rotation);
      const sin = Math.sin(rotation);
      const delta = e.sub(A2, C2);
      const tdx = cos * delta[0] + sin * delta[1];
      const tdy = sin * delta[0] - cos * delta[1];
      return tdx * tdx / (rx * rx) + tdy * tdy / (ry * ry) <= 1;
    }
    static pointInRect(point, size) {
      return !(point[0] < size[0] || point[0] > point[0] + size[0] || point[1] < size[1] || point[1] > point[1] + size[1]);
    }
    static pointInPolygon(p3, points) {
      let wn = 0;
      points.forEach((a3, i2) => {
        const b4 = points[(i2 + 1) % points.length];
        if (a3[1] <= p3[1]) {
          if (b4[1] > p3[1] && e.cross(a3, b4, p3) > 0) {
            wn += 1;
          }
        } else if (b4[1] <= p3[1] && e.cross(a3, b4, p3) < 0) {
          wn -= 1;
        }
      });
      return wn !== 0;
    }
    static expandBounds(bounds, delta) {
      return {
        minX: bounds.minX - delta,
        minY: bounds.minY - delta,
        maxX: bounds.maxX + delta,
        maxY: bounds.maxY + delta,
        width: bounds.width + delta * 2,
        height: bounds.height + delta * 2
      };
    }
    static pointInBounds(A2, b4) {
      return !(A2[0] < b4.minX || A2[0] > b4.maxX || A2[1] < b4.minY || A2[1] > b4.maxY);
    }
    static pointInPolyline(A2, points, distance = 3) {
      for (let i2 = 1; i2 < points.length; i2++) {
        if (e.distanceToLineSegment(points[i2 - 1], points[i2], A2) < distance) {
          return true;
        }
      }
      return false;
    }
    static boundsCollide(a3, b4) {
      return !(a3.maxX < b4.minX || a3.minX > b4.maxX || a3.maxY < b4.minY || a3.minY > b4.maxY);
    }
    static boundsContain(a3, b4) {
      return a3.minX < b4.minX && a3.minY < b4.minY && a3.maxY > b4.maxY && a3.maxX > b4.maxX;
    }
    static boundsContained(a3, b4) {
      return _Utils.boundsContain(b4, a3);
    }
    static boundsAreEqual(a3, b4) {
      return !(b4.maxX !== a3.maxX || b4.minX !== a3.minX || b4.maxY !== a3.maxY || b4.minY !== a3.minY);
    }
    static getBoundsFromPoints(points, rotation = 0) {
      let minX = Infinity;
      let minY = Infinity;
      let maxX = -Infinity;
      let maxY = -Infinity;
      if (points.length < 2) {
        minX = 0;
        minY = 0;
        maxX = 1;
        maxY = 1;
      } else {
        for (const [x3, y2] of points) {
          minX = Math.min(x3, minX);
          minY = Math.min(y2, minY);
          maxX = Math.max(x3, maxX);
          maxY = Math.max(y2, maxY);
        }
      }
      if (rotation !== 0) {
        return _Utils.getBoundsFromPoints(points.map((pt) => e.rotWith(pt, [(minX + maxX) / 2, (minY + maxY) / 2], rotation)));
      }
      return {
        minX,
        minY,
        maxX,
        maxY,
        width: Math.max(1, maxX - minX),
        height: Math.max(1, maxY - minY)
      };
    }
    static centerBounds(bounds, point) {
      const boundsCenter = this.getBoundsCenter(bounds);
      const dx = point[0] - boundsCenter[0];
      const dy = point[1] - boundsCenter[1];
      return this.translateBounds(bounds, [dx, dy]);
    }
    static translateBounds(bounds, delta) {
      return {
        minX: bounds.minX + delta[0],
        minY: bounds.minY + delta[1],
        maxX: bounds.maxX + delta[0],
        maxY: bounds.maxY + delta[1],
        width: bounds.width,
        height: bounds.height
      };
    }
    static rotateBounds(bounds, center, rotation) {
      const [minX, minY] = e.rotWith([bounds.minX, bounds.minY], center, rotation);
      const [maxX, maxY] = e.rotWith([bounds.maxX, bounds.maxY], center, rotation);
      return {
        minX,
        minY,
        maxX,
        maxY,
        width: bounds.width,
        height: bounds.height
      };
    }
    static getRotatedEllipseBounds(x3, y2, rx, ry, rotation = 0) {
      const c = Math.cos(rotation);
      const s = Math.sin(rotation);
      const w3 = Math.hypot(rx * c, ry * s);
      const h4 = Math.hypot(rx * s, ry * c);
      return {
        minX: x3 + rx - w3,
        minY: y2 + ry - h4,
        maxX: x3 + rx + w3,
        maxY: y2 + ry + h4,
        width: w3 * 2,
        height: h4 * 2
      };
    }
    static getExpandedBounds(a3, b4) {
      const minX = Math.min(a3.minX, b4.minX);
      const minY = Math.min(a3.minY, b4.minY);
      const maxX = Math.max(a3.maxX, b4.maxX);
      const maxY = Math.max(a3.maxY, b4.maxY);
      const width = Math.abs(maxX - minX);
      const height = Math.abs(maxY - minY);
      return { minX, minY, maxX, maxY, width, height };
    }
    static getCommonBounds(bounds) {
      if (bounds.length < 2)
        return bounds[0];
      let result = bounds[0];
      for (let i2 = 1; i2 < bounds.length; i2++) {
        result = _Utils.getExpandedBounds(result, bounds[i2]);
      }
      return result;
    }
    static getRotatedCorners(b4, rotation = 0) {
      const center = [b4.minX + b4.width / 2, b4.minY + b4.height / 2];
      return [
        [b4.minX, b4.minY],
        [b4.maxX, b4.minY],
        [b4.maxX, b4.maxY],
        [b4.minX, b4.maxY]
      ].map((point) => e.rotWith(point, center, rotation));
    }
    static getTransformedBoundingBox(bounds, handle, delta, rotation = 0, isAspectRatioLocked = false) {
      const [ax0, ay0] = [bounds.minX, bounds.minY];
      const [ax1, ay1] = [bounds.maxX, bounds.maxY];
      let [bx0, by0] = [bounds.minX, bounds.minY];
      let [bx1, by1] = [bounds.maxX, bounds.maxY];
      if (handle === "center") {
        return {
          minX: bx0 + delta[0],
          minY: by0 + delta[1],
          maxX: bx1 + delta[0],
          maxY: by1 + delta[1],
          width: bx1 - bx0,
          height: by1 - by0,
          scaleX: 1,
          scaleY: 1
        };
      }
      const [dx, dy] = e.rot(delta, -rotation);
      switch (handle) {
        case TLBoundsEdge.Top:
        case TLBoundsCorner.TopLeft:
        case TLBoundsCorner.TopRight: {
          by0 += dy;
          break;
        }
        case TLBoundsEdge.Bottom:
        case TLBoundsCorner.BottomLeft:
        case TLBoundsCorner.BottomRight: {
          by1 += dy;
          break;
        }
      }
      switch (handle) {
        case TLBoundsEdge.Left:
        case TLBoundsCorner.TopLeft:
        case TLBoundsCorner.BottomLeft: {
          bx0 += dx;
          break;
        }
        case TLBoundsEdge.Right:
        case TLBoundsCorner.TopRight:
        case TLBoundsCorner.BottomRight: {
          bx1 += dx;
          break;
        }
      }
      const aw = ax1 - ax0;
      const ah = ay1 - ay0;
      const scaleX = (bx1 - bx0) / aw;
      const scaleY = (by1 - by0) / ah;
      const flipX = scaleX < 0;
      const flipY = scaleY < 0;
      const bw = Math.abs(bx1 - bx0);
      const bh = Math.abs(by1 - by0);
      if (isAspectRatioLocked) {
        const ar = aw / ah;
        const isTall = ar < bw / bh;
        const tw = bw * (scaleY < 0 ? 1 : -1) * (1 / ar);
        const th = bh * (scaleX < 0 ? 1 : -1) * ar;
        switch (handle) {
          case TLBoundsCorner.TopLeft: {
            if (isTall)
              by0 = by1 + tw;
            else
              bx0 = bx1 + th;
            break;
          }
          case TLBoundsCorner.TopRight: {
            if (isTall)
              by0 = by1 + tw;
            else
              bx1 = bx0 - th;
            break;
          }
          case TLBoundsCorner.BottomRight: {
            if (isTall)
              by1 = by0 - tw;
            else
              bx1 = bx0 - th;
            break;
          }
          case TLBoundsCorner.BottomLeft: {
            if (isTall)
              by1 = by0 - tw;
            else
              bx0 = bx1 + th;
            break;
          }
          case TLBoundsEdge.Bottom:
          case TLBoundsEdge.Top: {
            const m4 = (bx0 + bx1) / 2;
            const w3 = bh * ar;
            bx0 = m4 - w3 / 2;
            bx1 = m4 + w3 / 2;
            break;
          }
          case TLBoundsEdge.Left:
          case TLBoundsEdge.Right: {
            const m4 = (by0 + by1) / 2;
            const h4 = bw / ar;
            by0 = m4 - h4 / 2;
            by1 = m4 + h4 / 2;
            break;
          }
        }
      }
      if (rotation % (Math.PI * 2) !== 0) {
        let cv = [0, 0];
        const c0 = e.med([ax0, ay0], [ax1, ay1]);
        const c1 = e.med([bx0, by0], [bx1, by1]);
        switch (handle) {
          case TLBoundsCorner.TopLeft: {
            cv = e.sub(e.rotWith([bx1, by1], c1, rotation), e.rotWith([ax1, ay1], c0, rotation));
            break;
          }
          case TLBoundsCorner.TopRight: {
            cv = e.sub(e.rotWith([bx0, by1], c1, rotation), e.rotWith([ax0, ay1], c0, rotation));
            break;
          }
          case TLBoundsCorner.BottomRight: {
            cv = e.sub(e.rotWith([bx0, by0], c1, rotation), e.rotWith([ax0, ay0], c0, rotation));
            break;
          }
          case TLBoundsCorner.BottomLeft: {
            cv = e.sub(e.rotWith([bx1, by0], c1, rotation), e.rotWith([ax1, ay0], c0, rotation));
            break;
          }
          case TLBoundsEdge.Top: {
            cv = e.sub(e.rotWith(e.med([bx0, by1], [bx1, by1]), c1, rotation), e.rotWith(e.med([ax0, ay1], [ax1, ay1]), c0, rotation));
            break;
          }
          case TLBoundsEdge.Left: {
            cv = e.sub(e.rotWith(e.med([bx1, by0], [bx1, by1]), c1, rotation), e.rotWith(e.med([ax1, ay0], [ax1, ay1]), c0, rotation));
            break;
          }
          case TLBoundsEdge.Bottom: {
            cv = e.sub(e.rotWith(e.med([bx0, by0], [bx1, by0]), c1, rotation), e.rotWith(e.med([ax0, ay0], [ax1, ay0]), c0, rotation));
            break;
          }
          case TLBoundsEdge.Right: {
            cv = e.sub(e.rotWith(e.med([bx0, by0], [bx0, by1]), c1, rotation), e.rotWith(e.med([ax0, ay0], [ax0, ay1]), c0, rotation));
            break;
          }
        }
        ;
        [bx0, by0] = e.sub([bx0, by0], cv);
        [bx1, by1] = e.sub([bx1, by1], cv);
      }
      if (bx1 < bx0) {
        ;
        [bx1, bx0] = [bx0, bx1];
      }
      if (by1 < by0) {
        ;
        [by1, by0] = [by0, by1];
      }
      return {
        minX: bx0,
        minY: by0,
        maxX: bx1,
        maxY: by1,
        width: bx1 - bx0,
        height: by1 - by0,
        scaleX: (bx1 - bx0) / (ax1 - ax0 || 1) * (flipX ? -1 : 1),
        scaleY: (by1 - by0) / (ay1 - ay0 || 1) * (flipY ? -1 : 1)
      };
    }
    static getTransformAnchor(type, isFlippedX, isFlippedY) {
      let anchor = type;
      switch (type) {
        case TLBoundsCorner.TopLeft: {
          if (isFlippedX && isFlippedY) {
            anchor = TLBoundsCorner.BottomRight;
          } else if (isFlippedX) {
            anchor = TLBoundsCorner.TopRight;
          } else if (isFlippedY) {
            anchor = TLBoundsCorner.BottomLeft;
          } else {
            anchor = TLBoundsCorner.BottomRight;
          }
          break;
        }
        case TLBoundsCorner.TopRight: {
          if (isFlippedX && isFlippedY) {
            anchor = TLBoundsCorner.BottomLeft;
          } else if (isFlippedX) {
            anchor = TLBoundsCorner.TopLeft;
          } else if (isFlippedY) {
            anchor = TLBoundsCorner.BottomRight;
          } else {
            anchor = TLBoundsCorner.BottomLeft;
          }
          break;
        }
        case TLBoundsCorner.BottomRight: {
          if (isFlippedX && isFlippedY) {
            anchor = TLBoundsCorner.TopLeft;
          } else if (isFlippedX) {
            anchor = TLBoundsCorner.BottomLeft;
          } else if (isFlippedY) {
            anchor = TLBoundsCorner.TopRight;
          } else {
            anchor = TLBoundsCorner.TopLeft;
          }
          break;
        }
        case TLBoundsCorner.BottomLeft: {
          if (isFlippedX && isFlippedY) {
            anchor = TLBoundsCorner.TopRight;
          } else if (isFlippedX) {
            anchor = TLBoundsCorner.BottomRight;
          } else if (isFlippedY) {
            anchor = TLBoundsCorner.TopLeft;
          } else {
            anchor = TLBoundsCorner.TopRight;
          }
          break;
        }
      }
      return anchor;
    }
    static getRelativeTransformedBoundingBox(bounds, initialBounds, initialShapeBounds, isFlippedX, isFlippedY) {
      const nx = (isFlippedX ? initialBounds.maxX - initialShapeBounds.maxX : initialShapeBounds.minX - initialBounds.minX) / initialBounds.width;
      const ny = (isFlippedY ? initialBounds.maxY - initialShapeBounds.maxY : initialShapeBounds.minY - initialBounds.minY) / initialBounds.height;
      const nw = initialShapeBounds.width / initialBounds.width;
      const nh = initialShapeBounds.height / initialBounds.height;
      const minX = bounds.minX + bounds.width * nx;
      const minY = bounds.minY + bounds.height * ny;
      const width = bounds.width * nw;
      const height = bounds.height * nh;
      return {
        minX,
        minY,
        maxX: minX + width,
        maxY: minY + height,
        width,
        height
      };
    }
    static getRotatedSize(size, rotation) {
      const center = e.div(size, 2);
      const points = [[0, 0], [size[0], 0], size, [0, size[1]]].map((point) => e.rotWith(point, center, rotation));
      const bounds = _Utils.getBoundsFromPoints(points);
      return [bounds.width, bounds.height];
    }
    static getBoundsCenter(bounds) {
      return [bounds.minX + bounds.width / 2, bounds.minY + bounds.height / 2];
    }
    static getBoundsWithCenter(bounds) {
      const center = _Utils.getBoundsCenter(bounds);
      return __spreadProps2(__spreadValues2({}, bounds), {
        midX: center[0],
        midY: center[1]
      });
    }
    static getCommonTopLeft(points) {
      const min = [Infinity, Infinity];
      points.forEach((point) => {
        min[0] = Math.min(min[0], point[0]);
        min[1] = Math.min(min[1], point[1]);
      });
      return min;
    }
    static removeDuplicatePoints(points) {
      return points.reduce((acc, pt, i2) => {
        if (i2 === 0 || !e.isEqual(pt, acc[i2 - 1])) {
          acc.push(pt);
        }
        return acc;
      }, []);
    }
    static getFromCache(cache, item, getNext) {
      let value = cache.get(item);
      if (value === void 0) {
        cache.set(item, getNext());
        value = cache.get(item);
        if (value === void 0) {
          throw Error("Cache did not include item!");
        }
      }
      return value;
    }
    static uniqueId(a3 = "") {
      return a3 ? ((Number(a3) ^ Math.random() * 16) >> Number(a3) / 4).toString(16) : `${1e7}-${1e3}-${4e3}-${8e3}-${1e11}`.replace(/[018]/g, _Utils.uniqueId);
    }
    static rotateArray(arr, offset) {
      return arr.map((_2, i2) => arr[(i2 + offset) % arr.length]);
    }
    static deepCompareArrays(a3, b4) {
      if ((a3 == null ? void 0 : a3.length) !== (b4 == null ? void 0 : b4.length))
        return false;
      return _Utils.deepCompare(a3, b4);
    }
    static deepCompare(a3, b4) {
      return a3 === b4 || JSON.stringify(a3) === JSON.stringify(b4);
    }
    static arrsIntersect(a3, b4, fn) {
      return a3.some((item) => b4.includes(fn ? fn(item) : item));
    }
    static uniqueArray(...items) {
      return Array.from(new Set(items).values());
    }
    static setToArray(set2) {
      return Array.from(set2.values());
    }
    static debounce(fn, ms = 0) {
      let timeoutId;
      return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => fn.apply(args), ms);
      };
    }
    static getSvgPathFromStroke(points, closed = true) {
      if (!points.length) {
        return "";
      }
      const max = points.length - 1;
      return points.reduce((acc, point, i2, arr) => {
        if (i2 === max) {
          if (closed) {
            acc.push("Z");
          }
        } else {
          acc.push(point, e.med(point, arr[i2 + 1]));
        }
        return acc;
      }, ["M", points[0], "Q"]).join(" ").replaceAll(this.TRIM_NUMBERS, "$1");
    }
    static getPerfectDashProps(length, strokeWidth, style, snap = 1, outset = true) {
      let dashLength;
      let strokeDashoffset;
      let ratio;
      if (style.toLowerCase() === "dashed") {
        dashLength = strokeWidth * 2;
        ratio = 1;
        strokeDashoffset = outset ? (dashLength / 2).toString() : "0";
      } else if (style.toLowerCase() === "dotted") {
        dashLength = strokeWidth / 100;
        ratio = 100;
        strokeDashoffset = "0";
      } else {
        return {
          strokeDasharray: "none",
          strokeDashoffset: "none"
        };
      }
      let dashes = Math.floor(length / dashLength / (2 * ratio));
      dashes -= dashes % snap;
      dashes = Math.max(dashes, 4);
      const gapLength = Math.max(dashLength, (length - dashes * dashLength) / (outset ? dashes : dashes - 1));
      return {
        strokeDasharray: [dashLength, gapLength].join(" "),
        strokeDashoffset
      };
    }
    static isMobileSize() {
      if (typeof window === "undefined")
        return false;
      return window.innerWidth < 768;
    }
    static isMobileSafari() {
      if (typeof window === "undefined")
        return false;
      const ua = window.navigator.userAgent;
      const iOS = !!ua.match(/iPad/i) || !!ua.match(/iPhone/i);
      const webkit = !!ua.match(/WebKit/i);
      return iOS && webkit && !ua.match(/CriOS/i);
    }
    static throttle(func, limit) {
      let inThrottle;
      let lastResult;
      return function(...args) {
        if (!inThrottle) {
          inThrottle = true;
          setTimeout(() => inThrottle = false, limit);
          lastResult = func(...args);
        }
        return lastResult;
      };
    }
    static isDarwin() {
      return /Mac|iPod|iPhone|iPad/.test(window.navigator.platform);
    }
    static metaKey(e8) {
      return _Utils.isDarwin() ? e8.metaKey : e8.ctrlKey;
    }
  };
  var Utils = _Utils;
  Utils.deepMerge = (target, patch) => {
    const result = __spreadValues2({}, target);
    const entries = Object.entries(patch);
    for (const [key, value] of entries)
      result[key] = value === Object(value) && !Array.isArray(value) ? _Utils.deepMerge(result[key], value) : value;
    return result;
  };
  Utils.getSnapPoints = (bounds, others, snapDistance) => {
    const A2 = __spreadValues2({}, bounds);
    const offset = [0, 0];
    const snapLines = [];
    const snaps = {
      [SnapPoints.minX]: { id: SnapPoints.minX, isSnapped: false },
      [SnapPoints.midX]: { id: SnapPoints.midX, isSnapped: false },
      [SnapPoints.maxX]: { id: SnapPoints.maxX, isSnapped: false },
      [SnapPoints.minY]: { id: SnapPoints.minY, isSnapped: false },
      [SnapPoints.midY]: { id: SnapPoints.midY, isSnapped: false },
      [SnapPoints.maxY]: { id: SnapPoints.maxY, isSnapped: false }
    };
    const xs = [SnapPoints.midX, SnapPoints.minX, SnapPoints.maxX];
    const ys = [SnapPoints.midY, SnapPoints.minY, SnapPoints.maxY];
    const snapResults = others.map((B3) => {
      const rx = xs.flatMap((f3, i2) => xs.map((t6, k) => {
        const gap = A2[f3] - B3[t6];
        const distance = Math.abs(gap);
        return {
          f: f3,
          t: t6,
          gap,
          distance,
          isCareful: i2 === 0 || i2 + k === 3
        };
      }));
      const ry = ys.flatMap((f3, i2) => ys.map((t6, k) => {
        const gap = A2[f3] - B3[t6];
        const distance = Math.abs(gap);
        return {
          f: f3,
          t: t6,
          gap,
          distance,
          isCareful: i2 === 0 || i2 + k === 3
        };
      }));
      return [B3, rx, ry];
    });
    let gapX = Infinity;
    let gapY = Infinity;
    let minX = Infinity;
    let minY = Infinity;
    snapResults.forEach(([_2, rx, ry]) => {
      rx.forEach((r4) => {
        if (r4.distance < snapDistance && r4.distance < minX) {
          minX = r4.distance;
          gapX = r4.gap;
        }
      });
      ry.forEach((r4) => {
        if (r4.distance < snapDistance && r4.distance < minY) {
          minY = r4.distance;
          gapY = r4.gap;
        }
      });
    });
    snapResults.forEach(([B3, rx, ry]) => {
      if (gapX !== Infinity) {
        rx.forEach((r4) => {
          if (Math.abs(r4.gap - gapX) < 2) {
            snaps[r4.f] = __spreadProps2(__spreadValues2({}, snaps[r4.f]), {
              isSnapped: true,
              to: B3[r4.t],
              B: B3,
              distance: r4.distance
            });
          }
        });
      }
      if (gapY !== Infinity) {
        ry.forEach((r4) => {
          if (Math.abs(r4.gap - gapY) < 2) {
            snaps[r4.f] = __spreadProps2(__spreadValues2({}, snaps[r4.f]), {
              isSnapped: true,
              to: B3[r4.t],
              B: B3,
              distance: r4.distance
            });
          }
        });
      }
    });
    offset[0] = gapX === Infinity ? 0 : gapX;
    offset[1] = gapY === Infinity ? 0 : gapY;
    A2.minX -= offset[0];
    A2.midX -= offset[0];
    A2.maxX -= offset[0];
    A2.minY -= offset[1];
    A2.midY -= offset[1];
    A2.maxY -= offset[1];
    xs.forEach((from) => {
      const snap = snaps[from];
      if (!snap.isSnapped)
        return;
      const { id, B: B3 } = snap;
      const x3 = A2[id];
      snapLines.push(id === SnapPoints.minX ? [
        [x3, A2.midY],
        [x3, B3.minY],
        [x3, B3.maxY]
      ] : [
        [x3, A2.minY],
        [x3, A2.maxY],
        [x3, B3.minY],
        [x3, B3.maxY]
      ]);
    });
    ys.forEach((from) => {
      const snap = snaps[from];
      if (!snap.isSnapped)
        return;
      const { id, B: B3 } = snap;
      const y2 = A2[id];
      snapLines.push(id === SnapPoints.midY ? [
        [A2.midX, y2],
        [B3.minX, y2],
        [B3.maxX, y2]
      ] : [
        [A2.minX, y2],
        [A2.maxX, y2],
        [B3.minX, y2],
        [B3.maxX, y2]
      ]);
    });
    return { offset, snapLines };
  };
  Utils.TRIM_NUMBERS = /(\s?[A-Z]?,?-?[0-9]*\.[0-9]{0,2})(([0-9]|e|-)*)/g;
  var utils_default = Utils;
  function useSafariFocusOutFix() {
    const { callbacks } = useTLContext();
    (0, import_react7.useEffect)(() => {
      function handleFocusOut() {
        var _a;
        (_a = callbacks.onShapeBlur) == null ? void 0 : _a.call(callbacks);
      }
      if (utils_default.isMobileSafari()) {
        document.addEventListener("focusout", handleFocusOut);
        return () => document.removeEventListener("focusout", handleFocusOut);
      }
      return () => null;
    }, [callbacks]);
  }
  function useCanvasEvents() {
    const { callbacks, inputs: inputs2 } = useTLContext();
    const onPointerDown = (0, import_react8.useCallback)((e8) => {
      var _a, _b;
      if (e8.button !== 0)
        return;
      if (!inputs2.pointerIsValid(e8))
        return;
      e8.currentTarget.setPointerCapture(e8.pointerId);
      const info = inputs2.pointerDown(e8, "canvas");
      if (e8.button === 0) {
        (_a = callbacks.onPointCanvas) == null ? void 0 : _a.call(callbacks, info, e8);
        (_b = callbacks.onPointerDown) == null ? void 0 : _b.call(callbacks, info, e8);
      }
    }, [callbacks, inputs2]);
    const onPointerMove = (0, import_react8.useCallback)((e8) => {
      var _a, _b;
      if (!inputs2.pointerIsValid(e8))
        return;
      const info = inputs2.pointerMove(e8, "canvas");
      if (e8.currentTarget.hasPointerCapture(e8.pointerId)) {
        (_a = callbacks.onDragCanvas) == null ? void 0 : _a.call(callbacks, info, e8);
      }
      (_b = callbacks.onPointerMove) == null ? void 0 : _b.call(callbacks, info, e8);
    }, [callbacks, inputs2]);
    const onPointerUp = (0, import_react8.useCallback)((e8) => {
      var _a, _b, _c, _d;
      if (e8.button !== 0)
        return;
      if (!inputs2.pointerIsValid(e8))
        return;
      const isDoubleClick = inputs2.isDoubleClick();
      const info = inputs2.pointerUp(e8, "canvas");
      if (e8.currentTarget.hasPointerCapture(e8.pointerId)) {
        (_a = e8.currentTarget) == null ? void 0 : _a.releasePointerCapture(e8.pointerId);
      }
      if (isDoubleClick && !(info.altKey || info.metaKey)) {
        (_b = callbacks.onDoubleClickCanvas) == null ? void 0 : _b.call(callbacks, info, e8);
      }
      (_c = callbacks.onReleaseCanvas) == null ? void 0 : _c.call(callbacks, info, e8);
      (_d = callbacks.onPointerUp) == null ? void 0 : _d.call(callbacks, info, e8);
    }, [callbacks, inputs2]);
    return {
      onPointerDown,
      onPointerMove,
      onPointerUp
    };
  }
  function useShapeEvents(id) {
    const { rPageState, rSelectionBounds, callbacks, inputs: inputs2 } = (0, import_react9.useContext)(TLContext);
    const onPointerDown = (0, import_react9.useCallback)((e8) => {
      var _a, _b, _c, _d, _e, _f;
      if (!inputs2.pointerIsValid(e8))
        return;
      if (e8.button === 2) {
        (_a = callbacks.onRightPointShape) == null ? void 0 : _a.call(callbacks, inputs2.pointerDown(e8, id), e8);
        return;
      }
      if (e8.button !== 0)
        return;
      const info = inputs2.pointerDown(e8, id);
      e8.stopPropagation();
      (_b = e8.currentTarget) == null ? void 0 : _b.setPointerCapture(e8.pointerId);
      if (rSelectionBounds.current && Utils.pointInBounds(info.point, rSelectionBounds.current) && !rPageState.current.selectedIds.includes(id)) {
        (_c = callbacks.onPointBounds) == null ? void 0 : _c.call(callbacks, inputs2.pointerDown(e8, "bounds"), e8);
        (_d = callbacks.onPointShape) == null ? void 0 : _d.call(callbacks, info, e8);
        return;
      }
      (_e = callbacks.onPointShape) == null ? void 0 : _e.call(callbacks, info, e8);
      (_f = callbacks.onPointerDown) == null ? void 0 : _f.call(callbacks, info, e8);
    }, [inputs2, callbacks, id]);
    const onPointerUp = (0, import_react9.useCallback)((e8) => {
      var _a, _b, _c, _d;
      if (e8.button !== 0)
        return;
      if (!inputs2.pointerIsValid(e8))
        return;
      e8.stopPropagation();
      const isDoubleClick = inputs2.isDoubleClick();
      const info = inputs2.pointerUp(e8, id);
      if (e8.currentTarget.hasPointerCapture(e8.pointerId)) {
        (_a = e8.currentTarget) == null ? void 0 : _a.releasePointerCapture(e8.pointerId);
      }
      if (isDoubleClick && !(info.altKey || info.metaKey)) {
        (_b = callbacks.onDoubleClickShape) == null ? void 0 : _b.call(callbacks, info, e8);
      }
      (_c = callbacks.onReleaseShape) == null ? void 0 : _c.call(callbacks, info, e8);
      (_d = callbacks.onPointerUp) == null ? void 0 : _d.call(callbacks, info, e8);
    }, [inputs2, callbacks, id]);
    const onPointerMove = (0, import_react9.useCallback)((e8) => {
      var _a, _b;
      if (!inputs2.pointerIsValid(e8))
        return;
      e8.stopPropagation();
      if (inputs2.pointer && e8.pointerId !== inputs2.pointer.pointerId)
        return;
      const info = inputs2.pointerMove(e8, id);
      if (e8.currentTarget.hasPointerCapture(e8.pointerId)) {
        (_a = callbacks.onDragShape) == null ? void 0 : _a.call(callbacks, info, e8);
      }
      (_b = callbacks.onPointerMove) == null ? void 0 : _b.call(callbacks, info, e8);
    }, [inputs2, callbacks, id]);
    const onPointerEnter = (0, import_react9.useCallback)((e8) => {
      var _a;
      if (!inputs2.pointerIsValid(e8))
        return;
      const info = inputs2.pointerEnter(e8, id);
      (_a = callbacks.onHoverShape) == null ? void 0 : _a.call(callbacks, info, e8);
    }, [inputs2, callbacks, id]);
    const onPointerLeave = (0, import_react9.useCallback)((e8) => {
      var _a;
      if (!inputs2.pointerIsValid(e8))
        return;
      const info = inputs2.pointerEnter(e8, id);
      (_a = callbacks.onUnhoverShape) == null ? void 0 : _a.call(callbacks, info, e8);
    }, [inputs2, callbacks, id]);
    return {
      onPointerDown,
      onPointerUp,
      onPointerEnter,
      onPointerMove,
      onPointerLeave
    };
  }
  function addToShapeTree(shape, branch, shapes, pageState, isChildOfGhost = false, isChildOfSelected = false, meta) {
    const node = {
      shape,
      meta,
      isChildOfSelected,
      isGhost: shape.isGhost || isChildOfGhost,
      isEditing: pageState.editingId === shape.id,
      isBinding: pageState.bindingTargetId === shape.id,
      isSelected: pageState.selectedIds.includes(shape.id),
      isHovered: pageState.hoveredId === shape.id || shape.children !== void 0 && (pageState.hoveredId && shape.children.includes(pageState.hoveredId) || shape.children.some((childId) => pageState.selectedIds.includes(childId)))
    };
    branch.push(node);
    if (shape.children) {
      node.children = [];
      shape.children.map((id) => shapes[id]).sort((a3, b4) => a3.childIndex - b4.childIndex).forEach((childShape) => addToShapeTree(childShape, node.children, shapes, pageState, node.isGhost, node.isSelected || node.isChildOfSelected, meta));
    }
  }
  function shapeIsInViewport(bounds, viewport) {
    return Utils.boundsContain(viewport, bounds) || Utils.boundsCollide(viewport, bounds);
  }
  function useShapeTree(page, pageState, meta) {
    const { callbacks, shapeUtils: shapeUtils2, bounds } = useTLContext();
    const rTimeout = (0, import_react10.useRef)();
    const rPreviousCount = (0, import_react10.useRef)(0);
    const rShapesIdsToRender = (0, import_react10.useRef)(new Set());
    const rShapesToRender = (0, import_react10.useRef)(new Set());
    const { selectedIds, camera } = pageState;
    const [minX, minY] = e.sub(e.div([0, 0], camera.zoom), camera.point);
    const [maxX, maxY] = e.sub(e.div([bounds.width, bounds.height], camera.zoom), camera.point);
    const viewport = {
      minX,
      minY,
      maxX,
      maxY,
      height: maxX - minX,
      width: maxY - minY
    };
    const shapesToRender = rShapesToRender.current;
    const shapesIdsToRender = rShapesIdsToRender.current;
    shapesToRender.clear();
    shapesIdsToRender.clear();
    Object.values(page.shapes).filter((shape) => shapeUtils2[shape.type].isStateful || selectedIds.includes(shape.id) || shapeIsInViewport(shapeUtils2[shape.type].getBounds(shape), viewport)).forEach((shape) => {
      if (shape.parentId === page.id) {
        shapesIdsToRender.add(shape.id);
        shapesToRender.add(shape);
        return;
      }
      shapesIdsToRender.add(shape.parentId);
      shapesToRender.add(page.shapes[shape.parentId]);
    });
    if (shapesToRender.size !== rPreviousCount.current) {
      if (rTimeout.current) {
        clearTimeout(rTimeout.current);
      }
      rTimeout.current = requestAnimationFrame(() => {
        var _a;
        (_a = callbacks.onRenderCountChange) == null ? void 0 : _a.call(callbacks, Array.from(shapesIdsToRender.values()));
      });
      rPreviousCount.current = shapesToRender.size;
    }
    const bindingTargetId = pageState.bindingId ? page.bindings[pageState.bindingId].toId : void 0;
    const tree = [];
    shapesToRender.forEach((shape) => addToShapeTree(shape, tree, page.shapes, __spreadProps2(__spreadValues2({}, pageState), { bindingTargetId }), shape.isGhost, false, meta));
    tree.sort((a3, b4) => a3.shape.childIndex - b4.shape.childIndex);
    return tree;
  }
  var styles = new Map();
  function makeCssTheme(prefix, theme) {
    return Object.keys(theme).reduce((acc, key) => {
      const value = theme[key];
      if (value) {
        return acc + `${`--${prefix}-${key}`}: ${value};
`;
      }
      return acc;
    }, "");
  }
  function useTheme(prefix, theme, selector = ":root") {
    (0, import_react11.useLayoutEffect)(() => {
      const style = document.createElement("style");
      const cssTheme = makeCssTheme(prefix, theme);
      style.setAttribute("id", `${prefix}-theme`);
      style.setAttribute("data-selector", selector);
      style.innerHTML = `
        ${selector} {
          ${cssTheme}
        }
      `;
      document.head.appendChild(style);
      return () => {
        if (style && document.head.contains(style)) {
          document.head.removeChild(style);
        }
      };
    }, [prefix, theme, selector]);
  }
  function useStyle(uid, rules) {
    (0, import_react11.useLayoutEffect)(() => {
      if (styles.get(uid)) {
        return () => void 0;
      }
      const style = document.createElement("style");
      style.innerHTML = rules;
      style.setAttribute("id", uid);
      document.head.appendChild(style);
      styles.set(uid, style);
      return () => {
        if (style && document.head.contains(style)) {
          document.head.removeChild(style);
          styles.delete(uid);
        }
      };
    }, [uid, rules]);
  }
  var css = (strings, ...args) => strings.reduce((acc, string, index) => acc + string + (index < args.length ? args[index] : ""), "");
  var defaultTheme = {
    accent: "rgb(255, 0, 0)",
    brushFill: "rgba(0,0,0,.05)",
    brushStroke: "rgba(0,0,0,.25)",
    selectStroke: "rgb(66, 133, 244)",
    selectFill: "rgba(65, 132, 244, 0.05)",
    background: "rgb(248, 249, 250)",
    foreground: "rgb(51, 51, 51)"
  };
  var tlcss = css`
  @font-face {
    font-family: 'Recursive';
    font-style: normal;
    font-weight: 500;
    font-display: swap;
    src: url(https://fonts.gstatic.com/s/recursive/v23/8vI-7wMr0mhh-RQChyHEH06TlXhq_gukbYrFMk1QuAIcyEwG_X-dpEfaE5YaERmK-CImKsvxvU-MXGX2fSqasNfUlTGZnI14ZeY.woff2)
      format('woff2');
    unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC,
      U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
  }

  @font-face {
    font-family: 'Recursive';
    font-style: normal;
    font-weight: 700;
    font-display: swap;
    src: url(https://fonts.gstatic.com/s/recursive/v23/8vI-7wMr0mhh-RQChyHEH06TlXhq_gukbYrFMk1QuAIcyEwG_X-dpEfaE5YaERmK-CImKsvxvU-MXGX2fSqasNfUlTGZnI14ZeY.woff2)
      format('woff2');
    unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC,
      U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
  }

  @font-face {
    font-family: 'Recursive Mono';
    font-style: normal;
    font-weight: 420;
    font-display: swap;
    src: url(https://fonts.gstatic.com/s/recursive/v23/8vI-7wMr0mhh-RQChyHEH06TlXhq_gukbYrFMk1QuAIcyEwG_X-dpEfaE5YaERmK-CImqvTxvU-MXGX2fSqasNfUlTGZnI14ZeY.woff2)
      format('woff2');
    unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC,
      U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
  }

  .tl-container {
    --tl-zoom: 1;
    --tl-scale: calc(1 / var(--tl-zoom));
    --tl-padding: calc(64px * max(1, var(--tl-scale)));
    position: relative;
    top: 0px;
    left: 0px;
    width: 100%;
    height: 100%;
    max-width: 100%;
    max-height: 100%;
    box-sizing: border-box;
    padding: 0px;
    margin: 0px;
    z-index: 100;
    overflow: hidden;
    touch-action: none;
    overscroll-behavior: none;
    background-color: var(--tl-background);
  }

  .tl-container * {
    box-sizing: border-box;
  }

  .tl-overlay {
    position: absolute;
    width: 100%;
    height: 100%;
    touch-action: none;
    pointer-events: none;
  }

  .tl-snap-line {
    stroke: var(--tl-accent);
    stroke-width: calc(1px * var(--tl-scale));
  }

  .tl-snap-point {
    stroke: var(--tl-accent);
    stroke-width: calc(1px * var(--tl-scale));
  }

  .tl-canvas {
    position: absolute;
    width: 100%;
    height: 100%;
    touch-action: none;
    pointer-events: all;
    overflow: clip;
  }

  .tl-layer {
    position: absolute;
    top: 0px;
    left: 0px;
    height: 0px;
    width: 0px;
    contain: layout style size;
  }

  .tl-absolute {
    position: absolute;
    top: 0px;
    left: 0px;
    transform-origin: center center;
    contain: layout style size;
  }

  .tl-positioned {
    position: absolute;
    top: 0px;
    left: 0px;
    transform-origin: center center;
    pointer-events: none;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    contain: layout style size;
  }

  .tl-positioned-svg {
    width: 100%;
    height: 100%;
    overflow: hidden;
    contain: layout style size;
  }

  .tl-positioned-div {
    position: relative;
    width: 100%;
    height: 100%;
    overflow: hidden;
    padding: var(--tl-padding);
    overflow: hidden;
    contain: layout style size;
  }

  .tl-counter-scaled {
    transform: scale(var(--tl-scale));
  }

  .tl-dashed {
    stroke-dasharray: calc(2px * var(--tl-scale)), calc(2px * var(--tl-scale));
  }

  .tl-transparent {
    fill: transparent;
    stroke: transparent;
  }

  .tl-cursor-ns {
    cursor: ns-resize;
  }

  .tl-cursor-ew {
    cursor: ew-resize;
  }

  .tl-cursor-nesw {
    cursor: nesw-resize;
  }

  .tl-cursor-nwse {
    cursor: nwse-resize;
  }

  .tl-corner-handle {
    stroke: var(--tl-selectStroke);
    fill: var(--tl-background);
    stroke-width: calc(1.5px * var(--tl-scale));
  }

  .tl-rotate-handle {
    stroke: var(--tl-selectStroke);
    fill: var(--tl-background);
    stroke-width: calc(1.5px * var(--tl-scale));
    cursor: grab;
  }

  .tl-binding {
    fill: var(--tl-selectFill);
    stroke: var(--tl-selectStroke);
    stroke-width: calc(1px * var(--tl-scale));
    pointer-events: none;
  }

  .tl-user {
    left: -4px;
    top: -4px;
    height: 8px;
    width: 8px;
    border-radius: 100%;
    pointer-events: none;
  }

  .tl-indicator {
    fill: transparent;
    stroke-width: calc(1.5px * var(--tl-scale));
    pointer-events: none;
  }

  .tl-user-indicator-bounds {
    border-style: solid;
    border-width: calc(1px * var(--tl-scale));
  }

  .tl-selected {
    stroke: var(--tl-selectStroke);
  }

  .tl-hovered {
    stroke: var(--tl-selectStroke);
  }

  .tl-clone-target {
    pointer-events: all;
  }

  .tl-clone-target:hover .tl-clone-button {
    opacity: 1;
  }

  .tl-clone-button-target {
    cursor: pointer;
    pointer-events: all;
  }

  .tl-clone-button-target:hover .tl-clone-button {
    fill: var(--tl-selectStroke);
  }

  .tl-clone-button {
    opacity: 0;
    r: calc(8px * var(--tl-scale));
    stroke-width: calc(1.5px * var(--tl-scale));
    stroke: var(--tl-selectStroke);
    fill: var(--tl-background);
  }

  .tl-bounds {
    pointer-events: none;
    contain: layout style size;
  }

  .tl-bounds-bg {
    stroke: none;
    fill: var(--tl-selectFill);
    pointer-events: all;
    contain: layout style size;
  }

  .tl-bounds-center {
    fill: transparent;
    stroke: var(--tl-selectStroke);
    stroke-width: calc(1.5px * var(--tl-scale));
  }

  .tl-brush {
    fill: var(--tl-brushFill);
    stroke: var(--tl-brushStroke);
    stroke-width: calc(1px * var(--tl-scale));
    pointer-events: none;
    contain: layout style size;
  }

  .tl-dot {
    fill: var(--tl-background);
    stroke: var(--tl-foreground);
    stroke-width: 2px;
  }

  .tl-handle {
    pointer-events: all;
  }

  .tl-handle:hover .tl-handle-bg {
    fill: var(--tl-selectFill);
  }

  .tl-handle:hover .tl-handle-bg > * {
    stroke: var(--tl-selectFill);
  }

  .tl-handle:active .tl-handle-bg {
    fill: var(--tl-selectFill);
  }

  .tl-handle:active .tl-handle-bg > * {
    stroke: var(--tl-selectFill);
  }

  .tl-handle {
    fill: var(--tl-background);
    stroke: var(--tl-selectStroke);
    stroke-width: 1.5px;
  }

  .tl-handle-bg {
    fill: transparent;
    stroke: none;
    pointer-events: all;
    r: calc(16px / max(1, var(--tl-zoom)));
  }

  .tl-binding-indicator {
    stroke-width: calc(3px * var(--tl-scale));
    fill: var(--tl-selectFill);
    stroke: var(--tl-selected);
  }

  .tl-centered-g {
    transform: translate(var(--tl-padding), var(--tl-padding));
  }

  .tl-current-parent > *[data-shy='true'] {
    opacity: 1;
  }

  .tl-binding {
    fill: none;
    stroke: var(--tl-selectStroke);
    stroke-width: calc(2px * var(--tl-scale));
  }
`;
  function useTLTheme(theme, selector) {
    const tltheme = (0, import_react11.useMemo)(() => __spreadValues2(__spreadValues2({}, defaultTheme), theme), [theme]);
    useTheme("tl", tltheme, selector);
    useStyle("tl-canvas", tlcss);
  }
  function useBoundsHandleEvents(id) {
    const { callbacks, inputs: inputs2 } = useTLContext();
    const onPointerDown = (0, import_react12.useCallback)((e8) => {
      var _a, _b, _c;
      if (e8.button !== 0)
        return;
      if (!inputs2.pointerIsValid(e8))
        return;
      e8.stopPropagation();
      (_a = e8.currentTarget) == null ? void 0 : _a.setPointerCapture(e8.pointerId);
      const info = inputs2.pointerDown(e8, id);
      (_b = callbacks.onPointBoundsHandle) == null ? void 0 : _b.call(callbacks, info, e8);
      (_c = callbacks.onPointerDown) == null ? void 0 : _c.call(callbacks, info, e8);
    }, [inputs2, callbacks, id]);
    const onPointerUp = (0, import_react12.useCallback)((e8) => {
      var _a, _b, _c, _d;
      if (e8.button !== 0)
        return;
      if (!inputs2.pointerIsValid(e8))
        return;
      e8.stopPropagation();
      const isDoubleClick = inputs2.isDoubleClick();
      const info = inputs2.pointerUp(e8, id);
      if (e8.currentTarget.hasPointerCapture(e8.pointerId)) {
        (_a = e8.currentTarget) == null ? void 0 : _a.releasePointerCapture(e8.pointerId);
      }
      if (isDoubleClick && !(info.altKey || info.metaKey)) {
        (_b = callbacks.onDoubleClickBoundsHandle) == null ? void 0 : _b.call(callbacks, info, e8);
      }
      (_c = callbacks.onReleaseBoundsHandle) == null ? void 0 : _c.call(callbacks, info, e8);
      (_d = callbacks.onPointerUp) == null ? void 0 : _d.call(callbacks, info, e8);
    }, [inputs2, callbacks, id]);
    const onPointerMove = (0, import_react12.useCallback)((e8) => {
      var _a, _b;
      if (!inputs2.pointerIsValid(e8))
        return;
      e8.stopPropagation();
      if (e8.currentTarget.hasPointerCapture(e8.pointerId)) {
        (_a = callbacks.onDragBoundsHandle) == null ? void 0 : _a.call(callbacks, inputs2.pointerMove(e8, id), e8);
      }
      const info = inputs2.pointerMove(e8, id);
      (_b = callbacks.onPointerMove) == null ? void 0 : _b.call(callbacks, info, e8);
    }, [inputs2, callbacks, id]);
    const onPointerEnter = (0, import_react12.useCallback)((e8) => {
      var _a;
      if (!inputs2.pointerIsValid(e8))
        return;
      (_a = callbacks.onHoverBoundsHandle) == null ? void 0 : _a.call(callbacks, inputs2.pointerEnter(e8, id), e8);
    }, [inputs2, callbacks, id]);
    const onPointerLeave = (0, import_react12.useCallback)((e8) => {
      var _a;
      if (!inputs2.pointerIsValid(e8))
        return;
      (_a = callbacks.onUnhoverBoundsHandle) == null ? void 0 : _a.call(callbacks, inputs2.pointerEnter(e8, id), e8);
    }, [inputs2, callbacks, id]);
    return {
      onPointerDown,
      onPointerUp,
      onPointerEnter,
      onPointerMove,
      onPointerLeave
    };
  }
  function useCameraCss(layerRef, containerRef, pageState) {
    const rZoom = (0, import_react13.useRef)();
    const rPoint = (0, import_react13.useRef)();
    (0, import_react13.useLayoutEffect)(() => {
      const { zoom, point } = pageState.camera;
      const didZoom = zoom !== rZoom.current;
      const didPan = point !== rPoint.current;
      rZoom.current = zoom;
      rPoint.current = point;
      if (didZoom || didPan) {
        const layer = layerRef.current;
        if (containerRef && "current" in containerRef) {
          const container = containerRef.current;
          if (didZoom) {
            if (container) {
              container.style.setProperty("--tl-zoom", zoom.toString());
            }
          }
          if (layer) {
            layer.style.setProperty("transform", `scale(${zoom}) translateX(${point[0]}px) translateY(${point[1]}px)`);
          }
        }
      }
    }, [pageState.camera]);
  }
  function canvasToScreen(point, camera) {
    return [(point[0] + camera.point[0]) * camera.zoom, (point[1] + camera.point[1]) * camera.zoom];
  }
  function getShapeUtils(shapeUtils2, shape) {
    return shapeUtils2[shape.type];
  }
  function useSelection(page, pageState, shapeUtils2) {
    const { rSelectionBounds } = useTLContext();
    const { selectedIds } = pageState;
    const rPrevBounds = (0, import_react14.useRef)();
    let bounds = void 0;
    let rotation = 0;
    let isLocked = false;
    let isLinked = false;
    if (selectedIds.length === 1) {
      const id = selectedIds[0];
      const shape = page.shapes[id];
      rotation = shape.rotation || 0;
      isLocked = shape.isLocked || false;
      const utils = getShapeUtils(shapeUtils2, shape);
      bounds = utils.hideBounds ? void 0 : utils.getBounds(shape);
    } else if (selectedIds.length > 1) {
      const selectedShapes = selectedIds.map((id) => page.shapes[id]);
      rotation = 0;
      isLocked = selectedShapes.every((shape) => shape.isLocked);
      bounds = selectedShapes.reduce((acc, shape, i2) => {
        if (i2 === 0) {
          return getShapeUtils(shapeUtils2, shape).getRotatedBounds(shape);
        }
        return utils_default.getExpandedBounds(acc, getShapeUtils(shapeUtils2, shape).getRotatedBounds(shape));
      }, {});
    }
    if (bounds) {
      const [minX, minY] = canvasToScreen([bounds.minX, bounds.minY], pageState.camera);
      const [maxX, maxY] = canvasToScreen([bounds.maxX, bounds.maxY], pageState.camera);
      isLinked = !!Object.values(page.bindings).find((binding) => selectedIds.includes(binding.toId) || selectedIds.includes(binding.fromId));
      rSelectionBounds.current = {
        minX,
        minY,
        maxX,
        maxY,
        width: maxX - minX,
        height: maxY - minY
      };
    } else {
      rSelectionBounds.current = null;
    }
    const prevBounds = rPrevBounds.current;
    if (!prevBounds || !bounds) {
      rPrevBounds.current = bounds;
    } else if (bounds) {
      if (prevBounds.minX === bounds.minX && prevBounds.minY === bounds.minY && prevBounds.maxX === bounds.maxX && prevBounds.maxY === bounds.maxY) {
        bounds = rPrevBounds.current;
      }
    }
    return { bounds, rotation, isLocked, isLinked };
  }
  function useHandleEvents(id) {
    const { inputs: inputs2, callbacks } = useTLContext();
    const onPointerDown = (0, import_react15.useCallback)((e8) => {
      var _a, _b, _c;
      if (e8.button !== 0)
        return;
      if (!inputs2.pointerIsValid(e8))
        return;
      e8.stopPropagation();
      (_a = e8.currentTarget) == null ? void 0 : _a.setPointerCapture(e8.pointerId);
      const info = inputs2.pointerDown(e8, id);
      (_b = callbacks.onPointHandle) == null ? void 0 : _b.call(callbacks, info, e8);
      (_c = callbacks.onPointerDown) == null ? void 0 : _c.call(callbacks, info, e8);
    }, [inputs2, callbacks, id]);
    const onPointerUp = (0, import_react15.useCallback)((e8) => {
      var _a, _b, _c, _d;
      if (e8.button !== 0)
        return;
      if (!inputs2.pointerIsValid(e8))
        return;
      e8.stopPropagation();
      const isDoubleClick = inputs2.isDoubleClick();
      const info = inputs2.pointerUp(e8, id);
      if (e8.currentTarget.hasPointerCapture(e8.pointerId)) {
        (_a = e8.currentTarget) == null ? void 0 : _a.releasePointerCapture(e8.pointerId);
        if (isDoubleClick && !(info.altKey || info.metaKey)) {
          (_b = callbacks.onDoubleClickHandle) == null ? void 0 : _b.call(callbacks, info, e8);
        }
        (_c = callbacks.onReleaseHandle) == null ? void 0 : _c.call(callbacks, info, e8);
      }
      (_d = callbacks.onPointerUp) == null ? void 0 : _d.call(callbacks, info, e8);
    }, [inputs2, callbacks]);
    const onPointerMove = (0, import_react15.useCallback)((e8) => {
      var _a, _b;
      if (!inputs2.pointerIsValid(e8))
        return;
      e8.stopPropagation();
      const info = inputs2.pointerMove(e8, id);
      if (e8.currentTarget.hasPointerCapture(e8.pointerId)) {
        (_a = callbacks.onDragHandle) == null ? void 0 : _a.call(callbacks, info, e8);
      }
      (_b = callbacks.onPointerMove) == null ? void 0 : _b.call(callbacks, info, e8);
    }, [inputs2, callbacks, id]);
    const onPointerEnter = (0, import_react15.useCallback)((e8) => {
      var _a;
      if (!inputs2.pointerIsValid(e8))
        return;
      const info = inputs2.pointerEnter(e8, id);
      (_a = callbacks.onHoverHandle) == null ? void 0 : _a.call(callbacks, info, e8);
    }, [inputs2, callbacks, id]);
    const onPointerLeave = (0, import_react15.useCallback)((e8) => {
      var _a;
      if (!inputs2.pointerIsValid(e8))
        return;
      const info = inputs2.pointerEnter(e8, id);
      (_a = callbacks.onUnhoverHandle) == null ? void 0 : _a.call(callbacks, info, e8);
    }, [inputs2, callbacks, id]);
    return {
      onPointerDown,
      onPointerUp,
      onPointerEnter,
      onPointerMove,
      onPointerLeave
    };
  }
  function usePreventNavigation(rCanvas) {
    const { bounds } = useTLContext();
    (0, import_react16.useEffect)(() => {
      const preventGestureNavigation = (event) => {
        event.preventDefault();
      };
      const preventNavigation = (event) => {
        const touchXPosition = event.touches[0].pageX;
        const touchXRadius = event.touches[0].radiusX || 0;
        if (touchXPosition - touchXRadius < 10 || touchXPosition + touchXRadius > bounds.width - 10) {
          event.preventDefault();
        }
      };
      const elm = rCanvas.current;
      if (!elm)
        return () => void 0;
      elm.addEventListener("touchstart", preventGestureNavigation);
      elm.addEventListener("gestureend", preventGestureNavigation);
      elm.addEventListener("gesturechange", preventGestureNavigation);
      elm.addEventListener("gesturestart", preventGestureNavigation);
      elm.addEventListener("touchstart", preventNavigation);
      return () => {
        if (elm) {
          elm.removeEventListener("touchstart", preventGestureNavigation);
          elm.removeEventListener("gestureend", preventGestureNavigation);
          elm.removeEventListener("gesturechange", preventGestureNavigation);
          elm.removeEventListener("gesturestart", preventGestureNavigation);
          elm.removeEventListener("touchstart", preventNavigation);
        }
      };
    }, [rCanvas, bounds.width]);
  }
  function useBoundsEvents() {
    const { callbacks, inputs: inputs2 } = useTLContext();
    const onPointerDown = (0, import_react17.useCallback)((e8) => {
      var _a, _b, _c;
      if (e8.button !== 0)
        return;
      if (!inputs2.pointerIsValid(e8))
        return;
      e8.stopPropagation();
      (_a = e8.currentTarget) == null ? void 0 : _a.setPointerCapture(e8.pointerId);
      const info = inputs2.pointerDown(e8, "bounds");
      (_b = callbacks.onPointBounds) == null ? void 0 : _b.call(callbacks, info, e8);
      (_c = callbacks.onPointerDown) == null ? void 0 : _c.call(callbacks, info, e8);
    }, [callbacks, inputs2]);
    const onPointerUp = (0, import_react17.useCallback)((e8) => {
      var _a, _b, _c, _d;
      if (e8.button !== 0)
        return;
      if (!inputs2.pointerIsValid(e8))
        return;
      e8.stopPropagation();
      const isDoubleClick = inputs2.isDoubleClick();
      const info = inputs2.pointerUp(e8, "bounds");
      if (e8.currentTarget.hasPointerCapture(e8.pointerId)) {
        (_a = e8.currentTarget) == null ? void 0 : _a.releasePointerCapture(e8.pointerId);
      }
      if (isDoubleClick && !(info.altKey || info.metaKey)) {
        (_b = callbacks.onDoubleClickBounds) == null ? void 0 : _b.call(callbacks, info, e8);
      }
      (_c = callbacks.onReleaseBounds) == null ? void 0 : _c.call(callbacks, info, e8);
      (_d = callbacks.onPointerUp) == null ? void 0 : _d.call(callbacks, info, e8);
    }, [callbacks, inputs2]);
    const onPointerMove = (0, import_react17.useCallback)((e8) => {
      var _a, _b;
      if (!inputs2.pointerIsValid(e8))
        return;
      if (e8.currentTarget.hasPointerCapture(e8.pointerId)) {
        (_a = callbacks.onDragBounds) == null ? void 0 : _a.call(callbacks, inputs2.pointerMove(e8, "bounds"), e8);
      }
      const info = inputs2.pointerMove(e8, "bounds");
      (_b = callbacks.onPointerMove) == null ? void 0 : _b.call(callbacks, info, e8);
    }, [callbacks, inputs2]);
    const onPointerEnter = (0, import_react17.useCallback)((e8) => {
      var _a;
      if (!inputs2.pointerIsValid(e8))
        return;
      (_a = callbacks.onHoverBounds) == null ? void 0 : _a.call(callbacks, inputs2.pointerEnter(e8, "bounds"), e8);
    }, [callbacks, inputs2]);
    const onPointerLeave = (0, import_react17.useCallback)((e8) => {
      var _a;
      if (!inputs2.pointerIsValid(e8))
        return;
      (_a = callbacks.onUnhoverBounds) == null ? void 0 : _a.call(callbacks, inputs2.pointerEnter(e8, "bounds"), e8);
    }, [callbacks, inputs2]);
    return {
      onPointerDown,
      onPointerUp,
      onPointerEnter,
      onPointerMove,
      onPointerLeave
    };
  }
  function usePosition(bounds, rotation = 0) {
    const rBounds = (0, import_react18.useRef)(null);
    (0, import_react18.useLayoutEffect)(() => {
      const elm = rBounds.current;
      const transform = `
    translate(
      calc(${bounds.minX}px - var(--tl-padding)),
      calc(${bounds.minY}px - var(--tl-padding))
    )
    rotate(${rotation + (bounds.rotation || 0)}rad)`;
      elm.style.setProperty("transform", transform);
      elm.style.setProperty("width", `calc(${Math.floor(bounds.width)}px + (var(--tl-padding) * 2))`);
      elm.style.setProperty("height", `calc(${Math.floor(bounds.height)}px + (var(--tl-padding) * 2))`);
    }, [bounds, rotation]);
    return rBounds;
  }
  function useKeyEvents() {
    const { inputs: inputs2, callbacks } = useTLContext();
    (0, import_react19.useEffect)(() => {
      const handleKeyDown = (e8) => {
        var _a;
        (_a = callbacks.onKeyDown) == null ? void 0 : _a.call(callbacks, e8.key, inputs2.keydown(e8), e8);
      };
      const handleKeyUp = (e8) => {
        var _a;
        inputs2.keyup(e8);
        (_a = callbacks.onKeyUp) == null ? void 0 : _a.call(callbacks, e8.key, inputs2.keyup(e8), e8);
      };
      window.addEventListener("keydown", handleKeyDown);
      window.addEventListener("keyup", handleKeyUp);
      return () => {
        window.removeEventListener("keydown", handleKeyDown);
        window.removeEventListener("keyup", handleKeyUp);
      };
    }, [inputs2, callbacks]);
  }
  var ErrorFallback = (0, import_react20.memo)(function ErrorFallback2({
    error,
    resetErrorBoundary
  }) {
    const { callbacks } = useTLContext();
    (0, import_react20.useEffect)(() => {
      var _a;
      (_a = callbacks.onError) == null ? void 0 : _a.call(callbacks, error);
    }, [error, resetErrorBoundary, callbacks]);
    return null;
  });
  var changedArray = (a3 = [], b4 = []) => a3.length !== b4.length || a3.some((item, index) => !Object.is(item, b4[index]));
  var initialState = { error: null };
  var ErrorBoundary = class extends import_react21.Component {
    constructor() {
      super(...arguments);
      this.state = initialState;
      this.updatedWithError = false;
      this.resetErrorBoundary = (...args) => {
        var _a, _b;
        (_b = (_a = this.props).onReset) == null ? void 0 : _b.call(_a, ...args);
        this.reset();
      };
    }
    static getDerivedStateFromError(error) {
      return { error };
    }
    reset() {
      this.updatedWithError = false;
      this.setState(initialState);
    }
    componentDidCatch(error, info) {
      var _a, _b;
      (_b = (_a = this.props).onError) == null ? void 0 : _b.call(_a, error, info);
    }
    componentDidMount() {
      const { error } = this.state;
      if (error !== null) {
        this.updatedWithError = true;
      }
    }
    componentDidUpdate(prevProps) {
      var _a, _b;
      const { error } = this.state;
      const { resetKeys } = this.props;
      if (error !== null && !this.updatedWithError) {
        this.updatedWithError = true;
        return;
      }
      if (error !== null && changedArray(prevProps.resetKeys, resetKeys)) {
        (_b = (_a = this.props).onResetKeysChange) == null ? void 0 : _b.call(_a, prevProps.resetKeys, resetKeys);
        this.reset();
      }
    }
    render() {
      const { error } = this.state;
      const { fallbackRender, FallbackComponent, fallback } = this.props;
      if (error !== null) {
        const props = {
          error,
          resetErrorBoundary: this.resetErrorBoundary
        };
        if ((0, import_react21.isValidElement)(fallback)) {
          return fallback;
        } else if (typeof fallbackRender === "function") {
          return fallbackRender(props);
        } else if (FallbackComponent) {
          return /* @__PURE__ */ (0, import_react21.createElement)(FallbackComponent, __spreadValues2({}, props));
        } else {
          throw new Error("react-error-boundary requires either a fallback, fallbackRender, or FallbackComponent prop");
        }
      }
      return this.props.children;
    }
  };
  var Container = (0, import_react22.memo)(function Container2({
    id,
    bounds,
    rotation = 0,
    isGhost = false,
    children
  }) {
    const rPositioned = usePosition(bounds, rotation);
    return /* @__PURE__ */ (0, import_react22.createElement)("div", {
      id,
      ref: rPositioned,
      className: isGhost ? "tl-positioned tl-ghost" : "tl-positioned"
    }, children);
  });
  var Brush = (0, import_react23.memo)(function Brush2({ brush }) {
    return /* @__PURE__ */ (0, import_react23.createElement)(Container, {
      bounds: brush,
      rotation: 0
    }, /* @__PURE__ */ (0, import_react23.createElement)(SVGContainer, null, /* @__PURE__ */ (0, import_react23.createElement)("rect", {
      className: "tl-brush",
      opacity: 1,
      x: 0,
      y: 0,
      width: brush.width,
      height: brush.height
    })));
  });
  var CenterHandle = (0, import_react26.memo)(function CenterHandle2({
    bounds,
    isLocked,
    isHidden
  }) {
    return /* @__PURE__ */ (0, import_react26.createElement)("rect", {
      className: isLocked ? "tl-bounds-center tl-dashed" : "tl-bounds-center",
      x: -1,
      y: -1,
      width: bounds.width + 2,
      height: bounds.height + 2,
      opacity: isHidden ? 0 : 1,
      pointerEvents: "none",
      "aria-label": "center handle"
    });
  });
  var RotateHandle = (0, import_react27.memo)(function RotateHandle2({
    bounds,
    targetSize,
    size,
    isHidden
  }) {
    const events = useBoundsHandleEvents("rotate");
    return /* @__PURE__ */ (0, import_react27.createElement)("g", {
      cursor: "grab",
      opacity: isHidden ? 0 : 1
    }, /* @__PURE__ */ (0, import_react27.createElement)("circle", __spreadValues2({
      className: "tl-transparent",
      "aria-label": "rotate handle transparent",
      cx: bounds.width / 2,
      cy: size * -2,
      r: targetSize,
      pointerEvents: isHidden ? "none" : "all"
    }, events)), /* @__PURE__ */ (0, import_react27.createElement)("circle", {
      className: "tl-rotate-handle",
      "aria-label": "rotate handle",
      cx: bounds.width / 2,
      cy: size * -2,
      r: size / 2,
      pointerEvents: "none"
    }));
  });
  var cornerBgClassnames = {
    [TLBoundsCorner.TopLeft]: "tl-cursor-nwse",
    [TLBoundsCorner.TopRight]: "tl-cursor-nesw",
    [TLBoundsCorner.BottomRight]: "tl-cursor-nwse",
    [TLBoundsCorner.BottomLeft]: "tl-cursor-nesw"
  };
  var CornerHandle = (0, import_react28.memo)(function CornerHandle2({
    size,
    targetSize,
    isHidden,
    corner,
    bounds
  }) {
    const events = useBoundsHandleEvents(corner);
    const isTop = corner === TLBoundsCorner.TopLeft || corner === TLBoundsCorner.TopRight;
    const isLeft = corner === TLBoundsCorner.TopLeft || corner === TLBoundsCorner.BottomLeft;
    return /* @__PURE__ */ (0, import_react28.createElement)("g", {
      opacity: isHidden ? 0 : 1
    }, /* @__PURE__ */ (0, import_react28.createElement)("rect", __spreadValues2({
      className: "tl-transparent " + (isHidden ? "" : cornerBgClassnames[corner]),
      "aria-label": "corner transparent",
      x: (isLeft ? -1 : bounds.width + 1) - targetSize,
      y: (isTop ? -1 : bounds.height + 1) - targetSize,
      width: targetSize * 2,
      height: targetSize * 2,
      pointerEvents: isHidden ? "none" : "all"
    }, events)), /* @__PURE__ */ (0, import_react28.createElement)("rect", {
      className: "tl-corner-handle",
      "aria-label": "corner handle",
      x: (isLeft ? -1 : bounds.width + 1) - size / 2,
      y: (isTop ? -1 : bounds.height + 1) - size / 2,
      width: size,
      height: size,
      pointerEvents: "none"
    }));
  });
  var edgeClassnames = {
    [TLBoundsEdge.Top]: "tl-cursor-ns",
    [TLBoundsEdge.Right]: "tl-cursor-ew",
    [TLBoundsEdge.Bottom]: "tl-cursor-ns",
    [TLBoundsEdge.Left]: "tl-cursor-ew"
  };
  var EdgeHandle = (0, import_react29.memo)(function EdgeHandle2({
    size,
    isHidden,
    bounds,
    edge
  }) {
    const events = useBoundsHandleEvents(edge);
    const isHorizontal = edge === TLBoundsEdge.Top || edge === TLBoundsEdge.Bottom;
    const isFarEdge = edge === TLBoundsEdge.Right || edge === TLBoundsEdge.Bottom;
    const { height, width } = bounds;
    return /* @__PURE__ */ (0, import_react29.createElement)("rect", __spreadValues2({
      pointerEvents: isHidden ? "none" : "all",
      className: "tl-transparent tl-edge-handle " + (isHidden ? "" : edgeClassnames[edge]),
      "aria-label": `${edge} handle`,
      opacity: isHidden ? 0 : 1,
      x: isHorizontal ? size / 2 : (isFarEdge ? width + 1 : -1) - size / 2,
      y: isHorizontal ? (isFarEdge ? height + 1 : -1) - size / 2 : size / 2,
      width: isHorizontal ? Math.max(0, width + 1 - size) : size,
      height: isHorizontal ? size : Math.max(0, height + 1 - size)
    }, events));
  });
  var ROTATIONS = {
    right: 0,
    bottomRight: 45,
    bottom: 90,
    bottomLeft: 135,
    left: 180,
    topLeft: 225,
    top: 270,
    topRight: 315
  };
  function CloneButton({ bounds, side, targetSize, size }) {
    const x3 = {
      left: -44,
      topLeft: -44,
      bottomLeft: -44,
      right: bounds.width + 44,
      topRight: bounds.width + 44,
      bottomRight: bounds.width + 44,
      top: bounds.width / 2,
      bottom: bounds.width / 2
    }[side];
    const y2 = {
      left: bounds.height / 2,
      right: bounds.height / 2,
      top: -44,
      topLeft: -44,
      topRight: -44,
      bottom: bounds.height + 44,
      bottomLeft: bounds.height + 44,
      bottomRight: bounds.height + 44
    }[side];
    const { callbacks, inputs: inputs2 } = useTLContext();
    const handleClick = (0, import_react31.useCallback)((e8) => {
      var _a;
      e8.stopPropagation();
      const info = inputs2.pointerDown(e8, side);
      (_a = callbacks.onShapeClone) == null ? void 0 : _a.call(callbacks, info, e8);
    }, [callbacks.onShapeClone]);
    return /* @__PURE__ */ (0, import_react31.createElement)("g", {
      className: "tl-clone-target",
      transform: `translate(${x3}, ${y2})`,
      "aria-label": "clone button"
    }, /* @__PURE__ */ (0, import_react31.createElement)("rect", {
      className: "tl-transparent",
      width: targetSize * 4,
      height: targetSize * 4,
      x: -targetSize * 2,
      y: -targetSize * 2
    }), /* @__PURE__ */ (0, import_react31.createElement)("g", {
      className: "tl-clone-button-target",
      onPointerDown: handleClick,
      transform: `rotate(${ROTATIONS[side]})`
    }, /* @__PURE__ */ (0, import_react31.createElement)("circle", {
      className: "tl-transparent ",
      r: targetSize
    }), /* @__PURE__ */ (0, import_react31.createElement)("path", {
      className: "tl-clone-button",
      d: `M -${size / 2},-${size / 2} L ${size / 2},0 -${size / 2},${size / 2} Z`,
      strokeLinejoin: "round"
    })));
  }
  function CloneButtons({ targetSize, size, bounds }) {
    return /* @__PURE__ */ (0, import_react30.createElement)(import_react30.Fragment, null, /* @__PURE__ */ (0, import_react30.createElement)(CloneButton, {
      targetSize,
      size,
      bounds,
      side: "top"
    }), /* @__PURE__ */ (0, import_react30.createElement)(CloneButton, {
      targetSize,
      size,
      bounds,
      side: "right"
    }), /* @__PURE__ */ (0, import_react30.createElement)(CloneButton, {
      targetSize,
      size,
      bounds,
      side: "bottom"
    }), /* @__PURE__ */ (0, import_react30.createElement)(CloneButton, {
      targetSize,
      size,
      bounds,
      side: "left"
    }), /* @__PURE__ */ (0, import_react30.createElement)(CloneButton, {
      targetSize,
      size,
      bounds,
      side: "topLeft"
    }), /* @__PURE__ */ (0, import_react30.createElement)(CloneButton, {
      targetSize,
      size,
      bounds,
      side: "topRight"
    }), /* @__PURE__ */ (0, import_react30.createElement)(CloneButton, {
      targetSize,
      size,
      bounds,
      side: "bottomLeft"
    }), /* @__PURE__ */ (0, import_react30.createElement)(CloneButton, {
      targetSize,
      size,
      bounds,
      side: "bottomRight"
    }));
  }
  var SVGContainer = (0, import_react32.memo)((0, import_react32.forwardRef)(function SVGContainer2(_a, ref) {
    var _b = _a, { id, children } = _b, rest = __objRest2(_b, ["id", "children"]);
    return /* @__PURE__ */ (0, import_react32.createElement)("svg", __spreadValues2({
      ref,
      className: "tl-positioned-svg"
    }, rest), /* @__PURE__ */ (0, import_react32.createElement)("g", {
      id,
      className: "tl-centered-g"
    }, children));
  }));
  function LinkHandle({ size, bounds, isHidden }) {
    const leftEvents = useBoundsHandleEvents("left");
    const centerEvents = useBoundsHandleEvents("center");
    const rightEvents = useBoundsHandleEvents("right");
    return /* @__PURE__ */ (0, import_react33.createElement)("g", {
      cursor: "grab",
      transform: `translate(${bounds.width / 2 - size * 4}, ${bounds.height + size * 2})`,
      "aria-label": "link handle"
    }, /* @__PURE__ */ (0, import_react33.createElement)("g", {
      className: "tl-transparent",
      pointerEvents: isHidden ? "none" : "all"
    }, /* @__PURE__ */ (0, import_react33.createElement)("rect", __spreadValues2({
      x: 0,
      y: 0,
      width: size * 2,
      height: size * 2
    }, leftEvents)), /* @__PURE__ */ (0, import_react33.createElement)("rect", __spreadValues2({
      x: size * 3,
      y: 0,
      width: size * 2,
      height: size * 2
    }, centerEvents)), /* @__PURE__ */ (0, import_react33.createElement)("rect", __spreadValues2({
      x: size * 6,
      y: 0,
      width: size * 2,
      height: size * 2
    }, rightEvents))), /* @__PURE__ */ (0, import_react33.createElement)("g", {
      className: "tl-rotate-handle",
      transform: `translate(${size / 2}, ${size / 2})`,
      "aria-label": "link rotate handle"
    }, /* @__PURE__ */ (0, import_react33.createElement)("path", {
      d: `M 0,${size / 2} L ${size},${size} ${size},0 Z`,
      pointerEvents: "none",
      opacity: isHidden ? 0 : 1
    }), /* @__PURE__ */ (0, import_react33.createElement)("path", {
      transform: `translate(${size * 3}, 0)`,
      d: `M 0,0 L ${size},0 ${size / 2},${size} Z`,
      pointerEvents: "none",
      opacity: isHidden ? 0 : 1
    }), /* @__PURE__ */ (0, import_react33.createElement)("path", {
      transform: `translate(${size * 6}, 0)`,
      d: `M ${size},${size / 2} L 0,0 0,${size} Z`,
      pointerEvents: "none",
      opacity: isHidden ? 0 : 1
    })));
  }
  var Bounds = (0, import_react25.memo)(function Bounds2({
    zoom,
    bounds,
    viewportWidth,
    rotation,
    isHidden,
    isLocked,
    hideCloneHandles,
    hideResizeHandles,
    hideRotateHandle,
    hideBindingHandles
  }) {
    const targetSize = (viewportWidth < 768 ? 16 : 8) / zoom;
    const size = 8 / zoom;
    const smallDimension = Math.min(bounds.width, bounds.height) * zoom;
    const showRotateHandle = !hideRotateHandle && !isHidden && !isLocked && smallDimension > 32;
    const showEdgeHandles = !isHidden && !isLocked && smallDimension > 24;
    const showCornerHandles = !isHidden && !isLocked && smallDimension > 20;
    const showCloneHandles = !hideCloneHandles && smallDimension > 24;
    const showResizeHandles = !hideResizeHandles && !isLocked;
    return /* @__PURE__ */ (0, import_react25.createElement)(Container, {
      bounds,
      rotation
    }, /* @__PURE__ */ (0, import_react25.createElement)(SVGContainer, null, /* @__PURE__ */ (0, import_react25.createElement)(CenterHandle, {
      bounds,
      isLocked,
      isHidden
    }), showResizeHandles && /* @__PURE__ */ (0, import_react25.createElement)(import_react25.Fragment, null, /* @__PURE__ */ (0, import_react25.createElement)(EdgeHandle, {
      targetSize,
      size,
      bounds,
      edge: TLBoundsEdge.Top,
      isHidden: !showEdgeHandles
    }), /* @__PURE__ */ (0, import_react25.createElement)(EdgeHandle, {
      targetSize,
      size,
      bounds,
      edge: TLBoundsEdge.Right,
      isHidden: !showEdgeHandles
    }), /* @__PURE__ */ (0, import_react25.createElement)(EdgeHandle, {
      targetSize,
      size,
      bounds,
      edge: TLBoundsEdge.Bottom,
      isHidden: !showEdgeHandles
    }), /* @__PURE__ */ (0, import_react25.createElement)(EdgeHandle, {
      targetSize,
      size,
      bounds,
      edge: TLBoundsEdge.Left,
      isHidden: !showEdgeHandles
    }), /* @__PURE__ */ (0, import_react25.createElement)(CornerHandle, {
      targetSize,
      size,
      bounds,
      isHidden: isHidden || !showCornerHandles,
      corner: TLBoundsCorner.TopLeft
    }), /* @__PURE__ */ (0, import_react25.createElement)(CornerHandle, {
      targetSize,
      size,
      bounds,
      isHidden: isHidden || !showCornerHandles,
      corner: TLBoundsCorner.TopRight
    }), /* @__PURE__ */ (0, import_react25.createElement)(CornerHandle, {
      targetSize,
      size,
      bounds,
      isHidden: isHidden || !showCornerHandles,
      corner: TLBoundsCorner.BottomRight
    }), /* @__PURE__ */ (0, import_react25.createElement)(CornerHandle, {
      targetSize,
      size,
      bounds,
      isHidden: isHidden || !showCornerHandles,
      corner: TLBoundsCorner.BottomLeft
    })), showRotateHandle && /* @__PURE__ */ (0, import_react25.createElement)(RotateHandle, {
      targetSize,
      size,
      bounds,
      isHidden: !showEdgeHandles
    }), showCloneHandles && /* @__PURE__ */ (0, import_react25.createElement)(CloneButtons, {
      bounds,
      targetSize,
      size
    }), !hideBindingHandles && /* @__PURE__ */ (0, import_react25.createElement)(LinkHandle, {
      targetSize,
      size,
      bounds,
      isHidden: !showEdgeHandles
    })));
  });
  var BoundsBg = (0, import_react34.memo)(function BoundsBg2({
    bounds,
    rotation,
    isHidden
  }) {
    const events = useBoundsEvents();
    return /* @__PURE__ */ (0, import_react34.createElement)(Container, {
      bounds,
      rotation
    }, /* @__PURE__ */ (0, import_react34.createElement)(SVGContainer, null, /* @__PURE__ */ (0, import_react34.createElement)("rect", __spreadValues2({
      className: "tl-bounds-bg",
      "aria-label": "bounds bg",
      width: bounds.width,
      height: bounds.height,
      opacity: isHidden ? 0 : 1
    }, events))));
  });
  var Handle = (0, import_react36.memo)(function Handle2({ id, point }) {
    const events = useHandleEvents(id);
    return /* @__PURE__ */ (0, import_react36.createElement)(Container, {
      bounds: utils_default.translateBounds({
        minX: 0,
        minY: 0,
        maxX: 0,
        maxY: 0,
        width: 0,
        height: 0
      }, point)
    }, /* @__PURE__ */ (0, import_react36.createElement)(SVGContainer, null, /* @__PURE__ */ (0, import_react36.createElement)("g", __spreadValues2({
      className: "tl-handle"
    }, events), /* @__PURE__ */ (0, import_react36.createElement)("circle", {
      className: "tl-handle-bg",
      pointerEvents: "all"
    }), /* @__PURE__ */ (0, import_react36.createElement)("circle", {
      className: "tl-counter-scaled tl-handle",
      pointerEvents: "none",
      r: 4
    }))));
  });
  var Handles = (0, import_react35.memo)(function Handles2({
    shape,
    zoom
  }) {
    if (shape.handles === void 0) {
      return null;
    }
    let prev = null;
    const handlesToShow = Object.values(shape.handles).reduce((acc, cur) => {
      const point = e.add(cur.point, shape.point);
      if (!prev || e.dist(point, prev) * zoom >= 32) {
        acc.push(cur);
        prev = point;
      }
      return acc;
    }, []);
    if (handlesToShow.length === 1)
      return null;
    return /* @__PURE__ */ (0, import_react35.createElement)(import_react35.Fragment, null, handlesToShow.map((handle) => /* @__PURE__ */ (0, import_react35.createElement)(Handle, {
      key: shape.id + "_" + handle.id,
      id: handle.id,
      point: e.add(handle.point, shape.point)
    })));
  });
  var RenderedShape = (0, import_react39.memo)(function RenderedShape2(props) {
    const ref = props.utils.getRef(props.shape);
    return /* @__PURE__ */ (0, import_react39.createElement)(props.utils.Component, __spreadValues2({
      ref
    }, props));
  }, (prev, next) => {
    if (prev.isHovered !== next.isHovered || prev.isSelected !== next.isSelected || prev.isEditing !== next.isEditing || prev.isBinding !== next.isBinding || prev.isGhost !== next.isGhost || prev.meta !== next.meta) {
      return false;
    }
    if (next.shape !== prev.shape) {
      return !next.utils.shouldRender(next.shape, prev.shape);
    }
    return true;
  });
  function useForceUpdate() {
    const forceUpdate = (0, import_react40.useReducer)((s) => s + 1, 0);
    (0, import_react40.useLayoutEffect)(() => forceUpdate[1](), []);
  }
  var Shape = (0, import_react38.memo)(function Shape2(_a) {
    var _b = _a, {
      shape,
      utils,
      meta
    } = _b, rest = __objRest2(_b, [
      "shape",
      "utils",
      "meta"
    ]);
    const { callbacks } = useTLContext();
    const bounds = utils.getBounds(shape);
    const events = useShapeEvents(shape.id);
    useForceUpdate();
    return /* @__PURE__ */ (0, import_react38.createElement)(Container, {
      id: shape.id,
      bounds,
      rotation: shape.rotation
    }, /* @__PURE__ */ (0, import_react38.createElement)(RenderedShape, __spreadValues2({
      shape,
      utils,
      meta,
      events,
      onShapeChange: callbacks.onShapeChange,
      onShapeBlur: callbacks.onShapeBlur
    }, rest)));
  });
  var ShapeNode = (0, import_react37.memo)(function ShapeNode2(_a) {
    var _b = _a, {
      shape,
      utils,
      meta,
      children
    } = _b, rest = __objRest2(_b, [
      "shape",
      "utils",
      "meta",
      "children"
    ]);
    return /* @__PURE__ */ (0, import_react37.createElement)(import_react37.Fragment, null, /* @__PURE__ */ (0, import_react37.createElement)(Shape, __spreadValues2({
      shape,
      utils: utils[shape.type],
      meta
    }, rest)), children && children.map((childNode) => /* @__PURE__ */ (0, import_react37.createElement)(ShapeNode2, __spreadValues2({
      key: childNode.shape.id,
      utils
    }, childNode))));
  });
  var ShapeIndicator = (0, import_react41.memo)(function ShapeIndicator2({
    isHovered = false,
    isSelected = false,
    shape,
    user,
    meta
  }) {
    const { shapeUtils: shapeUtils2 } = useTLContext();
    const utils = shapeUtils2[shape.type];
    const bounds = utils.getBounds(shape);
    const rPositioned = usePosition(bounds, shape.rotation);
    return /* @__PURE__ */ (0, import_react41.createElement)("div", {
      ref: rPositioned,
      className: "tl-indicator tl-absolute " + (user ? "" : isSelected ? "tl-selected" : "tl-hovered")
    }, /* @__PURE__ */ (0, import_react41.createElement)("svg", {
      width: "100%",
      height: "100%"
    }, /* @__PURE__ */ (0, import_react41.createElement)("g", {
      className: "tl-centered-g",
      stroke: user == null ? void 0 : user.color
    }, /* @__PURE__ */ (0, import_react41.createElement)(utils.Indicator, {
      shape,
      meta,
      user,
      isSelected,
      isHovered
    }))));
  });
  var Page = (0, import_react24.memo)(function Page2({
    page,
    pageState,
    hideBounds,
    hideHandles,
    hideIndicators,
    hideBindingHandles,
    hideCloneHandles,
    hideRotateHandle,
    hideResizeHandles,
    meta
  }) {
    const { bounds: rendererBounds, shapeUtils: shapeUtils2 } = useTLContext();
    const shapeTree = useShapeTree(page, pageState, meta);
    const { bounds, isLinked, isLocked, rotation } = useSelection(page, pageState, shapeUtils2);
    const {
      selectedIds,
      hoveredId,
      camera: { zoom }
    } = pageState;
    let _hideCloneHandles = true;
    let shapeWithHandles = void 0;
    const selectedShapes = selectedIds.map((id) => page.shapes[id]);
    if (selectedShapes.length === 1) {
      const shape = selectedShapes[0];
      const utils = shapeUtils2[shape.type];
      _hideCloneHandles = hideCloneHandles || !utils.showCloneHandles;
      if (shape.handles !== void 0) {
        shapeWithHandles = shape;
      }
    }
    return /* @__PURE__ */ (0, import_react24.createElement)(import_react24.Fragment, null, bounds && /* @__PURE__ */ (0, import_react24.createElement)(BoundsBg, {
      bounds,
      rotation,
      isHidden: hideBounds
    }), shapeTree.map((node) => /* @__PURE__ */ (0, import_react24.createElement)(ShapeNode, __spreadValues2({
      key: node.shape.id,
      utils: shapeUtils2
    }, node))), !hideIndicators && selectedShapes.map((shape) => /* @__PURE__ */ (0, import_react24.createElement)(ShapeIndicator, {
      key: "selected_" + shape.id,
      shape,
      meta,
      isSelected: true
    })), !hideIndicators && hoveredId && /* @__PURE__ */ (0, import_react24.createElement)(ShapeIndicator, {
      key: "hovered_" + hoveredId,
      shape: page.shapes[hoveredId],
      meta,
      isHovered: true
    }), bounds && /* @__PURE__ */ (0, import_react24.createElement)(Bounds, {
      zoom,
      bounds,
      viewportWidth: rendererBounds.width,
      isLocked,
      rotation,
      isHidden: hideBounds,
      hideRotateHandle,
      hideResizeHandles,
      hideBindingHandles: hideBindingHandles || !isLinked,
      hideCloneHandles: _hideCloneHandles
    }), !hideHandles && shapeWithHandles && /* @__PURE__ */ (0, import_react24.createElement)(Handles, {
      shape: shapeWithHandles,
      zoom
    }));
  });
  function User({ user }) {
    const rUser = (0, import_react43.useRef)(null);
    return /* @__PURE__ */ (0, import_react43.createElement)("div", {
      ref: rUser,
      className: "tl-absolute tl-user",
      style: {
        backgroundColor: user.color,
        transform: `translate(${user.point[0]}px, ${user.point[1]}px)`
      }
    });
  }
  function Users({ userId, users }) {
    return /* @__PURE__ */ (0, import_react42.createElement)(import_react42.Fragment, null, Object.values(users).filter((user) => user && user.id !== userId).map((user) => /* @__PURE__ */ (0, import_react42.createElement)(User, {
      key: user.id,
      user
    })));
  }
  function useResizeObserver(ref, onBoundsChange) {
    const { inputs: inputs2, callbacks } = useTLContext();
    const rIsMounted = (0, import_react44.useRef)(false);
    const updateBounds = (0, import_react44.useCallback)(() => {
      var _a, _b;
      if (rIsMounted.current) {
        const rect = (_a = ref.current) == null ? void 0 : _a.getBoundingClientRect();
        if (rect) {
          const bounds = {
            minX: rect.left,
            maxX: rect.left + rect.width,
            minY: rect.top,
            maxY: rect.top + rect.height,
            width: rect.width,
            height: rect.height
          };
          inputs2.bounds = bounds;
          onBoundsChange(bounds);
          (_b = callbacks.onBoundsChange) == null ? void 0 : _b.call(callbacks, bounds);
        }
      } else {
        rIsMounted.current = true;
      }
    }, [ref, inputs2, callbacks.onBoundsChange]);
    (0, import_react44.useEffect)(() => {
      const debouncedupdateBounds = Utils.debounce(updateBounds, 100);
      window.addEventListener("scroll", debouncedupdateBounds);
      window.addEventListener("resize", debouncedupdateBounds);
      return () => {
        window.removeEventListener("scroll", debouncedupdateBounds);
        window.removeEventListener("resize", debouncedupdateBounds);
      };
    }, []);
    (0, import_react44.useEffect)(() => {
      const resizeObserver = new ResizeObserver((entries) => {
        if (inputs2.isPinching) {
          return;
        }
        if (entries[0].contentRect) {
          updateBounds();
        }
      });
      if (ref.current) {
        resizeObserver.observe(ref.current);
      }
      return () => {
        resizeObserver.disconnect();
      };
    }, [ref, inputs2]);
    (0, import_react44.useEffect)(() => {
      updateBounds();
    }, [ref]);
  }
  var DOUBLE_CLICK_DURATION = 250;
  var Inputs = class {
    constructor() {
      this.keys = {};
      this.isPinching = false;
      this.bounds = {
        minX: 0,
        maxX: 640,
        minY: 0,
        maxY: 480,
        width: 640,
        height: 480
      };
      this.zoom = 1;
      this.pointerUpTime = 0;
      this.panStart = (e8) => {
        var _a, _b;
        const { shiftKey, ctrlKey, metaKey, altKey } = e8;
        const info = {
          target: "wheel",
          pointerId: ((_a = this.pointer) == null ? void 0 : _a.pointerId) || 0,
          origin: ((_b = this.pointer) == null ? void 0 : _b.origin) || [0, 0],
          delta: [0, 0],
          pressure: 0.5,
          point: Inputs.getPoint(e8, this.bounds),
          shiftKey,
          ctrlKey,
          metaKey,
          altKey,
          spaceKey: this.keys[" "]
        };
        this.pointer = info;
        return info;
      };
      this.pan = (delta, e8) => {
        if (!this.pointer || this.pointer.target !== "wheel") {
          return this.panStart(e8);
        }
        const { shiftKey, ctrlKey, metaKey, altKey } = e8;
        const prev = this.pointer;
        const point = Inputs.getPoint(e8, this.bounds);
        const info = __spreadProps2(__spreadValues2({}, prev), {
          target: "wheel",
          delta,
          point,
          shiftKey,
          ctrlKey,
          metaKey,
          altKey,
          spaceKey: this.keys[" "]
        });
        this.pointer = info;
        return info;
      };
      this.keydown = (e8) => {
        var _a, _b;
        const { shiftKey, ctrlKey, metaKey, altKey } = e8;
        this.keys[e8.key] = true;
        return {
          point: ((_a = this.pointer) == null ? void 0 : _a.point) || [0, 0],
          origin: ((_b = this.pointer) == null ? void 0 : _b.origin) || [0, 0],
          key: e8.key,
          keys: Object.keys(this.keys),
          shiftKey,
          ctrlKey,
          metaKey: Utils.isDarwin() ? metaKey : ctrlKey,
          altKey
        };
      };
      this.keyup = (e8) => {
        var _a, _b;
        const { shiftKey, ctrlKey, metaKey, altKey } = e8;
        delete this.keys[e8.key];
        return {
          point: ((_a = this.pointer) == null ? void 0 : _a.point) || [0, 0],
          origin: ((_b = this.pointer) == null ? void 0 : _b.origin) || [0, 0],
          key: e8.key,
          keys: Object.keys(this.keys),
          shiftKey,
          ctrlKey,
          metaKey: Utils.isDarwin() ? metaKey : ctrlKey,
          altKey
        };
      };
    }
    pointerIsValid(e8) {
      if ("pointerId" in e8) {
        if (this.activePointer && this.activePointer !== e8.pointerId)
          return false;
      }
      if ("touches" in e8) {
        const touch = e8.changedTouches[0];
        if (this.activePointer && this.activePointer !== touch.identifier)
          return false;
      }
      return true;
    }
    touchStart(e8, target) {
      const { shiftKey, ctrlKey, metaKey, altKey } = e8;
      const touch = e8.changedTouches[0];
      this.activePointer = touch.identifier;
      const info = {
        target,
        pointerId: touch.identifier,
        origin: Inputs.getPoint(touch, this.bounds),
        delta: [0, 0],
        point: Inputs.getPoint(touch, this.bounds),
        pressure: Inputs.getPressure(touch),
        shiftKey,
        ctrlKey,
        metaKey: Utils.isDarwin() ? metaKey : ctrlKey,
        altKey,
        spaceKey: this.keys[" "]
      };
      this.pointer = info;
      return info;
    }
    touchEnd(e8, target) {
      const { shiftKey, ctrlKey, metaKey, altKey } = e8;
      const touch = e8.changedTouches[0];
      const info = {
        target,
        pointerId: touch.identifier,
        origin: Inputs.getPoint(touch, this.bounds),
        delta: [0, 0],
        point: Inputs.getPoint(touch, this.bounds),
        pressure: Inputs.getPressure(touch),
        shiftKey,
        ctrlKey,
        metaKey: Utils.isDarwin() ? metaKey : ctrlKey,
        altKey,
        spaceKey: this.keys[" "]
      };
      this.pointer = info;
      this.activePointer = void 0;
      return info;
    }
    touchMove(e8, target) {
      const { shiftKey, ctrlKey, metaKey, altKey } = e8;
      const touch = e8.changedTouches[0];
      const prev = this.pointer;
      const point = Inputs.getPoint(touch, this.bounds);
      const delta = (prev == null ? void 0 : prev.point) ? e.sub(point, prev.point) : [0, 0];
      const info = __spreadProps2(__spreadValues2({
        origin: point
      }, prev), {
        target,
        pointerId: touch.identifier,
        point,
        delta,
        pressure: Inputs.getPressure(touch),
        shiftKey,
        ctrlKey,
        metaKey: Utils.isDarwin() ? metaKey : ctrlKey,
        altKey,
        spaceKey: this.keys[" "]
      });
      this.pointer = info;
      return info;
    }
    pointerDown(e8, target) {
      const { shiftKey, ctrlKey, metaKey, altKey } = e8;
      const point = Inputs.getPoint(e8, this.bounds);
      this.activePointer = e8.pointerId;
      const info = {
        target,
        pointerId: e8.pointerId,
        origin: point,
        point,
        delta: [0, 0],
        pressure: Inputs.getPressure(e8),
        shiftKey,
        ctrlKey,
        metaKey: Utils.isDarwin() ? metaKey : ctrlKey,
        altKey,
        spaceKey: this.keys[" "]
      };
      this.pointer = info;
      return info;
    }
    pointerEnter(e8, target) {
      const { shiftKey, ctrlKey, metaKey, altKey } = e8;
      const point = Inputs.getPoint(e8, this.bounds);
      const info = {
        target,
        pointerId: e8.pointerId,
        origin: point,
        delta: [0, 0],
        point,
        pressure: Inputs.getPressure(e8),
        shiftKey,
        ctrlKey,
        metaKey: Utils.isDarwin() ? metaKey : ctrlKey,
        altKey,
        spaceKey: this.keys[" "]
      };
      this.pointer = info;
      return info;
    }
    pointerMove(e8, target) {
      const { shiftKey, ctrlKey, metaKey, altKey } = e8;
      const prev = this.pointer;
      const point = Inputs.getPoint(e8, this.bounds);
      const delta = (prev == null ? void 0 : prev.point) ? e.sub(point, prev.point) : [0, 0];
      const info = __spreadProps2(__spreadValues2({
        origin: point
      }, prev), {
        target,
        pointerId: e8.pointerId,
        point,
        delta,
        pressure: Inputs.getPressure(e8),
        shiftKey,
        ctrlKey,
        metaKey: Utils.isDarwin() ? metaKey : ctrlKey,
        altKey,
        spaceKey: this.keys[" "]
      });
      this.pointer = info;
      return info;
    }
    pointerUp(e8, target) {
      const { shiftKey, ctrlKey, metaKey, altKey } = e8;
      const prev = this.pointer;
      const point = Inputs.getPoint(e8, this.bounds);
      const delta = (prev == null ? void 0 : prev.point) ? e.sub(point, prev.point) : [0, 0];
      this.activePointer = void 0;
      const info = __spreadProps2(__spreadValues2({
        origin: point
      }, prev), {
        target,
        pointerId: e8.pointerId,
        point,
        delta,
        pressure: Inputs.getPressure(e8),
        shiftKey,
        ctrlKey,
        metaKey: Utils.isDarwin() ? metaKey : ctrlKey,
        altKey,
        spaceKey: this.keys[" "]
      });
      this.pointer = info;
      this.pointerUpTime = Date.now();
      return info;
    }
    isDoubleClick() {
      if (!this.pointer)
        return false;
      const { origin, point } = this.pointer;
      return Date.now() - this.pointerUpTime < DOUBLE_CLICK_DURATION && e.dist(origin, point) < 4;
    }
    clear() {
      this.pointer = void 0;
    }
    resetDoubleClick() {
      this.pointerUpTime = 0;
    }
    pinch(point, origin) {
      const { shiftKey, ctrlKey, metaKey, altKey } = this.keys;
      const delta = e.sub(origin, point);
      const info = {
        pointerId: 0,
        target: "pinch",
        origin,
        delta,
        point: e.sub(e.round(point), [this.bounds.minX, this.bounds.minY]),
        pressure: 0.5,
        shiftKey,
        ctrlKey,
        metaKey: Utils.isDarwin() ? metaKey : ctrlKey,
        altKey,
        spaceKey: this.keys[" "]
      };
      this.pointer = info;
      return info;
    }
    reset() {
      this.pointerUpTime = 0;
      this.pointer = void 0;
      this.keyboard = void 0;
      this.activePointer = void 0;
      this.keys = {};
    }
    static getPoint(e8, bounds) {
      return [+e8.clientX.toFixed(2) - bounds.minX, +e8.clientY.toFixed(2) - bounds.minY];
    }
    static getPressure(e8) {
      return "pressure" in e8 ? +e8.pressure.toFixed(2) || 0.5 : 0.5;
    }
    static commandKey() {
      return Utils.isDarwin() ? "\u2318" : "Ctrl";
    }
  };
  var inputs = new Inputs();
  function UsersIndicators({
    userId,
    users,
    meta,
    page
  }) {
    const { shapeUtils: shapeUtils2 } = useTLContext();
    return /* @__PURE__ */ (0, import_react45.createElement)(import_react45.Fragment, null, Object.values(users).filter(Boolean).filter((user) => user.id !== userId && user.selectedIds.length > 0).map((user) => {
      const shapes = user.selectedIds.map((id) => page.shapes[id]).filter(Boolean);
      if (shapes.length === 0)
        return null;
      const bounds = utils_default.getCommonBounds(shapes.map((shape) => shapeUtils2[shape.type].getBounds(shape)));
      return /* @__PURE__ */ (0, import_react45.createElement)(import_react45.Fragment, {
        key: user.id + "_shapes"
      }, /* @__PURE__ */ (0, import_react45.createElement)("div", {
        className: "tl-absolute tl-user-indicator-bounds",
        style: {
          backgroundColor: user.color + "0d",
          borderColor: user.color + "78",
          transform: `translate(${bounds.minX}px, ${bounds.minY}px)`,
          width: bounds.width,
          height: bounds.height,
          pointerEvents: "none"
        }
      }), shapes.map((shape) => /* @__PURE__ */ (0, import_react45.createElement)(ShapeIndicator, {
        key: `${user.id}_${shape.id}_indicator`,
        shape,
        user,
        meta,
        isHovered: true
      })));
    }));
  }
  function SnapLines({ snapLines }) {
    return /* @__PURE__ */ (0, import_react46.createElement)(import_react46.Fragment, null, snapLines.map((snapLine, i2) => /* @__PURE__ */ (0, import_react46.createElement)(SnapLine, {
      key: i2,
      snapLine
    })));
  }
  function SnapLine({ snapLine }) {
    const bounds = utils_default.getBoundsFromPoints(snapLine);
    return /* @__PURE__ */ (0, import_react46.createElement)(import_react46.Fragment, null, /* @__PURE__ */ (0, import_react46.createElement)("line", {
      className: "tl-snap-line",
      x1: bounds.minX,
      y1: bounds.minY,
      x2: bounds.maxX,
      y2: bounds.maxY
    }), snapLine.map(([x3, y2], i2) => /* @__PURE__ */ (0, import_react46.createElement)("use", {
      key: i2,
      href: "#tl-snap-point",
      x: x3,
      y: y2
    })));
  }
  function Overlay({
    camera,
    children
  }) {
    const l5 = 2.5 / camera.zoom;
    return /* @__PURE__ */ (0, import_react47.createElement)("svg", {
      className: "tl-overlay"
    }, /* @__PURE__ */ (0, import_react47.createElement)("defs", null, /* @__PURE__ */ (0, import_react47.createElement)("g", {
      id: "tl-snap-point"
    }, /* @__PURE__ */ (0, import_react47.createElement)("path", {
      className: "tl-snap-point",
      d: `M ${-l5},${-l5} L ${l5},${l5} M ${-l5},${l5} L ${l5},${-l5}`
    }))), /* @__PURE__ */ (0, import_react47.createElement)("g", {
      transform: `scale(${camera.zoom}) translate(${camera.point})`
    }, children));
  }
  function resetError() {
    void 0;
  }
  function Canvas({
    id,
    page,
    pageState,
    snapLines,
    users,
    userId,
    meta,
    externalContainerRef,
    hideHandles,
    hideBounds,
    hideIndicators,
    hideBindingHandles,
    hideCloneHandles,
    hideResizeHandles,
    hideRotateHandle,
    onBoundsChange
  }) {
    const rCanvas = (0, import_react3.useRef)(null);
    const rContainer = (0, import_react3.useRef)(null);
    const rLayer = (0, import_react3.useRef)(null);
    inputs.zoom = pageState.camera.zoom;
    useResizeObserver(rCanvas, onBoundsChange);
    useZoomEvents(pageState.camera.zoom, externalContainerRef || rCanvas);
    useSafariFocusOutFix();
    usePreventNavigation(rCanvas);
    useCameraCss(rLayer, rContainer, pageState);
    useKeyEvents();
    const events = useCanvasEvents();
    return /* @__PURE__ */ (0, import_react3.createElement)("div", {
      id,
      className: "tl-container",
      ref: rContainer
    }, /* @__PURE__ */ (0, import_react3.createElement)("div", __spreadValues2({
      id: "canvas",
      className: "tl-absolute tl-canvas",
      ref: rCanvas
    }, events), /* @__PURE__ */ (0, import_react3.createElement)(ErrorBoundary, {
      FallbackComponent: ErrorFallback,
      onReset: resetError
    }, /* @__PURE__ */ (0, import_react3.createElement)("div", {
      ref: rLayer,
      className: "tl-absolute tl-layer"
    }, /* @__PURE__ */ (0, import_react3.createElement)(Page, {
      page,
      pageState,
      hideBounds,
      hideIndicators,
      hideHandles,
      hideBindingHandles,
      hideCloneHandles,
      hideResizeHandles,
      hideRotateHandle,
      meta
    }), users && userId && /* @__PURE__ */ (0, import_react3.createElement)(UsersIndicators, {
      userId,
      users,
      page,
      meta
    }), pageState.brush && /* @__PURE__ */ (0, import_react3.createElement)(Brush, {
      brush: pageState.brush
    }), users && /* @__PURE__ */ (0, import_react3.createElement)(Users, {
      userId,
      users
    }))), /* @__PURE__ */ (0, import_react3.createElement)(Overlay, {
      camera: pageState.camera
    }, snapLines && /* @__PURE__ */ (0, import_react3.createElement)(SnapLines, {
      snapLines
    }))));
  }
  function Renderer(_a) {
    var _b = _a, {
      id = "tl",
      shapeUtils: shapeUtils2,
      page,
      pageState,
      users,
      userId,
      theme,
      meta,
      snapLines,
      containerRef,
      hideHandles = false,
      hideIndicators = false,
      hideCloneHandles = false,
      hideBindingHandles = false,
      hideResizeHandles = false,
      hideRotateHandles = false,
      hideBounds = false
    } = _b, rest = __objRest2(_b, [
      "id",
      "shapeUtils",
      "page",
      "pageState",
      "users",
      "userId",
      "theme",
      "meta",
      "snapLines",
      "containerRef",
      "hideHandles",
      "hideIndicators",
      "hideCloneHandles",
      "hideBindingHandles",
      "hideResizeHandles",
      "hideRotateHandles",
      "hideBounds"
    ]);
    useTLTheme(theme, "#" + id);
    const rSelectionBounds = (0, import_react2.useRef)(null);
    const rPageState = (0, import_react2.useRef)(pageState);
    (0, import_react2.useEffect)(() => {
      rPageState.current = pageState;
    }, [pageState]);
    const [context2, setContext] = (0, import_react2.useState)(() => ({
      callbacks: rest,
      shapeUtils: shapeUtils2,
      rSelectionBounds,
      rPageState,
      bounds: {
        minX: 0,
        minY: 0,
        maxX: Infinity,
        maxY: Infinity,
        width: Infinity,
        height: Infinity
      },
      inputs: new Inputs()
    }));
    const onBoundsChange = (0, import_react2.useCallback)((bounds) => {
      setContext((context22) => __spreadProps2(__spreadValues2({}, context22), {
        bounds
      }));
    }, []);
    return /* @__PURE__ */ (0, import_react2.createElement)(TLContext.Provider, {
      value: context2
    }, /* @__PURE__ */ (0, import_react2.createElement)(Canvas, {
      id,
      page,
      pageState,
      snapLines,
      users,
      userId,
      externalContainerRef: containerRef,
      hideBounds,
      hideIndicators,
      hideHandles,
      hideCloneHandles,
      hideBindingHandles,
      hideRotateHandle: hideRotateHandles,
      hideResizeHandles,
      onBoundsChange,
      meta
    }));
  }
  var HTMLContainer = (0, import_react48.memo)((0, import_react48.forwardRef)(function HTMLContainer2(_a, ref) {
    var _b = _a, { children } = _b, rest = __objRest2(_b, ["children"]);
    return /* @__PURE__ */ (0, import_react48.createElement)("div", __spreadValues2({
      ref,
      className: "tl-positioned-div"
    }, rest), children);
  }));
  var TLShapeUtil = class {
    constructor() {
      this.refMap = new Map();
      this.boundsCache = new WeakMap();
      this.showCloneHandles = false;
      this.hideBounds = false;
      this.isStateful = false;
      this.shouldRender = (prev, next) => true;
      this.getRef = (shape) => {
        if (!this.refMap.has(shape.id)) {
          this.refMap.set(shape.id, (0, import_react49.createRef)());
        }
        return this.refMap.get(shape.id);
      };
      this.hitTestBounds = (shape, bounds) => {
        const shapeBounds = this.getBounds(shape);
        if (!shape.rotation) {
          return utils_default.boundsContain(bounds, shapeBounds) || utils_default.boundsContain(shapeBounds, bounds) || utils_default.boundsCollide(shapeBounds, bounds);
        }
        const corners = utils_default.getRotatedCorners(shapeBounds, shape.rotation);
        return corners.every((point) => utils_default.pointInBounds(point, bounds)) || Q(corners, bounds).length > 0;
      };
      this.getRotatedBounds = (shape) => {
        return utils_default.getBoundsFromPoints(utils_default.getRotatedCorners(this.getBounds(shape), shape.rotation));
      };
    }
  };
  TLShapeUtil.Component = (component) => {
    return (0, import_react49.forwardRef)(component);
  };
  TLShapeUtil.Indicator = (component) => component;

  // src/state/state.ts
  var React3 = __toModule(require_react());

  // node_modules/@tldraw/vec/dist/module.js
  var $a8e101027d325e52$export$e947a0f742cf021e = class {
    static clamp(n3, min, max) {
      return Math.max(min, typeof max !== "undefined" ? Math.min(n3, max) : n3);
    }
    static clampV(A2, min, max) {
      return A2.map((n3) => max ? $a8e101027d325e52$export$e947a0f742cf021e.clamp(n3, min, max) : $a8e101027d325e52$export$e947a0f742cf021e.clamp(n3, min));
    }
    static cross(x3, y2, z) {
      return (y2[0] - x3[0]) * (z[1] - x3[1]) - (z[0] - x3[0]) * (y2[1] - x3[1]);
    }
  };
  $a8e101027d325e52$export$e947a0f742cf021e.neg = (A2) => {
    return [
      -A2[0],
      -A2[1]
    ];
  };
  $a8e101027d325e52$export$e947a0f742cf021e.add = (A2, B3) => {
    return [
      A2[0] + B3[0],
      A2[1] + B3[1]
    ];
  };
  $a8e101027d325e52$export$e947a0f742cf021e.addScalar = (A2, n3) => {
    return [
      A2[0] + n3,
      A2[1] + n3
    ];
  };
  $a8e101027d325e52$export$e947a0f742cf021e.sub = (A2, B3) => {
    return [
      A2[0] - B3[0],
      A2[1] - B3[1]
    ];
  };
  $a8e101027d325e52$export$e947a0f742cf021e.subScalar = (A2, n3) => {
    return [
      A2[0] - n3,
      A2[1] - n3
    ];
  };
  $a8e101027d325e52$export$e947a0f742cf021e.vec = (A2, B3) => {
    return [
      B3[0] - A2[0],
      B3[1] - A2[1]
    ];
  };
  $a8e101027d325e52$export$e947a0f742cf021e.mul = (A2, n3) => {
    return [
      A2[0] * n3,
      A2[1] * n3
    ];
  };
  $a8e101027d325e52$export$e947a0f742cf021e.mulV = (A2, B3) => {
    return [
      A2[0] * B3[0],
      A2[1] * B3[1]
    ];
  };
  $a8e101027d325e52$export$e947a0f742cf021e.div = (A2, n3) => {
    return [
      A2[0] / n3,
      A2[1] / n3
    ];
  };
  $a8e101027d325e52$export$e947a0f742cf021e.divV = (A2, B3) => {
    return [
      A2[0] / B3[0],
      A2[1] / B3[1]
    ];
  };
  $a8e101027d325e52$export$e947a0f742cf021e.per = (A2) => {
    return [
      A2[1],
      -A2[0]
    ];
  };
  $a8e101027d325e52$export$e947a0f742cf021e.dpr = (A2, B3) => {
    return A2[0] * B3[0] + A2[1] * B3[1];
  };
  $a8e101027d325e52$export$e947a0f742cf021e.cpr = (A2, B3) => {
    return A2[0] * B3[1] - B3[0] * A2[1];
  };
  $a8e101027d325e52$export$e947a0f742cf021e.len2 = (A2) => {
    return A2[0] * A2[0] + A2[1] * A2[1];
  };
  $a8e101027d325e52$export$e947a0f742cf021e.len = (A2) => {
    return Math.hypot(A2[0], A2[1]);
  };
  $a8e101027d325e52$export$e947a0f742cf021e.pry = (A2, B3) => {
    return $a8e101027d325e52$export$e947a0f742cf021e.dpr(A2, B3) / $a8e101027d325e52$export$e947a0f742cf021e.len(B3);
  };
  $a8e101027d325e52$export$e947a0f742cf021e.uni = (A2) => {
    return $a8e101027d325e52$export$e947a0f742cf021e.div(A2, $a8e101027d325e52$export$e947a0f742cf021e.len(A2));
  };
  $a8e101027d325e52$export$e947a0f742cf021e.normalize = (A2) => {
    return $a8e101027d325e52$export$e947a0f742cf021e.uni(A2);
  };
  $a8e101027d325e52$export$e947a0f742cf021e.tangent = (A2, B3) => {
    return $a8e101027d325e52$export$e947a0f742cf021e.uni($a8e101027d325e52$export$e947a0f742cf021e.sub(A2, B3));
  };
  $a8e101027d325e52$export$e947a0f742cf021e.dist2 = (A2, B3) => {
    return $a8e101027d325e52$export$e947a0f742cf021e.len2($a8e101027d325e52$export$e947a0f742cf021e.sub(A2, B3));
  };
  $a8e101027d325e52$export$e947a0f742cf021e.dist = (A2, B3) => {
    return Math.hypot(A2[1] - B3[1], A2[0] - B3[0]);
  };
  $a8e101027d325e52$export$e947a0f742cf021e.fastDist = (A2, B3) => {
    const V2 = [
      B3[0] - A2[0],
      B3[1] - A2[1]
    ];
    const aV = [
      Math.abs(V2[0]),
      Math.abs(V2[1])
    ];
    let r4 = 1 / Math.max(aV[0], aV[1]);
    r4 = r4 * (1.29289 - (aV[0] + aV[1]) * r4 * 0.29289);
    return [
      V2[0] * r4,
      V2[1] * r4
    ];
  };
  $a8e101027d325e52$export$e947a0f742cf021e.ang = (A2, B3) => {
    return Math.atan2($a8e101027d325e52$export$e947a0f742cf021e.cpr(A2, B3), $a8e101027d325e52$export$e947a0f742cf021e.dpr(A2, B3));
  };
  $a8e101027d325e52$export$e947a0f742cf021e.angle = (A2, B3) => {
    return Math.atan2(B3[1] - A2[1], B3[0] - A2[0]);
  };
  $a8e101027d325e52$export$e947a0f742cf021e.med = (A2, B3) => {
    return $a8e101027d325e52$export$e947a0f742cf021e.mul($a8e101027d325e52$export$e947a0f742cf021e.add(A2, B3), 0.5);
  };
  $a8e101027d325e52$export$e947a0f742cf021e.rot = (A2, r4 = 0) => {
    return [
      A2[0] * Math.cos(r4) - A2[1] * Math.sin(r4),
      A2[0] * Math.sin(r4) + A2[1] * Math.cos(r4)
    ];
  };
  $a8e101027d325e52$export$e947a0f742cf021e.rotWith = (A2, C2, r4 = 0) => {
    if (r4 === 0)
      return A2;
    const s = Math.sin(r4);
    const c = Math.cos(r4);
    const px = A2[0] - C2[0];
    const py = A2[1] - C2[1];
    const nx = px * c - py * s;
    const ny = px * s + py * c;
    return [
      nx + C2[0],
      ny + C2[1]
    ];
  };
  $a8e101027d325e52$export$e947a0f742cf021e.isEqual = (A2, B3) => {
    return A2[0] === B3[0] && A2[1] === B3[1];
  };
  $a8e101027d325e52$export$e947a0f742cf021e.lrp = (A2, B3, t6) => {
    return $a8e101027d325e52$export$e947a0f742cf021e.add(A2, $a8e101027d325e52$export$e947a0f742cf021e.mul($a8e101027d325e52$export$e947a0f742cf021e.sub(B3, A2), t6));
  };
  $a8e101027d325e52$export$e947a0f742cf021e.int = (A2, B3, from, to, s = 1) => {
    const t6 = ($a8e101027d325e52$export$e947a0f742cf021e.clamp(from, to) - from) / (to - from);
    return $a8e101027d325e52$export$e947a0f742cf021e.add($a8e101027d325e52$export$e947a0f742cf021e.mul(A2, 1 - t6), $a8e101027d325e52$export$e947a0f742cf021e.mul(B3, s));
  };
  $a8e101027d325e52$export$e947a0f742cf021e.ang3 = (p1, pc, p22) => {
    const v1 = $a8e101027d325e52$export$e947a0f742cf021e.vec(pc, p1);
    const v2 = $a8e101027d325e52$export$e947a0f742cf021e.vec(pc, p22);
    return $a8e101027d325e52$export$e947a0f742cf021e.ang(v1, v2);
  };
  $a8e101027d325e52$export$e947a0f742cf021e.abs = (A2) => {
    return [
      Math.abs(A2[0]),
      Math.abs(A2[1])
    ];
  };
  $a8e101027d325e52$export$e947a0f742cf021e.rescale = (a3, n3) => {
    const l5 = $a8e101027d325e52$export$e947a0f742cf021e.len(a3);
    return [
      n3 * a3[0] / l5,
      n3 * a3[1] / l5
    ];
  };
  $a8e101027d325e52$export$e947a0f742cf021e.isLeft = (p1, pc, p22) => {
    return (pc[0] - p1[0]) * (p22[1] - p1[1]) - (p22[0] - p1[0]) * (pc[1] - p1[1]);
  };
  $a8e101027d325e52$export$e947a0f742cf021e.clockwise = (p1, pc, p22) => {
    return $a8e101027d325e52$export$e947a0f742cf021e.isLeft(p1, pc, p22) > 0;
  };
  $a8e101027d325e52$export$e947a0f742cf021e.round = (a3, d3 = 2) => {
    return a3.map((v2) => +v2.toFixed(d3));
  };
  $a8e101027d325e52$export$e947a0f742cf021e.nearestPointOnLineThroughPoint = (A2, u3, P2) => {
    return $a8e101027d325e52$export$e947a0f742cf021e.add(A2, $a8e101027d325e52$export$e947a0f742cf021e.mul(u3, $a8e101027d325e52$export$e947a0f742cf021e.pry($a8e101027d325e52$export$e947a0f742cf021e.sub(P2, A2), u3)));
  };
  $a8e101027d325e52$export$e947a0f742cf021e.distanceToLineThroughPoint = (A2, u3, P2) => {
    return $a8e101027d325e52$export$e947a0f742cf021e.dist(P2, $a8e101027d325e52$export$e947a0f742cf021e.nearestPointOnLineThroughPoint(A2, u3, P2));
  };
  $a8e101027d325e52$export$e947a0f742cf021e.nearestPointOnLineSegment = (A2, B3, P2, clamp2 = true) => {
    const u3 = $a8e101027d325e52$export$e947a0f742cf021e.uni($a8e101027d325e52$export$e947a0f742cf021e.sub(B3, A2));
    const C2 = $a8e101027d325e52$export$e947a0f742cf021e.add(A2, $a8e101027d325e52$export$e947a0f742cf021e.mul(u3, $a8e101027d325e52$export$e947a0f742cf021e.pry($a8e101027d325e52$export$e947a0f742cf021e.sub(P2, A2), u3)));
    if (clamp2) {
      if (C2[0] < Math.min(A2[0], B3[0]))
        return A2[0] < B3[0] ? A2 : B3;
      if (C2[0] > Math.max(A2[0], B3[0]))
        return A2[0] > B3[0] ? A2 : B3;
      if (C2[1] < Math.min(A2[1], B3[1]))
        return A2[1] < B3[1] ? A2 : B3;
      if (C2[1] > Math.max(A2[1], B3[1]))
        return A2[1] > B3[1] ? A2 : B3;
    }
    return C2;
  };
  $a8e101027d325e52$export$e947a0f742cf021e.distanceToLineSegment = (A2, B3, P2, clamp2 = true) => {
    return $a8e101027d325e52$export$e947a0f742cf021e.dist(P2, $a8e101027d325e52$export$e947a0f742cf021e.nearestPointOnLineSegment(A2, B3, P2, clamp2));
  };
  $a8e101027d325e52$export$e947a0f742cf021e.nudge = (A2, B3, d3) => {
    return $a8e101027d325e52$export$e947a0f742cf021e.add(A2, $a8e101027d325e52$export$e947a0f742cf021e.mul($a8e101027d325e52$export$e947a0f742cf021e.uni($a8e101027d325e52$export$e947a0f742cf021e.sub(B3, A2)), d3));
  };
  $a8e101027d325e52$export$e947a0f742cf021e.nudgeAtAngle = (A2, a3, d3) => {
    return [
      Math.cos(a3) * d3 + A2[0],
      Math.sin(a3) * d3 + A2[1]
    ];
  };
  $a8e101027d325e52$export$e947a0f742cf021e.toPrecision = (a3, n3 = 4) => {
    return [
      +a3[0].toPrecision(n3),
      +a3[1].toPrecision(n3)
    ];
  };
  $a8e101027d325e52$export$e947a0f742cf021e.pointsBetween = (A2, B3, steps = 6) => {
    return Array.from(Array(steps)).map((_2, i2) => {
      const t6 = i2 / (steps - 1);
      const k = Math.min(1, 0.5 + Math.abs(0.5 - t6));
      return [
        ...$a8e101027d325e52$export$e947a0f742cf021e.lrp(A2, B3, t6),
        k
      ];
    });
  };

  // node_modules/rko/dist/esm/index.js
  var import_react50 = __toModule(require_react());
  var __defProp3 = Object.defineProperty;
  var __defProps3 = Object.defineProperties;
  var __getOwnPropDescs3 = Object.getOwnPropertyDescriptors;
  var __getOwnPropSymbols3 = Object.getOwnPropertySymbols;
  var __hasOwnProp3 = Object.prototype.hasOwnProperty;
  var __propIsEnum3 = Object.prototype.propertyIsEnumerable;
  var __defNormalProp3 = (obj, key, value) => key in obj ? __defProp3(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues3 = (a3, b4) => {
    for (var prop in b4 || (b4 = {}))
      if (__hasOwnProp3.call(b4, prop))
        __defNormalProp3(a3, prop, b4[prop]);
    if (__getOwnPropSymbols3)
      for (var prop of __getOwnPropSymbols3(b4)) {
        if (__propIsEnum3.call(b4, prop))
          __defNormalProp3(a3, prop, b4[prop]);
      }
    return a3;
  };
  var __spreadProps3 = (a3, b4) => __defProps3(a3, __getOwnPropDescs3(b4));
  var __async = (__this, __arguments, generator) => {
    return new Promise((resolve, reject) => {
      var fulfilled = (value) => {
        try {
          step(generator.next(value));
        } catch (e8) {
          reject(e8);
        }
      };
      var rejected = (value) => {
        try {
          step(generator.throw(value));
        } catch (e8) {
          reject(e8);
        }
      };
      var step = (x3) => x3.done ? resolve(x3.value) : Promise.resolve(x3.value).then(fulfilled, rejected);
      step((generator = generator.apply(__this, __arguments)).next());
    });
  };
  function create(createState) {
    let state;
    const listeners = new Set();
    const setState = (partial, replace) => {
      const nextState = typeof partial === "function" ? partial(state) : partial;
      if (nextState !== state) {
        const previousState = state;
        state = replace ? nextState : Object.assign({}, state, nextState);
        listeners.forEach((listener) => listener(state, previousState));
      }
    };
    const getState = () => state;
    const subscribeWithSelector = (listener, selector = getState, equalityFn = Object.is) => {
      let currentSlice = selector(state);
      function listenerToAdd() {
        const nextSlice = selector(state);
        if (!equalityFn(currentSlice, nextSlice)) {
          const previousSlice = currentSlice;
          listener(currentSlice = nextSlice, previousSlice);
        }
      }
      listeners.add(listenerToAdd);
      return () => listeners.delete(listenerToAdd);
    };
    const subscribe = (listener, selector, equalityFn) => {
      if (selector || equalityFn) {
        return subscribeWithSelector(listener, selector, equalityFn);
      }
      listeners.add(listener);
      return () => listeners.delete(listener);
    };
    const destroy = () => listeners.clear();
    const api = { setState, getState, subscribe, destroy };
    state = createState(setState, getState, api);
    return api;
  }
  function create$1(createState) {
    let state;
    const listeners = new Set();
    const setState = (partial, replace) => {
      const nextState = typeof partial === "function" ? partial(state) : partial;
      if (nextState !== state) {
        const previousState = state;
        state = replace ? nextState : Object.assign({}, state, nextState);
        listeners.forEach((listener) => listener(state, previousState));
      }
    };
    const getState = () => state;
    const subscribeWithSelector = (listener, selector = getState, equalityFn = Object.is) => {
      let currentSlice = selector(state);
      function listenerToAdd() {
        const nextSlice = selector(state);
        if (!equalityFn(currentSlice, nextSlice)) {
          const previousSlice = currentSlice;
          listener(currentSlice = nextSlice, previousSlice);
        }
      }
      listeners.add(listenerToAdd);
      return () => listeners.delete(listenerToAdd);
    };
    const subscribe = (listener, selector, equalityFn) => {
      if (selector || equalityFn) {
        return subscribeWithSelector(listener, selector, equalityFn);
      }
      listeners.add(listener);
      return () => listeners.delete(listener);
    };
    const destroy = () => listeners.clear();
    const api = { setState, getState, subscribe, destroy };
    state = createState(setState, getState, api);
    return api;
  }
  var isSSR = typeof window === "undefined" || !window.navigator || /ServerSideRendering|^Deno\//.test(window.navigator.userAgent);
  var useIsomorphicLayoutEffect = isSSR ? import_react50.useEffect : import_react50.useLayoutEffect;
  function create2(createState) {
    const api = typeof createState === "function" ? create$1(createState) : createState;
    const useStore = (selector = api.getState, equalityFn = Object.is) => {
      const [, forceUpdate] = (0, import_react50.useReducer)((c) => c + 1, 0);
      const state = api.getState();
      const stateRef = (0, import_react50.useRef)(state);
      const selectorRef = (0, import_react50.useRef)(selector);
      const equalityFnRef = (0, import_react50.useRef)(equalityFn);
      const erroredRef = (0, import_react50.useRef)(false);
      const currentSliceRef = (0, import_react50.useRef)();
      if (currentSliceRef.current === void 0) {
        currentSliceRef.current = selector(state);
      }
      let newStateSlice;
      let hasNewStateSlice = false;
      if (stateRef.current !== state || selectorRef.current !== selector || equalityFnRef.current !== equalityFn || erroredRef.current) {
        newStateSlice = selector(state);
        hasNewStateSlice = !equalityFn(currentSliceRef.current, newStateSlice);
      }
      useIsomorphicLayoutEffect(() => {
        if (hasNewStateSlice) {
          currentSliceRef.current = newStateSlice;
        }
        stateRef.current = state;
        selectorRef.current = selector;
        equalityFnRef.current = equalityFn;
        erroredRef.current = false;
      });
      const stateBeforeSubscriptionRef = (0, import_react50.useRef)(state);
      useIsomorphicLayoutEffect(() => {
        const listener = () => {
          try {
            const nextState = api.getState();
            const nextStateSlice = selectorRef.current(nextState);
            if (!equalityFnRef.current(currentSliceRef.current, nextStateSlice)) {
              stateRef.current = nextState;
              currentSliceRef.current = nextStateSlice;
              forceUpdate();
            }
          } catch (error) {
            erroredRef.current = true;
            forceUpdate();
          }
        };
        const unsubscribe = api.subscribe(listener);
        if (api.getState() !== stateBeforeSubscriptionRef.current) {
          listener();
        }
        return unsubscribe;
      }, []);
      return hasNewStateSlice ? newStateSlice : currentSliceRef.current;
    };
    Object.assign(useStore, api);
    useStore[Symbol.iterator] = function() {
      console.warn("[useStore, api] = create() is deprecated and will be removed in v4");
      const items = [useStore, api];
      return {
        next() {
          const done = items.length <= 0;
          return { value: items.shift(), done };
        }
      };
    };
    return useStore;
  }
  function idbReady() {
    const isSafari = !navigator.userAgentData && /Safari\//.test(navigator.userAgent) && !/Chrom(e|ium)\//.test(navigator.userAgent);
    if (!isSafari || !indexedDB.databases)
      return Promise.resolve();
    let intervalId;
    return new Promise((resolve) => {
      const tryIdb = () => indexedDB.databases().finally(resolve);
      intervalId = setInterval(tryIdb, 100);
      tryIdb();
    }).finally(() => clearInterval(intervalId));
  }
  var esm_default = idbReady;
  function promisifyRequest(request) {
    return new Promise((resolve, reject) => {
      request.oncomplete = request.onsuccess = () => resolve(request.result);
      request.onabort = request.onerror = () => reject(request.error);
    });
  }
  function createStore(dbName, storeName) {
    const dbp = esm_default().then(() => {
      const request = indexedDB.open(dbName);
      request.onupgradeneeded = () => request.result.createObjectStore(storeName);
      return promisifyRequest(request);
    });
    return (txMode, callback) => dbp.then((db) => callback(db.transaction(storeName, txMode).objectStore(storeName)));
  }
  var defaultGetStoreFunc;
  function defaultGetStore() {
    if (!defaultGetStoreFunc) {
      defaultGetStoreFunc = createStore("keyval-store", "keyval");
    }
    return defaultGetStoreFunc;
  }
  function get(key, customStore = defaultGetStore()) {
    return customStore("readonly", (store) => promisifyRequest(store.get(key)));
  }
  function set(key, value, customStore = defaultGetStore()) {
    return customStore("readwrite", (store) => {
      store.put(value, key);
      return promisifyRequest(store.transaction);
    });
  }
  function deepCopy(target) {
    if (target === null) {
      return target;
    }
    if (target instanceof Date) {
      return new Date(target.getTime());
    }
    if (typeof target === "object") {
      if (typeof target[Symbol.iterator] === "function") {
        const cp = [];
        if (target.length > 0) {
          for (const arrayMember of target) {
            cp.push(deepCopy(arrayMember));
          }
        }
        return cp;
      } else {
        const targetKeys = Object.keys(target);
        const cp = {};
        if (targetKeys.length > 0) {
          for (const key of targetKeys) {
            cp[key] = deepCopy(target[key]);
          }
        }
        return cp;
      }
    }
    return target;
  }
  function merge(target, patch) {
    const result = __spreadValues3({}, target);
    const entries = Object.entries(patch);
    for (const [key, value] of entries)
      result[key] = value === Object(value) && !Array.isArray(value) ? merge(result[key], value) : value;
    return result;
  }
  var StateManager = class {
    constructor(initialState3, id, version, update) {
      this.pointer = -1;
      this._status = "loading";
      this.stack = [];
      this.persist = () => {
        if (this._idbId) {
          return set(this._idbId, this._state);
        }
      };
      this.applyPatch = (patch, id2) => {
        const prev = this._state;
        const next = merge(this._state, patch);
        const final = this.cleanup(next, prev, patch, id2);
        this.onStateWillChange(final, id2);
        this._state = final;
        this.store.setState(this._state, true);
        this.onStateDidChange(this._state, id2);
        return this;
      };
      this.onReady = () => {
      };
      this.cleanup = (nextState, prevState, patch, id2) => nextState;
      this.onStateWillChange = (state, id2) => {
      };
      this.onStateDidChange = (state, id2) => {
      };
      this.patchState = (patch, id2) => {
        this.applyPatch(patch, id2 ? "patch:" + id2 : "patch");
        return this;
      };
      this.replaceState = (state, id2) => {
        const final = this.cleanup(state, this._state, state, id2 ? "replace:" + id2 : "replace");
        this.onStateWillChange(final, id2 ? "replace:" + id2 : "replace");
        this._state = final;
        this.store.setState(this._state, true);
        this.onStateDidChange(this._state, id2 ? "replace:" + id2 : "replace");
        return this;
      };
      this.setState = (command, id2 = command.id) => {
        if (this.pointer < this.stack.length - 1) {
          this.stack = this.stack.slice(0, this.pointer + 1);
        }
        this.stack.push(__spreadProps3(__spreadValues3({}, command), { id: id2 }));
        this.pointer = this.stack.length - 1;
        this.applyPatch(command.after, id2 ? "command:" + id2 : "command");
        this.persist();
        return this;
      };
      this.reset = () => {
        this.onStateWillChange(this.initialState, "reset");
        this._state = this.initialState;
        this.store.setState(this._state, true);
        this.resetHistory();
        this.persist();
        this.onStateDidChange(this._state, "reset");
        return this;
      };
      this.replaceHistory = (history, pointer = history.length - 1) => {
        this.stack = history;
        this.pointer = pointer;
        return this;
      };
      this.resetHistory = () => {
        this.stack = [];
        this.pointer = -1;
        return this;
      };
      this.undo = () => {
        if (!this.canUndo)
          return this;
        const command = this.stack[this.pointer];
        this.pointer--;
        this.applyPatch(command.before, command.id ? `undo:${command.id}` : "undo");
        this.persist();
        return this;
      };
      this.redo = () => {
        if (!this.canRedo)
          return this;
        this.pointer++;
        const command = this.stack[this.pointer];
        this.applyPatch(command.after, command.id ? `redo:${command.id}` : "redo");
        this.persist();
        return this;
      };
      this.setSnapshot = () => {
        this._snapshot = __spreadValues3({}, this._state);
        return this;
      };
      this.forceUpdate = () => {
        this.store.setState(this._state, true);
      };
      this._idbId = id;
      this._state = deepCopy(initialState3);
      this._snapshot = deepCopy(initialState3);
      this.initialState = deepCopy(initialState3);
      this.store = create(() => this._state);
      this.useStore = create2(this.store);
      if (this._idbId) {
        get(this._idbId).then((saved) => __async(this, null, function* () {
          if (saved) {
            let next = saved;
            if (version) {
              let savedVersion = yield get(id + "_version");
              if (savedVersion && savedVersion < version) {
                next = update ? update(saved, initialState3, savedVersion) : initialState3;
              }
            }
            yield set(id + "_version", version || -1);
            this._state = deepCopy(next);
            this._snapshot = deepCopy(next);
            this.store.setState(this._state, true);
          } else {
            yield set(id + "_version", version || -1);
          }
          this._status = "ready";
          this.onReady();
        }));
      } else {
        new Promise((resolve) => resolve()).then(() => {
          this._status = "ready";
          this.onReady();
        });
      }
    }
    get canUndo() {
      return this.pointer > -1;
    }
    get canRedo() {
      return this.pointer < this.stack.length - 1;
    }
    get state() {
      return this._state;
    }
    get status() {
      return this._status;
    }
    get snapshot() {
      return this._snapshot;
    }
  };

  // src/state/shapes/draw.tsx
  var React2 = __toModule(require_react());

  // node_modules/@tldraw/intersect/dist/module.js
  function $5ac09162840095d6$var$createIntersection(message, ...points) {
    const didIntersect = points.length > 0;
    return {
      didIntersect,
      message,
      points
    };
  }
  function $5ac09162840095d6$var$getRectangleSides(point, size, rotation = 0) {
    const center = [
      point[0] + size[0] / 2,
      point[1] + size[1] / 2
    ];
    const tl = $a8e101027d325e52$export$e947a0f742cf021e.rotWith(point, center, rotation);
    const tr = $a8e101027d325e52$export$e947a0f742cf021e.rotWith($a8e101027d325e52$export$e947a0f742cf021e.add(point, [
      size[0],
      0
    ]), center, rotation);
    const br = $a8e101027d325e52$export$e947a0f742cf021e.rotWith($a8e101027d325e52$export$e947a0f742cf021e.add(point, size), center, rotation);
    const bl = $a8e101027d325e52$export$e947a0f742cf021e.rotWith($a8e101027d325e52$export$e947a0f742cf021e.add(point, [
      0,
      size[1]
    ]), center, rotation);
    return [
      [
        "top",
        [
          tl,
          tr
        ]
      ],
      [
        "right",
        [
          tr,
          br
        ]
      ],
      [
        "bottom",
        [
          br,
          bl
        ]
      ],
      [
        "left",
        [
          bl,
          tl
        ]
      ]
    ];
  }
  function $5ac09162840095d6$export$3a248ff64a609f03(a1, a22, b1, b22) {
    const AB = $a8e101027d325e52$export$e947a0f742cf021e.sub(a1, b1);
    const BV = $a8e101027d325e52$export$e947a0f742cf021e.sub(b22, b1);
    const AV = $a8e101027d325e52$export$e947a0f742cf021e.sub(a22, a1);
    const ua_t = BV[0] * AB[1] - BV[1] * AB[0];
    const ub_t = AV[0] * AB[1] - AV[1] * AB[0];
    const u_b = BV[1] * AV[0] - BV[0] * AV[1];
    if (ua_t === 0 || ub_t === 0)
      return $5ac09162840095d6$var$createIntersection("coincident");
    if (u_b === 0)
      return $5ac09162840095d6$var$createIntersection("parallel");
    if (u_b !== 0) {
      const ua = ua_t / u_b;
      const ub = ub_t / u_b;
      if (0 <= ua && ua <= 1 && 0 <= ub && ub <= 1)
        return $5ac09162840095d6$var$createIntersection("intersection", $a8e101027d325e52$export$e947a0f742cf021e.add(a1, $a8e101027d325e52$export$e947a0f742cf021e.mul(AV, ua)));
    }
    return $5ac09162840095d6$var$createIntersection("no intersection");
  }
  function $5ac09162840095d6$export$e6fc4c4923324118(a1, a22, points) {
    const pts = [];
    for (let i2 = 1; i2 < points.length; i2++) {
      const int = $5ac09162840095d6$export$3a248ff64a609f03(a1, a22, points[i2 - 1], points[i2]);
      if (int)
        pts.push(...int.points);
    }
    if (pts.length === 0)
      return $5ac09162840095d6$var$createIntersection("no intersection");
    return $5ac09162840095d6$var$createIntersection("intersection", ...points);
  }
  function $5ac09162840095d6$export$83be3175b6937b40(point, size, a1, a22) {
    const sideIntersections = $5ac09162840095d6$var$getRectangleSides(point, size).reduce((acc, [message, [b1, b22]]) => {
      const intersection = $5ac09162840095d6$export$3a248ff64a609f03(a1, a22, b1, b22);
      if (intersection)
        acc.push($5ac09162840095d6$var$createIntersection(message, ...intersection.points));
      return acc;
    }, []);
    return sideIntersections.filter((int) => int.didIntersect);
  }
  function $5ac09162840095d6$export$dc6b6a0b9522f0d4(point1, size1, point2, size2) {
    const sideIntersections = $5ac09162840095d6$var$getRectangleSides(point1, size1).reduce((acc, [message, [a1, a22]]) => {
      const intersections = $5ac09162840095d6$export$83be3175b6937b40(point2, size2, a1, a22);
      acc.push(...intersections.map((int) => $5ac09162840095d6$var$createIntersection(`${message} ${int.message}`, ...int.points)));
      return acc;
    }, []);
    return sideIntersections.filter((int) => int.didIntersect);
  }
  function $5ac09162840095d6$export$ca9f8bb922670483(point, size, points) {
    const sideIntersections = $5ac09162840095d6$var$getRectangleSides(point, size).reduce((acc, [message, [a1, a22]]) => {
      const intersection = $5ac09162840095d6$export$e6fc4c4923324118(a1, a22, points);
      if (intersection.didIntersect)
        acc.push($5ac09162840095d6$var$createIntersection(message, ...intersection.points));
      return acc;
    }, []);
    return sideIntersections.filter((int) => int.didIntersect);
  }
  function $5ac09162840095d6$export$d137a39b1cd79230(bounds1, bounds2) {
    return $5ac09162840095d6$export$dc6b6a0b9522f0d4([
      bounds1.minX,
      bounds1.minY
    ], [
      bounds1.width,
      bounds1.height
    ], [
      bounds2.minX,
      bounds2.minY
    ], [
      bounds2.width,
      bounds2.height
    ]);
  }
  function $5ac09162840095d6$export$87aca63d0856a2c6(bounds, points) {
    return $5ac09162840095d6$export$850cb6fb2fd493c0(points, bounds);
  }
  function $5ac09162840095d6$export$850cb6fb2fd493c0(points, bounds) {
    return $5ac09162840095d6$export$ca9f8bb922670483([
      bounds.minX,
      bounds.minY
    ], [
      bounds.width,
      bounds.height
    ], points);
  }

  // node_modules/perfect-freehand/dist/esm/index.mjs
  function $(e8, t6, u3, x3 = (h4) => h4) {
    return e8 * x3(0.5 - t6 * (0.5 - u3));
  }
  function se(e8) {
    return [-e8[0], -e8[1]];
  }
  function l2(e8, t6) {
    return [e8[0] + t6[0], e8[1] + t6[1]];
  }
  function a(e8, t6) {
    return [e8[0] - t6[0], e8[1] - t6[1]];
  }
  function b(e8, t6) {
    return [e8[0] * t6, e8[1] * t6];
  }
  function he(e8, t6) {
    return [e8[0] / t6, e8[1] / t6];
  }
  function R(e8) {
    return [e8[1], -e8[0]];
  }
  function B2(e8, t6) {
    return e8[0] * t6[0] + e8[1] * t6[1];
  }
  function ue(e8, t6) {
    return e8[0] === t6[0] && e8[1] === t6[1];
  }
  function ge(e8) {
    return Math.hypot(e8[0], e8[1]);
  }
  function de(e8) {
    return e8[0] * e8[0] + e8[1] * e8[1];
  }
  function A(e8, t6) {
    return de(a(e8, t6));
  }
  function G(e8) {
    return he(e8, ge(e8));
  }
  function ie(e8, t6) {
    return Math.hypot(e8[1] - t6[1], e8[0] - t6[0]);
  }
  function L(e8, t6, u3) {
    let x3 = Math.sin(u3), h4 = Math.cos(u3), y2 = e8[0] - t6[0], n3 = e8[1] - t6[1], f3 = y2 * h4 - n3 * x3, d3 = y2 * x3 + n3 * h4;
    return [f3 + t6[0], d3 + t6[1]];
  }
  function K(e8, t6, u3) {
    return l2(e8, b(a(t6, e8), u3));
  }
  function ee(e8, t6, u3) {
    return l2(e8, b(t6, u3));
  }
  var { min: C, PI: xe } = Math;
  var pe = 0.275;
  var V = xe + 1e-4;
  function ce(e8, t6 = {}) {
    let { size: u3 = 16, smoothing: x3 = 0.5, thinning: h4 = 0.5, simulatePressure: y2 = true, easing: n3 = (r4) => r4, start: f3 = {}, end: d3 = {}, last: D2 = false } = t6, { cap: S3 = true, easing: j = (r4) => r4 * (2 - r4) } = f3, { cap: q = true, easing: c = (r4) => --r4 * r4 * r4 + 1 } = d3;
    if (e8.length === 0 || u3 <= 0)
      return [];
    let p3 = e8[e8.length - 1].runningLength, g2 = f3.taper === false ? 0 : f3.taper === true ? Math.max(u3, p3) : f3.taper, T2 = d3.taper === false ? 0 : d3.taper === true ? Math.max(u3, p3) : d3.taper, te = Math.pow(u3 * x3, 2), _2 = [], M2 = [], H = e8.slice(0, 10).reduce((r4, i2) => {
      let o5 = i2.pressure;
      if (y2) {
        let s = C(1, i2.distance / u3), W = C(1, 1 - s);
        o5 = C(1, r4 + (W - r4) * (s * pe));
      }
      return (r4 + o5) / 2;
    }, e8[0].pressure), m4 = $(u3, h4, e8[e8.length - 1].pressure, n3), U, X = e8[0].vector, z = e8[0].point, F = z, O = z, E2 = F, J = false;
    for (let r4 = 0; r4 < e8.length; r4++) {
      let { pressure: i2 } = e8[r4], { point: o5, vector: s, distance: W, runningLength: I2 } = e8[r4];
      if (r4 < e8.length - 1 && p3 - I2 < 3)
        continue;
      if (h4) {
        if (y2) {
          let v2 = C(1, W / u3), Z = C(1, 1 - v2);
          i2 = C(1, H + (Z - H) * (v2 * pe));
        }
        m4 = $(u3, h4, i2, n3);
      } else
        m4 = u3 / 2;
      U === void 0 && (U = m4);
      let le = I2 < g2 ? j(I2 / g2) : 1, fe = p3 - I2 < T2 ? c((p3 - I2) / T2) : 1;
      m4 = Math.max(0.01, m4 * Math.min(le, fe));
      let re = (r4 < e8.length - 1 ? e8[r4 + 1] : e8[r4]).vector, Y = r4 < e8.length - 1 ? B2(s, re) : 1, be = B2(s, X) < 0 && !J, ne = Y !== null && Y < 0;
      if (be || ne) {
        let v2 = b(R(X), m4);
        for (let Z = 1 / 13, w3 = 0; w3 <= 1; w3 += Z)
          O = L(a(o5, v2), o5, V * w3), _2.push(O), E2 = L(l2(o5, v2), o5, V * -w3), M2.push(E2);
        z = O, F = E2, ne && (J = true);
        continue;
      }
      if (J = false, r4 === e8.length - 1) {
        let v2 = b(R(s), m4);
        _2.push(a(o5, v2)), M2.push(l2(o5, v2));
        continue;
      }
      let oe = b(R(K(re, s, Y)), m4);
      O = a(o5, oe), (r4 <= 1 || A(z, O) > te) && (_2.push(O), z = O), E2 = l2(o5, oe), (r4 <= 1 || A(F, E2) > te) && (M2.push(E2), F = E2), H = i2, X = s;
    }
    let P2 = e8[0].point.slice(0, 2), k = e8.length > 1 ? e8[e8.length - 1].point.slice(0, 2) : l2(e8[0].point, [1, 1]), Q2 = [], N = [];
    if (e8.length === 1) {
      if (!(g2 || T2) || D2) {
        let r4 = ee(P2, G(R(a(P2, k))), -(U || m4)), i2 = [];
        for (let o5 = 1 / 13, s = o5; s <= 1; s += o5)
          i2.push(L(r4, P2, V * 2 * s));
        return i2;
      }
    } else {
      if (!(g2 || T2 && e8.length === 1))
        if (S3)
          for (let i2 = 1 / 13, o5 = i2; o5 <= 1; o5 += i2) {
            let s = L(M2[0], P2, V * o5);
            Q2.push(s);
          }
        else {
          let i2 = a(_2[0], M2[0]), o5 = b(i2, 0.5), s = b(i2, 0.51);
          Q2.push(a(P2, o5), a(P2, s), l2(P2, s), l2(P2, o5));
        }
      let r4 = R(se(e8[e8.length - 1].vector));
      if (T2 || g2 && e8.length === 1)
        N.push(k);
      else if (q) {
        let i2 = ee(k, r4, m4);
        for (let o5 = 1 / 29, s = o5; s < 1; s += o5)
          N.push(L(i2, k, V * 3 * s));
      } else
        N.push(l2(k, b(r4, m4)), l2(k, b(r4, m4 * 0.99)), a(k, b(r4, m4 * 0.99)), a(k, b(r4, m4)));
    }
    return _2.concat(N, M2.reverse(), Q2);
  }
  function me(e8, t6 = {}) {
    var q;
    let { streamline: u3 = 0.5, size: x3 = 16, last: h4 = false } = t6;
    if (e8.length === 0)
      return [];
    let y2 = 0.15 + (1 - u3) * 0.85, n3 = Array.isArray(e8[0]) ? e8 : e8.map(({ x: c, y: p3, pressure: g2 = 0.5 }) => [c, p3, g2]);
    if (n3.length === 2) {
      let c = n3[1];
      n3 = n3.slice(0, -1);
      for (let p3 = 1; p3 < 5; p3++)
        n3.push(K(n3[0], c, p3 / 4));
    }
    n3.length === 1 && (n3 = [...n3, [...l2(n3[0], [1, 1]), ...n3[0].slice(2)]]);
    let f3 = [{ point: [n3[0][0], n3[0][1]], pressure: n3[0][2] >= 0 ? n3[0][2] : 0.25, vector: [1, 1], distance: 0, runningLength: 0 }], d3 = false, D2 = 0, S3 = f3[0], j = n3.length - 1;
    for (let c = 1; c < n3.length; c++) {
      let p3 = h4 && c === j ? n3[c].slice(0, 2) : K(S3.point, n3[c], y2);
      if (ue(S3.point, p3))
        continue;
      let g2 = ie(p3, S3.point);
      if (D2 += g2, c < j && !d3) {
        if (D2 < x3)
          continue;
        d3 = true;
      }
      S3 = { point: p3, pressure: n3[c][2] >= 0 ? n3[c][2] : 0.5, vector: G(a(S3.point, p3)), distance: g2, runningLength: D2 }, f3.push(S3);
    }
    return f3[0].vector = ((q = f3[1]) == null ? void 0 : q.vector) || [0, 0], f3;
  }
  function ae(e8, t6 = {}) {
    return ce(me(e8, t6), t6);
  }

  // src/state/easings.ts
  var EASINGS = {
    linear: (t6) => t6,
    easeInQuad: (t6) => t6 * t6,
    easeOutQuad: (t6) => t6 * (2 - t6),
    easeInOutQuad: (t6) => t6 < 0.5 ? 2 * t6 * t6 : -1 + (4 - 2 * t6) * t6,
    easeInCubic: (t6) => t6 * t6 * t6,
    easeOutCubic: (t6) => --t6 * t6 * t6 + 1,
    easeInOutCubic: (t6) => t6 < 0.5 ? 4 * t6 * t6 * t6 : (t6 - 1) * (2 * t6 - 2) * (2 * t6 - 2) + 1,
    easeInQuart: (t6) => t6 * t6 * t6 * t6,
    easeOutQuart: (t6) => 1 - --t6 * t6 * t6 * t6,
    easeInOutQuart: (t6) => t6 < 0.5 ? 8 * t6 * t6 * t6 * t6 : 1 - 8 * --t6 * t6 * t6 * t6,
    easeInQuint: (t6) => t6 * t6 * t6 * t6 * t6,
    easeOutQuint: (t6) => 1 + --t6 * t6 * t6 * t6 * t6,
    easeInOutQuint: (t6) => t6 < 0.5 ? 16 * t6 * t6 * t6 * t6 * t6 : 1 + 16 * --t6 * t6 * t6 * t6 * t6,
    easeInSine: (t6) => 1 - Math.cos(t6 * Math.PI / 2),
    easeOutSine: (t6) => Math.sin(t6 * Math.PI / 2),
    easeInOutSine: (t6) => -(Math.cos(Math.PI * t6) - 1) / 2,
    easeInExpo: (t6) => t6 <= 0 ? 0 : Math.pow(2, 10 * t6 - 10),
    easeOutExpo: (t6) => t6 >= 1 ? 1 : 1 - Math.pow(2, -10 * t6),
    easeInOutExpo: (t6) => t6 <= 0 ? 0 : t6 >= 1 ? 1 : t6 < 0.5 ? Math.pow(2, 20 * t6 - 10) / 2 : (2 - Math.pow(2, -20 * t6 + 10)) / 2
  };
  var EASING_STRINGS = {
    linear: `(t) => t`,
    easeInQuad: `(t) => t * t`,
    easeOutQuad: `(t) => t * (2 - t)`,
    easeInOutQuad: `(t) => (t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t)`,
    easeInCubic: `(t) => t * t * t`,
    easeOutCubic: `(t) => --t * t * t + 1`,
    easeInOutCubic: `(t) => t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1`,
    easeInQuart: `(t) => t * t * t * t`,
    easeOutQuart: `(t) => 1 - --t * t * t * t`,
    easeInOutQuart: `(t) => t < 0.5 ? 8 * t * t * t * t : 1 - 8 * --t * t * t * t`,
    easeInQuint: `(t) => t * t * t * t * t`,
    easeOutQuint: `(t) => 1 + --t * t * t * t * t`,
    easeInOutQuint: `(t) => t < 0.5 ? 16 * t * t * t * t * t : 1 + 16 * --t * t * t * t * t`,
    easeInSine: `(t) => 1 - Math.cos((t * Math.PI) / 2)`,
    easeOutSine: `(t) => Math.sin((t * Math.PI) / 2)`,
    easeInOutSine: `(t) => -(Math.cos(Math.PI * t) - 1) / 2`,
    easeInExpo: `(t) => (t <= 0 ? 0 : Math.pow(2, 10 * t - 10))`,
    easeOutExpo: `(t) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t))`,
    easeInOutExpo: `(t) =>
    t <= 0
      ? 0
      : t >= 1
      ? 1
      : t < 0.5
      ? Math.pow(2, 20 * t - 10) / 2
      : (2 - Math.pow(2, -20 * t + 10)) / 2`
  };

  // src/state/shapes/draw.tsx
  var DrawUtil = class extends TLShapeUtil {
    constructor() {
      super(...arguments);
      this.type = "draw";
      this.pointsBoundsCache = new WeakMap([]);
      this.rotatedCache = new WeakMap([]);
      this.strokeCache = new WeakMap([]);
      this.getShape = (props) => {
        return Utils.deepMerge({
          id: "id",
          type: "draw",
          name: "Draw",
          parentId: "page",
          childIndex: 1,
          point: [0, 0],
          points: [[0, 0, 0.5]],
          rotation: 0,
          isDone: false,
          style: {
            size: 8,
            strokeWidth: 0,
            thinning: 0.75,
            streamline: 0.5,
            smoothing: 0.5,
            easing: "linear",
            taperStart: 0,
            taperEnd: 0,
            capStart: true,
            capEnd: true,
            easingStart: "linear",
            easingEnd: "linear",
            isFilled: true,
            stroke: "black",
            fill: "black"
          }
        }, props);
      };
      this.Component = TLShapeUtil.Component(({ shape, events }, ref) => {
        var _a;
        const {
          style: {
            size,
            thinning,
            strokeWidth,
            streamline,
            smoothing,
            easing,
            taperStart,
            taperEnd,
            capStart,
            capEnd,
            easingEnd,
            easingStart,
            stroke,
            fill,
            isFilled
          },
          isDone
        } = shape;
        const simulatePressure = ((_a = shape.points[2]) == null ? void 0 : _a[2]) === 0.5;
        const outlinePoints = Utils.getFromCache(this.strokeCache, shape, () => ae(shape.points, {
          size,
          thinning,
          streamline,
          easing: EASINGS[easing],
          smoothing,
          start: {
            taper: taperStart,
            cap: capStart,
            easing: EASINGS[easingStart]
          },
          end: {
            taper: taperEnd,
            cap: capEnd,
            easing: EASINGS[easingEnd]
          },
          simulatePressure,
          last: isDone
        }));
        const drawPathData = getSvgPathFromStroke(outlinePoints);
        return /* @__PURE__ */ React2.createElement(SVGContainer, __spreadValues({
          onPointerEnterCapture: void 0,
          onPointerLeaveCapture: void 0,
          ref,
          fr: ""
        }, events), strokeWidth ? /* @__PURE__ */ React2.createElement("path", {
          d: drawPathData,
          id: "path_stroke_" + shape.id,
          fill: "transparent",
          stroke,
          strokeWidth,
          strokeLinejoin: "round",
          strokeLinecap: "round",
          pointerEvents: "all"
        }) : null, /* @__PURE__ */ React2.createElement("path", {
          id: "path_" + shape.id,
          d: drawPathData,
          fill: isFilled ? fill : "transparent",
          stroke: isFilled || strokeWidth > 0 ? "transparent" : "black",
          strokeWidth: isFilled || strokeWidth > 0 ? 0 : 1,
          strokeLinejoin: "round",
          strokeLinecap: "round",
          pointerEvents: "all"
        }));
      });
      this.Indicator = TLShapeUtil.Indicator(() => {
        return /* @__PURE__ */ React2.createElement("g", null);
      });
      this.create = (props) => {
        this.refMap.set(props.id, React2.createRef());
        return this.getShape(props);
      };
      this.getBounds = (shape) => {
        const bounds = Utils.translateBounds(Utils.getFromCache(this.pointsBoundsCache, shape.points, () => Utils.getBoundsFromPoints(shape.points)), shape.point);
        return bounds;
      };
      this.hitTestBounds = (shape, brushBounds) => {
        if (!shape.rotation) {
          const bounds = this.getBounds(shape);
          return Utils.boundsContain(brushBounds, bounds) || (Utils.boundsContain(bounds, brushBounds) || $5ac09162840095d6$export$d137a39b1cd79230(bounds, brushBounds).length > 0) && $5ac09162840095d6$export$87aca63d0856a2c6(Utils.translateBounds(brushBounds, $a8e101027d325e52$export$e947a0f742cf021e.neg(shape.point)), shape.points).length > 0;
        }
        const rBounds = this.getRotatedBounds(shape);
        const rotatedBounds = Utils.getFromCache(this.rotatedCache, shape, () => {
          const c = Utils.getBoundsCenter(Utils.getBoundsFromPoints(shape.points));
          return shape.points.map((pt) => $a8e101027d325e52$export$e947a0f742cf021e.rotWith(pt, c, shape.rotation || 0));
        });
        return Utils.boundsContain(brushBounds, rBounds) || $5ac09162840095d6$export$87aca63d0856a2c6(Utils.translateBounds(brushBounds, $a8e101027d325e52$export$e947a0f742cf021e.neg(shape.point)), rotatedBounds).length > 0;
      };
      this.transform = (shape, bounds, { initialShape, scaleX, scaleY }) => {
        const initialShapeBounds = Utils.getFromCache(this.boundsCache, initialShape, () => Utils.getBoundsFromPoints(initialShape.points));
        const points = initialShape.points.map(([x3, y2, r4]) => {
          return [
            bounds.width * (scaleX < 0 ? 1 - x3 / initialShapeBounds.width : x3 / initialShapeBounds.width),
            bounds.height * (scaleY < 0 ? 1 - y2 / initialShapeBounds.height : y2 / initialShapeBounds.height),
            r4
          ];
        });
        const newBounds = Utils.getBoundsFromPoints(shape.points);
        const point = $a8e101027d325e52$export$e947a0f742cf021e.sub([bounds.minX, bounds.minY], [newBounds.minX, newBounds.minY]);
        return {
          points,
          point
        };
      };
    }
  };
  var average = (a3, b4) => (a3 + b4) / 2;
  function getSvgPathFromStroke(points, closed = true) {
    const len = points.length;
    if (len < 4) {
      return ``;
    }
    let a3 = points[0];
    let b4 = points[1];
    const c = points[2];
    let result = `M${a3[0].toFixed(2)},${a3[1].toFixed(2)} Q${b4[0].toFixed(2)},${b4[1].toFixed(2)} ${average(b4[0], c[0]).toFixed(2)},${average(b4[1], c[1]).toFixed(2)} T`;
    for (let i2 = 2, max = len - 1; i2 < max; i2++) {
      a3 = points[i2];
      b4 = points[i2 + 1];
      result += `${average(a3[0], b4[0]).toFixed(2)},${average(a3[1], b4[1]).toFixed(2)} `;
    }
    if (closed) {
      result += "Z";
    }
    return result;
  }
  var draw = new DrawUtil();

  // src/state/sample.json
  var sample_default = [
    [
      0,
      169,
      0.5,
      0
    ],
    [
      0,
      169,
      0.5,
      43
    ],
    [
      0,
      169,
      0.5,
      53
    ],
    [
      1,
      168,
      0.5,
      62
    ],
    [
      2,
      166,
      0.5,
      72
    ],
    [
      4,
      163,
      0.5,
      82
    ],
    [
      8,
      159,
      0.5,
      96
    ],
    [
      12,
      152,
      0.5,
      110
    ],
    [
      14,
      147,
      0.5,
      120
    ],
    [
      15,
      142,
      0.5,
      129
    ],
    [
      17,
      136,
      0.5,
      139
    ],
    [
      21,
      127,
      0.5,
      151
    ],
    [
      23,
      122,
      0.5,
      159
    ],
    [
      27,
      115,
      0.5,
      168
    ],
    [
      31,
      108,
      0.5,
      178
    ],
    [
      34,
      102,
      0.5,
      188
    ],
    [
      36,
      97,
      0.5,
      199
    ],
    [
      37,
      93,
      0.5,
      209
    ],
    [
      37,
      87,
      0.5,
      219
    ],
    [
      37,
      82,
      0.5,
      229
    ],
    [
      38,
      75,
      0.5,
      239
    ],
    [
      38,
      70,
      0.5,
      250
    ],
    [
      38,
      62,
      0.5,
      259
    ],
    [
      38,
      54,
      0.5,
      269
    ],
    [
      38,
      46,
      0.5,
      278
    ],
    [
      38,
      38,
      0.5,
      289
    ],
    [
      38,
      31,
      0.5,
      299
    ],
    [
      38,
      22,
      0.5,
      308
    ],
    [
      38,
      17,
      0.5,
      319
    ],
    [
      37,
      14,
      0.5,
      329
    ],
    [
      37,
      12,
      0.5,
      339
    ],
    [
      37,
      11,
      0.5,
      349
    ],
    [
      36,
      10,
      0.5,
      359
    ],
    [
      35,
      9,
      0.5,
      369
    ],
    [
      34,
      7,
      0.5,
      379
    ],
    [
      31,
      5,
      0.5,
      390
    ],
    [
      29,
      4,
      0.5,
      400
    ],
    [
      25,
      2,
      0.5,
      410
    ],
    [
      22,
      1,
      0.5,
      422
    ],
    [
      19,
      0,
      0.5,
      431
    ],
    [
      19,
      0,
      0.5,
      442
    ],
    [
      18,
      0,
      0.5,
      448
    ],
    [
      18,
      0,
      0.5,
      468
    ],
    [
      17,
      1,
      0.5,
      479
    ],
    [
      17,
      1,
      0.5,
      487
    ],
    [
      15,
      3,
      0.5,
      497
    ],
    [
      13,
      4,
      0.5,
      507
    ],
    [
      11,
      7,
      0.5,
      519
    ],
    [
      9,
      11,
      0.5,
      528
    ],
    [
      9,
      18,
      0.5,
      539
    ],
    [
      9,
      23,
      0.5,
      549
    ],
    [
      9,
      28,
      0.5,
      560
    ],
    [
      9,
      31,
      0.5,
      568
    ],
    [
      9,
      34,
      0.5,
      578
    ],
    [
      10,
      38,
      0.5,
      588
    ],
    [
      11,
      42,
      0.5,
      599
    ],
    [
      12,
      46,
      0.5,
      608
    ],
    [
      14,
      52,
      0.5,
      619
    ],
    [
      15,
      58,
      0.5,
      629
    ],
    [
      17,
      64,
      0.5,
      639
    ],
    [
      18,
      71,
      0.5,
      649
    ],
    [
      22,
      83,
      0.5,
      659
    ],
    [
      24,
      91,
      0.5,
      669
    ],
    [
      27,
      103,
      0.5,
      677
    ],
    [
      30,
      114,
      0.5,
      688
    ],
    [
      34,
      125,
      0.5,
      698
    ],
    [
      38,
      134,
      0.5,
      708
    ],
    [
      41,
      143,
      0.5,
      718
    ],
    [
      44,
      148,
      0.5,
      728
    ],
    [
      45,
      151,
      0.5,
      739
    ],
    [
      45,
      152,
      0.5,
      749
    ],
    [
      46,
      153,
      0.5,
      760
    ],
    [
      46,
      154,
      0.5,
      768
    ],
    [
      47,
      156,
      0.5,
      778
    ],
    [
      48,
      157,
      0.5,
      788
    ],
    [
      48,
      159,
      0.5,
      799
    ],
    [
      48,
      160,
      0.5,
      808
    ],
    [
      48,
      160,
      0.5,
      817
    ],
    [
      48,
      161,
      0.5,
      828
    ],
    [
      49,
      161,
      0.5,
      859
    ],
    [
      49,
      161,
      0.5,
      869
    ],
    [
      49,
      163,
      0.5,
      879
    ],
    [
      49,
      164,
      0.5,
      889
    ],
    [
      49,
      165,
      0.5,
      902
    ],
    [
      49,
      165,
      0.5,
      910
    ],
    [
      50,
      166,
      0.5,
      920
    ],
    [
      50,
      167,
      0.5,
      929
    ],
    [
      50,
      168,
      0.5,
      939
    ],
    [
      50,
      167,
      0.5,
      1005
    ],
    [
      50,
      167,
      0.5,
      1009
    ],
    [
      50,
      163,
      0.5,
      1018
    ],
    [
      50,
      159,
      0.5,
      1028
    ],
    [
      50,
      155,
      0.5,
      1036
    ],
    [
      50,
      148,
      0.5,
      1046
    ],
    [
      51,
      140,
      0.5,
      1059
    ],
    [
      52,
      135,
      0.5,
      1068
    ],
    [
      53,
      129,
      0.5,
      1079
    ],
    [
      54,
      123,
      0.5,
      1088
    ],
    [
      54,
      117,
      0.5,
      1099
    ],
    [
      54,
      112,
      0.5,
      1108
    ],
    [
      55,
      107,
      0.5,
      1118
    ],
    [
      56,
      103,
      0.5,
      1128
    ],
    [
      56,
      100,
      0.5,
      1138
    ],
    [
      57,
      98,
      0.5,
      1148
    ],
    [
      58,
      97,
      0.5,
      1158
    ],
    [
      59,
      96,
      0.5,
      1168
    ],
    [
      61,
      95,
      0.5,
      1178
    ],
    [
      62,
      94,
      0.5,
      1189
    ],
    [
      63,
      94,
      0.5,
      1198
    ],
    [
      63,
      94,
      0.5,
      1209
    ],
    [
      64,
      94,
      0.5,
      1237
    ],
    [
      65,
      95,
      0.5,
      1248
    ],
    [
      66,
      96,
      0.5,
      1258
    ],
    [
      67,
      98,
      0.5,
      1266
    ],
    [
      70,
      102,
      0.5,
      1277
    ],
    [
      73,
      107,
      0.5,
      1289
    ],
    [
      75,
      112,
      0.5,
      1298
    ],
    [
      79,
      118,
      0.5,
      1308
    ],
    [
      82,
      126,
      0.5,
      1318
    ],
    [
      87,
      132,
      0.5,
      1329
    ],
    [
      89,
      137,
      0.5,
      1338
    ],
    [
      91,
      140,
      0.5,
      1349
    ],
    [
      92,
      142,
      0.5,
      1360
    ],
    [
      93,
      144,
      0.5,
      1369
    ],
    [
      94,
      146,
      0.5,
      1379
    ],
    [
      96,
      147,
      0.5,
      1388
    ],
    [
      98,
      149,
      0.5,
      1397
    ],
    [
      101,
      150,
      0.5,
      1410
    ],
    [
      102,
      150,
      0.5,
      1418
    ],
    [
      105,
      150,
      0.5,
      1429
    ],
    [
      105,
      150,
      0.5,
      1438
    ],
    [
      106,
      150,
      0.5,
      1448
    ],
    [
      106,
      150,
      0.5,
      1458
    ],
    [
      106,
      150,
      0.5,
      1478
    ],
    [
      107,
      148,
      0.5,
      1488
    ],
    [
      108,
      145,
      0.5,
      1499
    ],
    [
      110,
      142,
      0.5,
      1509
    ],
    [
      112,
      139,
      0.5,
      1519
    ],
    [
      114,
      136,
      0.5,
      1528
    ],
    [
      115,
      134,
      0.5,
      1538
    ],
    [
      115,
      131,
      0.5,
      1550
    ],
    [
      114,
      129,
      0.5,
      1560
    ],
    [
      113,
      124,
      0.5,
      1569
    ],
    [
      112,
      118,
      0.5,
      1579
    ],
    [
      111,
      113,
      0.5,
      1590
    ],
    [
      109,
      106,
      0.5,
      1599
    ],
    [
      107,
      100,
      0.5,
      1611
    ],
    [
      106,
      95,
      0.5,
      1618
    ],
    [
      105,
      92,
      0.5,
      1628
    ],
    [
      105,
      91,
      0.5,
      1639
    ],
    [
      105,
      92,
      0.5,
      1703
    ],
    [
      105,
      92,
      0.5,
      1709
    ],
    [
      106,
      95,
      0.5,
      1718
    ],
    [
      108,
      101,
      0.5,
      1728
    ],
    [
      110,
      106,
      0.5,
      1739
    ],
    [
      111,
      109,
      0.5,
      1745
    ],
    [
      113,
      113,
      0.5,
      1755
    ],
    [
      118,
      123,
      0.5,
      1770
    ],
    [
      119,
      127,
      0.5,
      1779
    ],
    [
      122,
      130,
      0.5,
      1789
    ],
    [
      124,
      134,
      0.5,
      1799
    ],
    [
      126,
      137,
      0.5,
      1810
    ],
    [
      128,
      139,
      0.5,
      1819
    ],
    [
      130,
      140,
      0.5,
      1829
    ],
    [
      131,
      140,
      0.5,
      1841
    ],
    [
      133,
      140,
      0.5,
      1849
    ],
    [
      135,
      140,
      0.5,
      1859
    ],
    [
      137,
      139,
      0.5,
      1872
    ],
    [
      140,
      137,
      0.5,
      1878
    ],
    [
      143,
      135,
      0.5,
      1889
    ],
    [
      147,
      133,
      0.5,
      1900
    ],
    [
      148,
      132,
      0.5,
      1911
    ],
    [
      148,
      132,
      0.5,
      1913
    ]
  ];

  // src/state/sample2.json
  var sample2_default = [
    [
      0,
      127,
      0.5,
      0
    ],
    [
      0,
      126,
      0.5,
      44
    ],
    [
      0,
      126,
      0.5,
      48
    ],
    [
      1,
      126,
      0.5,
      55
    ],
    [
      2,
      124,
      0.5,
      66
    ],
    [
      4,
      123,
      0.5,
      76
    ],
    [
      6,
      121,
      0.5,
      85
    ],
    [
      8,
      118,
      0.5,
      99
    ],
    [
      9,
      116,
      0.5,
      108
    ],
    [
      10,
      114,
      0.5,
      117
    ],
    [
      12,
      112,
      0.5,
      127
    ],
    [
      13,
      110,
      0.5,
      137
    ],
    [
      13,
      108,
      0.5,
      147
    ],
    [
      14,
      106,
      0.5,
      157
    ],
    [
      14,
      104,
      0.5,
      167
    ],
    [
      15,
      102,
      0.5,
      176
    ],
    [
      15,
      99,
      0.5,
      187
    ],
    [
      16,
      97,
      0.5,
      197
    ],
    [
      16,
      95,
      0.5,
      208
    ],
    [
      16,
      93,
      0.5,
      218
    ],
    [
      16,
      90,
      0.5,
      227
    ],
    [
      17,
      88,
      0.5,
      236
    ],
    [
      17,
      86,
      0.5,
      245
    ],
    [
      17,
      83,
      0.5,
      256
    ],
    [
      17,
      81,
      0.5,
      268
    ],
    [
      17,
      77,
      0.5,
      277
    ],
    [
      17,
      74,
      0.5,
      287
    ],
    [
      17,
      71,
      0.5,
      297
    ],
    [
      16,
      67,
      0.5,
      307
    ],
    [
      16,
      64,
      0.5,
      316
    ],
    [
      16,
      62,
      0.5,
      327
    ],
    [
      16,
      60,
      0.5,
      338
    ],
    [
      16,
      58,
      0.5,
      347
    ],
    [
      16,
      55,
      0.5,
      357
    ],
    [
      15,
      52,
      0.5,
      367
    ],
    [
      15,
      48,
      0.5,
      376
    ],
    [
      14,
      43,
      0.5,
      389
    ],
    [
      13,
      40,
      0.5,
      399
    ],
    [
      13,
      38,
      0.5,
      407
    ],
    [
      13,
      36,
      0.5,
      417
    ],
    [
      13,
      35,
      0.5,
      427
    ],
    [
      12,
      34,
      0.5,
      438
    ],
    [
      12,
      34,
      0.5,
      522
    ],
    [
      12,
      35,
      0.5,
      526
    ],
    [
      13,
      37,
      0.5,
      536
    ],
    [
      13,
      40,
      0.5,
      547
    ],
    [
      14,
      42,
      0.5,
      553
    ],
    [
      14,
      45,
      0.5,
      564
    ],
    [
      15,
      52,
      0.5,
      577
    ],
    [
      15,
      57,
      0.5,
      587
    ],
    [
      16,
      63,
      0.5,
      596
    ],
    [
      18,
      74,
      0.5,
      607
    ],
    [
      20,
      85,
      0.5,
      617
    ],
    [
      22,
      95,
      0.5,
      627
    ],
    [
      23,
      104,
      0.5,
      637
    ],
    [
      24,
      110,
      0.5,
      646
    ],
    [
      26,
      117,
      0.5,
      657
    ],
    [
      28,
      126,
      0.5,
      668
    ],
    [
      29,
      131,
      0.5,
      676
    ],
    [
      30,
      138,
      0.5,
      687
    ],
    [
      32,
      145,
      0.5,
      697
    ],
    [
      33,
      152,
      0.5,
      707
    ],
    [
      35,
      161,
      0.5,
      716
    ],
    [
      36,
      171,
      0.5,
      727
    ],
    [
      37,
      178,
      0.5,
      736
    ],
    [
      37,
      184,
      0.5,
      746
    ],
    [
      38,
      190,
      0.5,
      757
    ],
    [
      38,
      195,
      0.5,
      766
    ],
    [
      38,
      201,
      0.5,
      776
    ],
    [
      38,
      204,
      0.5,
      786
    ],
    [
      38,
      208,
      0.5,
      796
    ],
    [
      38,
      210,
      0.5,
      806
    ],
    [
      38,
      213,
      0.5,
      816
    ],
    [
      37,
      216,
      0.5,
      827
    ],
    [
      37,
      219,
      0.5,
      837
    ],
    [
      35,
      221,
      0.5,
      846
    ],
    [
      34,
      224,
      0.5,
      856
    ],
    [
      32,
      225,
      0.5,
      866
    ],
    [
      29,
      226,
      0.5,
      876
    ],
    [
      27,
      226,
      0.5,
      886
    ],
    [
      24,
      226,
      0.5,
      895
    ],
    [
      18,
      226,
      0.5,
      906
    ],
    [
      13,
      226,
      0.5,
      916
    ],
    [
      9,
      226,
      0.5,
      926
    ],
    [
      8,
      225,
      0.5,
      936
    ],
    [
      7,
      225,
      0.5,
      956
    ],
    [
      7,
      222,
      0.5,
      966
    ],
    [
      6,
      219,
      0.5,
      976
    ],
    [
      5,
      217,
      0.5,
      986
    ],
    [
      4,
      214,
      0.5,
      996
    ],
    [
      3,
      211,
      0.5,
      1006
    ],
    [
      2,
      210,
      0.5,
      1015
    ],
    [
      2,
      207,
      0.5,
      1026
    ],
    [
      2,
      205,
      0.5,
      1036
    ],
    [
      3,
      202,
      0.5,
      1046
    ],
    [
      4,
      199,
      0.5,
      1056
    ],
    [
      5,
      197,
      0.5,
      1066
    ],
    [
      5,
      195,
      0.5,
      1077
    ],
    [
      6,
      193,
      0.5,
      1086
    ],
    [
      7,
      189,
      0.5,
      1096
    ],
    [
      8,
      183,
      0.5,
      1106
    ],
    [
      11,
      175,
      0.5,
      1118
    ],
    [
      15,
      166,
      0.5,
      1129
    ],
    [
      17,
      162,
      0.5,
      1137
    ],
    [
      20,
      156,
      0.5,
      1147
    ],
    [
      23,
      152,
      0.5,
      1156
    ],
    [
      24,
      148,
      0.5,
      1166
    ],
    [
      26,
      145,
      0.5,
      1176
    ],
    [
      27,
      142,
      0.5,
      1186
    ],
    [
      28,
      140,
      0.5,
      1197
    ],
    [
      29,
      136,
      0.5,
      1206
    ],
    [
      30,
      133,
      0.5,
      1215
    ],
    [
      31,
      129,
      0.5,
      1225
    ],
    [
      32,
      125,
      0.5,
      1236
    ],
    [
      33,
      121,
      0.5,
      1246
    ],
    [
      35,
      118,
      0.5,
      1256
    ],
    [
      35,
      116,
      0.5,
      1267
    ],
    [
      36,
      114,
      0.5,
      1276
    ],
    [
      37,
      110,
      0.5,
      1287
    ],
    [
      38,
      107,
      0.5,
      1296
    ],
    [
      39,
      104,
      0.5,
      1307
    ],
    [
      40,
      100,
      0.5,
      1316
    ],
    [
      41,
      96,
      0.5,
      1326
    ],
    [
      43,
      90,
      0.5,
      1337
    ],
    [
      45,
      85,
      0.5,
      1347
    ],
    [
      46,
      81,
      0.5,
      1357
    ],
    [
      47,
      77,
      0.5,
      1367
    ],
    [
      48,
      74,
      0.5,
      1376
    ],
    [
      48,
      72,
      0.5,
      1386
    ],
    [
      49,
      69,
      0.5,
      1397
    ],
    [
      49,
      66,
      0.5,
      1407
    ],
    [
      50,
      63,
      0.5,
      1417
    ],
    [
      50,
      60,
      0.5,
      1427
    ],
    [
      50,
      57,
      0.5,
      1436
    ],
    [
      50,
      55,
      0.5,
      1445
    ],
    [
      50,
      53,
      0.5,
      1456
    ],
    [
      50,
      52,
      0.5,
      1466
    ],
    [
      50,
      53,
      0.5,
      1537
    ],
    [
      50,
      53,
      0.5,
      1547
    ],
    [
      51,
      56,
      0.5,
      1557
    ],
    [
      51,
      60,
      0.5,
      1567
    ],
    [
      52,
      64,
      0.5,
      1577
    ],
    [
      53,
      67,
      0.5,
      1586
    ],
    [
      54,
      71,
      0.5,
      1596
    ],
    [
      56,
      75,
      0.5,
      1605
    ],
    [
      57,
      78,
      0.5,
      1616
    ],
    [
      58,
      82,
      0.5,
      1626
    ],
    [
      60,
      86,
      0.5,
      1636
    ],
    [
      64,
      91,
      0.5,
      1647
    ],
    [
      67,
      95,
      0.5,
      1657
    ],
    [
      70,
      97,
      0.5,
      1666
    ],
    [
      73,
      99,
      0.5,
      1677
    ],
    [
      76,
      100,
      0.5,
      1687
    ],
    [
      78,
      101,
      0.5,
      1696
    ],
    [
      81,
      101,
      0.5,
      1707
    ],
    [
      84,
      101,
      0.5,
      1717
    ],
    [
      85,
      101,
      0.5,
      1728
    ],
    [
      86,
      101,
      0.5,
      1737
    ],
    [
      87,
      100,
      0.5,
      1747
    ],
    [
      89,
      98,
      0.5,
      1759
    ],
    [
      90,
      96,
      0.5,
      1767
    ],
    [
      92,
      94,
      0.5,
      1777
    ],
    [
      94,
      90,
      0.5,
      1789
    ],
    [
      95,
      88,
      0.5,
      1796
    ],
    [
      96,
      84,
      0.5,
      1806
    ],
    [
      96,
      81,
      0.5,
      1816
    ],
    [
      95,
      78,
      0.5,
      1827
    ],
    [
      95,
      74,
      0.5,
      1836
    ],
    [
      93,
      70,
      0.5,
      1847
    ],
    [
      92,
      66,
      0.5,
      1856
    ],
    [
      90,
      60,
      0.5,
      1867
    ],
    [
      89,
      54,
      0.5,
      1876
    ],
    [
      88,
      50,
      0.5,
      1887
    ],
    [
      87,
      47,
      0.5,
      1897
    ],
    [
      87,
      45,
      0.5,
      1907
    ],
    [
      87,
      45,
      0.5,
      1917
    ],
    [
      87,
      45,
      0.5,
      1982
    ],
    [
      87,
      46,
      0.5,
      1986
    ],
    [
      87,
      48,
      0.5,
      1996
    ],
    [
      87,
      51,
      0.5,
      2006
    ],
    [
      88,
      53,
      0.5,
      2014
    ],
    [
      88,
      59,
      0.5,
      2024
    ],
    [
      89,
      64,
      0.5,
      2037
    ],
    [
      91,
      71,
      0.5,
      2047
    ],
    [
      96,
      78,
      0.5,
      2057
    ],
    [
      101,
      85,
      0.5,
      2067
    ],
    [
      104,
      89,
      0.5,
      2076
    ],
    [
      108,
      92,
      0.5,
      2086
    ],
    [
      113,
      95,
      0.5,
      2097
    ],
    [
      117,
      96,
      0.5,
      2107
    ],
    [
      120,
      97,
      0.5,
      2116
    ],
    [
      123,
      98,
      0.5,
      2126
    ],
    [
      126,
      98,
      0.5,
      2136
    ],
    [
      127,
      98,
      0.5,
      2146
    ],
    [
      128,
      97,
      0.5,
      2156
    ],
    [
      128,
      97,
      0.5,
      2167
    ],
    [
      129,
      96,
      0.5,
      2176
    ],
    [
      131,
      93,
      0.5,
      2186
    ],
    [
      134,
      89,
      0.5,
      2197
    ],
    [
      137,
      83,
      0.5,
      2207
    ],
    [
      139,
      79,
      0.5,
      2217
    ],
    [
      141,
      73,
      0.5,
      2227
    ],
    [
      142,
      67,
      0.5,
      2237
    ],
    [
      142,
      62,
      0.5,
      2247
    ],
    [
      141,
      56,
      0.5,
      2257
    ],
    [
      141,
      51,
      0.5,
      2268
    ],
    [
      140,
      48,
      0.5,
      2276
    ],
    [
      140,
      44,
      0.5,
      2286
    ],
    [
      139,
      40,
      0.5,
      2296
    ],
    [
      138,
      35,
      0.5,
      2306
    ],
    [
      137,
      28,
      0.5,
      2316
    ],
    [
      134,
      21,
      0.5,
      2326
    ],
    [
      131,
      14,
      0.5,
      2336
    ],
    [
      127,
      8,
      0.5,
      2346
    ],
    [
      125,
      4,
      0.5,
      2357
    ],
    [
      125,
      2,
      0.5,
      2367
    ],
    [
      124,
      1,
      0.5,
      2376
    ],
    [
      124,
      0,
      0.5,
      2386
    ],
    [
      124,
      0,
      0.5,
      2460
    ],
    [
      124,
      2,
      0.5,
      2466
    ],
    [
      126,
      8,
      0.5,
      2476
    ],
    [
      128,
      17,
      0.5,
      2486
    ],
    [
      130,
      22,
      0.5,
      2491
    ],
    [
      133,
      30,
      0.5,
      2501
    ],
    [
      137,
      42,
      0.5,
      2517
    ],
    [
      140,
      49,
      0.5,
      2526
    ],
    [
      144,
      55,
      0.5,
      2536
    ],
    [
      149,
      61,
      0.5,
      2547
    ],
    [
      153,
      68,
      0.5,
      2556
    ],
    [
      156,
      70,
      0.5,
      2567
    ],
    [
      158,
      73,
      0.5,
      2577
    ],
    [
      159,
      74,
      0.5,
      2587
    ],
    [
      161,
      75,
      0.5,
      2597
    ],
    [
      162,
      77,
      0.5,
      2606
    ],
    [
      165,
      78,
      0.5,
      2616
    ],
    [
      169,
      78,
      0.5,
      2629
    ],
    [
      171,
      78,
      0.5,
      2635
    ],
    [
      175,
      78,
      0.5,
      2647
    ],
    [
      177,
      77,
      0.5,
      2656
    ],
    [
      178,
      76,
      0.5,
      2667
    ],
    [
      179,
      74,
      0.5,
      2677
    ],
    [
      180,
      71,
      0.5,
      2688
    ],
    [
      180,
      69,
      0.5,
      2698
    ],
    [
      181,
      65,
      0.5,
      2707
    ],
    [
      181,
      61,
      0.5,
      2718
    ],
    [
      182,
      57,
      0.5,
      2729
    ],
    [
      183,
      54,
      0.5,
      2737
    ],
    [
      183,
      49,
      0.5,
      2747
    ],
    [
      181,
      42,
      0.5,
      2760
    ],
    [
      180,
      40,
      0.5,
      2766
    ],
    [
      178,
      33,
      0.5,
      2777
    ],
    [
      176,
      29,
      0.5,
      2786
    ],
    [
      175,
      25,
      0.5,
      2797
    ],
    [
      174,
      23,
      0.5,
      2806
    ],
    [
      174,
      22,
      0.5,
      2816
    ],
    [
      174,
      22,
      0.5,
      2826
    ],
    [
      174,
      21,
      0.5,
      2837
    ],
    [
      174,
      22,
      0.5,
      2878
    ],
    [
      175,
      24,
      0.5,
      2897
    ],
    [
      176,
      29,
      0.5,
      2907
    ],
    [
      178,
      37,
      0.5,
      2917
    ],
    [
      180,
      44,
      0.5,
      2928
    ],
    [
      182,
      51,
      0.5,
      2938
    ],
    [
      186,
      57,
      0.5,
      2947
    ],
    [
      191,
      63,
      0.5,
      2958
    ],
    [
      197,
      68,
      0.5,
      2969
    ],
    [
      202,
      71,
      0.5,
      2979
    ],
    [
      206,
      73,
      0.5,
      2990
    ],
    [
      210,
      73,
      0.5,
      3e3
    ],
    [
      214,
      74,
      0.5,
      3011
    ],
    [
      217,
      74,
      0.5,
      3021
    ],
    [
      219,
      74,
      0.5,
      3027
    ],
    [
      223,
      73,
      0.5,
      3037
    ],
    [
      229,
      71,
      0.5,
      3049
    ],
    [
      233,
      69,
      0.5,
      3058
    ],
    [
      236,
      67,
      0.5,
      3067
    ],
    [
      241,
      64,
      0.5,
      3078
    ],
    [
      243,
      61,
      0.5,
      3088
    ],
    [
      245,
      58,
      0.5,
      3097
    ],
    [
      247,
      55,
      0.5,
      3106
    ],
    [
      249,
      51,
      0.5,
      3117
    ],
    [
      250,
      47,
      0.5,
      3128
    ],
    [
      252,
      43,
      0.5,
      3137
    ],
    [
      253,
      40,
      0.5,
      3147
    ],
    [
      253,
      36,
      0.5,
      3159
    ],
    [
      252,
      30,
      0.5,
      3168
    ],
    [
      250,
      27,
      0.5,
      3178
    ],
    [
      246,
      23,
      0.5,
      3189
    ],
    [
      243,
      19,
      0.5,
      3197
    ],
    [
      238,
      16,
      0.5,
      3207
    ],
    [
      234,
      13,
      0.5,
      3218
    ],
    [
      232,
      12,
      0.5,
      3228
    ],
    [
      230,
      11,
      0.5,
      3236
    ],
    [
      229,
      11,
      0.5,
      3247
    ],
    [
      229,
      11,
      0.5,
      3258
    ],
    [
      228,
      11,
      0.5,
      3277
    ],
    [
      227,
      12,
      0.5,
      3288
    ],
    [
      224,
      14,
      0.5,
      3298
    ],
    [
      220,
      18,
      0.5,
      3310
    ],
    [
      217,
      22,
      0.5,
      3318
    ],
    [
      212,
      27,
      0.5,
      3329
    ],
    [
      209,
      32,
      0.5,
      3339
    ],
    [
      208,
      34,
      0.5,
      3346
    ],
    [
      208,
      37,
      0.5,
      3357
    ],
    [
      209,
      42,
      0.5,
      3367
    ],
    [
      212,
      46,
      0.5,
      3376
    ],
    [
      216,
      53,
      0.5,
      3386
    ],
    [
      221,
      57,
      0.5,
      3397
    ],
    [
      226,
      60,
      0.5,
      3408
    ],
    [
      227,
      62,
      0.5,
      3418
    ],
    [
      230,
      63,
      0.5,
      3428
    ],
    [
      232,
      63,
      0.5,
      3438
    ],
    [
      235,
      64,
      0.5,
      3448
    ],
    [
      237,
      64,
      0.5,
      3457
    ],
    [
      240,
      64,
      0.5,
      3467
    ],
    [
      242,
      64,
      0.5,
      3477
    ],
    [
      245,
      63,
      0.5,
      3487
    ],
    [
      246,
      62,
      0.5,
      3498
    ],
    [
      249,
      60,
      0.5,
      3507
    ],
    [
      253,
      58,
      0.5,
      3518
    ],
    [
      257,
      56,
      0.5,
      3527
    ],
    [
      261,
      54,
      0.5,
      3536
    ],
    [
      265,
      51,
      0.5,
      3548
    ],
    [
      265,
      49,
      0.5,
      3557
    ],
    [
      265,
      46,
      0.5,
      3568
    ],
    [
      265,
      44,
      0.5,
      3577
    ],
    [
      264,
      39,
      0.5,
      3587
    ],
    [
      262,
      35,
      0.5,
      3596
    ],
    [
      261,
      32,
      0.5,
      3607
    ],
    [
      261,
      31,
      0.5,
      3617
    ],
    [
      261,
      31,
      0.5,
      3627
    ],
    [
      261,
      31,
      0.5,
      3676
    ],
    [
      261,
      32,
      0.5,
      3687
    ],
    [
      262,
      34,
      0.5,
      3697
    ],
    [
      264,
      39,
      0.5,
      3707
    ],
    [
      266,
      42,
      0.5,
      3717
    ],
    [
      270,
      47,
      0.5,
      3727
    ],
    [
      276,
      53,
      0.5,
      3738
    ],
    [
      280,
      56,
      0.5,
      3748
    ],
    [
      289,
      63,
      0.5,
      3757
    ],
    [
      298,
      67,
      0.5,
      3767
    ],
    [
      306,
      71,
      0.5,
      3777
    ],
    [
      314,
      73,
      0.5,
      3786
    ],
    [
      319,
      73,
      0.5,
      3797
    ],
    [
      320,
      73,
      0.5,
      3804
    ]
  ];

  // src/state/utils.ts
  function cross(x3, y2, z) {
    return (y2[0] - x3[0]) * (z[1] - x3[1]) - (z[0] - x3[0]) * (y2[1] - x3[1]);
  }
  function pointInPolygon(p3, points) {
    let wn = 0;
    points.forEach((a3, i2) => {
      const b4 = points[(i2 + 1) % points.length];
      if (a3[1] <= p3[1]) {
        if (b4[1] > p3[1] && cross(a3, b4, p3) > 0) {
          wn += 1;
        }
      } else if (b4[1] <= p3[1] && cross(a3, b4, p3) < 0) {
        wn -= 1;
      }
    });
    return wn !== 0;
  }
  function copyTextToClipboard(string) {
    try {
      navigator.clipboard.writeText(string);
    } catch (e8) {
      const textarea = document.createElement("textarea");
      textarea.setAttribute("position", "fixed");
      textarea.setAttribute("top", "0");
      textarea.setAttribute("readonly", "true");
      textarea.setAttribute("contenteditable", "true");
      textarea.style.position = "fixed";
      textarea.value = string;
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      try {
        const range = document.createRange();
        range.selectNodeContents(textarea);
        const sel = window.getSelection();
        if (!sel)
          return;
        sel.removeAllRanges();
        sel.addRange(range);
        textarea.setSelectionRange(0, textarea.value.length);
      } catch (err) {
        console.warn("Could not copy to clipboard");
        null;
      } finally {
        document.body.removeChild(textarea);
      }
    }
  }

  // src/state/state.ts
  var shapeUtils = {
    draw: new DrawUtil()
  };
  var initialDoc = {
    page: {
      id: "page",
      shapes: {},
      bindings: {}
    },
    pageState: {
      id: "page",
      selectedIds: [],
      camera: {
        point: [0, 0],
        zoom: 1
      }
    }
  };
  var defaultStyle = {
    size: 16,
    strokeWidth: 0,
    thinning: 0.5,
    streamline: 0.5,
    smoothing: 0.5,
    easing: "linear",
    taperStart: 0,
    taperEnd: 0,
    capStart: true,
    capEnd: true,
    easingStart: "linear",
    easingEnd: "linear",
    isFilled: true,
    fill: "#000000",
    stroke: "#000000"
  };
  var initialState2 = __spreadValues({
    appState: {
      status: "idle",
      tool: "drawing",
      editingId: void 0,
      style: defaultStyle,
      isPanelOpen: true
    }
  }, initialDoc);
  var context = React3.createContext({});
  var AppState = class extends StateManager {
    constructor() {
      super(...arguments);
      this.shapeUtils = shapeUtils;
      this.log = false;
      this.currentStroke = {
        startTime: 0
      };
      this.onReady = () => {
        window["app"] = this;
        if (Object.values(this.state.page.shapes).length === 0) {
          this.addShape({ id: "sample1", points: sample_default }, [20, -200]);
          this.addShape({ id: "sample2", points: sample2_default });
          this.centerShape("sample2");
        }
      };
      this.cleanup = (state) => {
        for (const id in state.page.shapes) {
          if (!state.page.shapes[id]) {
            delete state.page.shapes[id];
          }
        }
        return state;
      };
      this.onPointerDown = (info) => {
        const { state } = this;
        switch (state.appState.tool) {
          case "drawing": {
            this.createDrawingShape(info.point);
            break;
          }
          case "erasing": {
            this.setSnapshot();
            this.patchState({
              appState: {
                status: "erasing"
              }
            });
            this.erase(info.point);
            break;
          }
        }
      };
      this.onPointerMove = (info, event) => {
        if (event.buttons > 1)
          return;
        const { status, tool } = this.state.appState;
        switch (tool) {
          case "drawing": {
            if (status === "drawing") {
              const nextShape = this.updateDrawingShape(info.point, info.pressure);
              if (nextShape) {
                this.patchState({
                  page: {
                    shapes: {
                      [nextShape.id]: nextShape
                    }
                  }
                });
              }
            }
            break;
          }
          case "erasing": {
            if (status === "erasing") {
              this.erase(info.point);
            }
            break;
          }
        }
      };
      this.onPointerUp = () => {
        const { state } = this;
        switch (state.appState.tool) {
          case "drawing": {
            this.completeDrawingShape();
            break;
          }
          case "erasing": {
            this.setState({
              before: this.snapshot,
              after: {
                appState: {
                  status: "idle"
                },
                page: {
                  shapes: this.state.page.shapes
                }
              }
            });
            break;
          }
        }
      };
      this.pinchZoom = (point, delta, zoom) => {
        const { camera } = this.state.pageState;
        const nextPoint = $a8e101027d325e52$export$e947a0f742cf021e.sub(camera.point, $a8e101027d325e52$export$e947a0f742cf021e.div(delta, camera.zoom));
        const nextZoom = zoom;
        const p0 = $a8e101027d325e52$export$e947a0f742cf021e.sub($a8e101027d325e52$export$e947a0f742cf021e.div(point, camera.zoom), nextPoint);
        const p1 = $a8e101027d325e52$export$e947a0f742cf021e.sub($a8e101027d325e52$export$e947a0f742cf021e.div(point, nextZoom), nextPoint);
        return this.patchState({
          pageState: {
            camera: {
              point: $a8e101027d325e52$export$e947a0f742cf021e.round($a8e101027d325e52$export$e947a0f742cf021e.add(nextPoint, $a8e101027d325e52$export$e947a0f742cf021e.sub(p1, p0))),
              zoom: nextZoom
            }
          }
        });
      };
      this.onPinchEnd = () => {
        this.patchState({
          appState: { status: "idle" }
        });
      };
      this.onPinch = (info, e8) => {
        var _a;
        if (this.state.appState.status !== "pinching")
          return;
        this.pinchZoom(info.point, info.delta, info.delta[2]);
        (_a = this.onPointerMove) == null ? void 0 : _a.call(this, info, e8);
      };
      this.onPan = (info) => {
        const { state } = this;
        if (state.appState.status === "pinching")
          return this;
        const { camera } = state.pageState;
        const delta = $a8e101027d325e52$export$e947a0f742cf021e.div(info.delta, camera.zoom);
        const prev = camera.point;
        const next = $a8e101027d325e52$export$e947a0f742cf021e.sub(prev, delta);
        if ($a8e101027d325e52$export$e947a0f742cf021e.isEqual(next, prev))
          return this;
        const point = $a8e101027d325e52$export$e947a0f742cf021e.round(next);
        if (state.appState.editingId && state.appState.status === "drawing") {
          const shape = state.page.shapes[state.appState.editingId];
          const nextShape = this.updateDrawingShape(info.point, info.pressure);
          this.patchState({
            pageState: {
              camera: {
                point
              }
            },
            page: {
              shapes: {
                [shape.id]: nextShape
              }
            }
          });
          if (nextShape) {
            this.patchState({
              page: {
                shapes: {
                  [nextShape.id]: nextShape
                }
              }
            });
          }
        }
        return this.patchState({
          pageState: {
            camera: {
              point
            }
          }
        });
      };
      this.togglePanelOpen = () => {
        const { state } = this;
        this.patchState({
          appState: {
            isPanelOpen: !state.appState.isPanelOpen
          }
        });
      };
      this.createDrawingShape = (point) => {
        const { state } = this;
        const camera = state.pageState.camera;
        const pt = $a8e101027d325e52$export$e947a0f742cf021e.sub($a8e101027d325e52$export$e947a0f742cf021e.div(point, camera.zoom), camera.point);
        const shape = draw.create({
          id: Utils.uniqueId(),
          point: pt,
          style: state.appState.style,
          points: [[0, 0, 0.5, 0]],
          isDone: false
        });
        this.currentStroke.startTime = Date.now();
        return this.patchState({
          appState: {
            status: "drawing",
            editingId: shape.id
          },
          page: {
            shapes: {
              [shape.id]: shape
            }
          }
        });
      };
      this.updateDrawingShape = (point, pressure) => {
        const { state, currentStroke } = this;
        if (state.appState.status !== "drawing")
          return;
        if (!state.appState.editingId)
          return;
        const shape = state.page.shapes[state.appState.editingId];
        const camera = state.pageState.camera;
        const newPoint = [
          ...$a8e101027d325e52$export$e947a0f742cf021e.sub($a8e101027d325e52$export$e947a0f742cf021e.round($a8e101027d325e52$export$e947a0f742cf021e.sub($a8e101027d325e52$export$e947a0f742cf021e.div(point, camera.zoom), camera.point)), shape.point),
          pressure,
          Date.now() - currentStroke.startTime
        ];
        let shapePoint = shape.point;
        let shapePoints = [...shape.points, newPoint];
        const offset = [Math.min(newPoint[0], 0), Math.min(newPoint[1], 0)];
        if (offset[0] < 0 || offset[1] < 0) {
          shapePoint = [
            ...$a8e101027d325e52$export$e947a0f742cf021e.round($a8e101027d325e52$export$e947a0f742cf021e.add(shapePoint, offset)),
            shapePoint[2],
            shapePoint[3]
          ];
          shapePoints = shapePoints.map((pt) => $a8e101027d325e52$export$e947a0f742cf021e.round($a8e101027d325e52$export$e947a0f742cf021e.sub(pt, offset)).concat(pt[2], pt[3]));
        }
        return {
          id: shape.id,
          point: shapePoint,
          points: shapePoints
        };
      };
      this.completeDrawingShape = () => {
        const { state } = this;
        const { shapes } = state.page;
        if (!state.appState.editingId)
          return this;
        let shape = shapes[state.appState.editingId];
        shape.isDone = true;
        shape = __spreadValues({}, shape);
        return this.setState({
          before: {
            appState: {
              status: "idle",
              editingId: void 0
            },
            page: {
              shapes: {
                [shape.id]: void 0
              }
            }
          },
          after: {
            appState: {
              status: "idle",
              editingId: void 0
            },
            page: {
              shapes: {
                [shape.id]: shape
              }
            }
          }
        });
      };
      this.centerShape = (id) => {
        const shape = this.state.page.shapes[id];
        const bounds = shapeUtils.draw.getBounds(this.state.page.shapes[id]);
        this.patchState({
          pageState: {
            camera: {
              point: $a8e101027d325e52$export$e947a0f742cf021e.add(shape.point, [
                window.innerWidth / 2 - bounds.width / 2,
                window.innerHeight / 2 - bounds.height / 2
              ]),
              zoom: 1
            }
          }
        });
      };
      this.replayShape = (points) => {
        this.eraseAll();
        const newShape = draw.create({
          id: Utils.uniqueId(),
          parentId: "page",
          childIndex: 1,
          point: [0, 0],
          points: [],
          style: this.state.appState.style
        });
        this.patchState({
          page: {
            shapes: {
              [newShape.id]: newShape
            }
          }
        });
        this.centerShape(newShape.id);
        points.map((pt, i2) => [...$a8e101027d325e52$export$e947a0f742cf021e.sub(pt, newShape.point), pt[2], pt[3] || i2 * 10]).forEach((pt, i2) => {
          setTimeout(() => {
            this.patchState({
              page: {
                shapes: {
                  [newShape.id]: {
                    points: points.slice(0, i2)
                  }
                }
              }
            });
          }, pt[3] * 20);
        });
      };
      this.addShape = (shape, point) => {
        const newShape = draw.create(__spreadValues({
          id: Utils.uniqueId(),
          parentId: "page",
          childIndex: 1,
          point: point != null ? point : [0, 0],
          points: [],
          style: this.state.appState.style
        }, shape));
        const bounds = Utils.getBoundsFromPoints(newShape.points);
        const topLeft = [bounds.minX, bounds.minY];
        newShape.points = newShape.points.map((pt, i2) => $a8e101027d325e52$export$e947a0f742cf021e.sub(pt, topLeft).concat(pt[2] || 0.5, pt[3] || i2 * 10));
        this.patchState({
          page: {
            shapes: {
              [newShape.id]: newShape
            }
          }
        });
        this.persist();
        return newShape;
      };
      this.erase = (point) => {
        const { state } = this;
        const camera = state.pageState.camera;
        const pt = $a8e101027d325e52$export$e947a0f742cf021e.sub($a8e101027d325e52$export$e947a0f742cf021e.div(point, camera.zoom), camera.point);
        const { getBounds } = shapeUtils.draw;
        return this.patchState({
          page: {
            shapes: __spreadValues({}, Object.fromEntries(Object.entries(state.page.shapes).map(([id, shape]) => {
              const bounds = getBounds(shape);
              if ($a8e101027d325e52$export$e947a0f742cf021e.dist(pt, shape.point) < 10) {
                return [id, void 0];
              }
              if (Utils.pointInBounds(pt, bounds)) {
                const points = draw.strokeCache.get(shape);
                if (points && pointInPolygon($a8e101027d325e52$export$e947a0f742cf021e.sub(pt, shape.point), points) || $a8e101027d325e52$export$e947a0f742cf021e.dist(pt, shape.point) < 10) {
                  return [id, void 0];
                }
              }
              return [id, shape];
            })))
          }
        });
      };
      this.eraseAll = () => {
        const { state } = this;
        const { shapes } = state.page;
        if (state.appState.editingId)
          return this;
        return this.setState({
          before: {
            page: {
              shapes
            }
          },
          after: {
            page: {
              shapes: {}
            }
          }
        });
      };
      this.startStyleUpdate = () => {
        return this.setSnapshot();
      };
      this.patchStyleForAllShapes = (style) => {
        const { shapes } = this.state.page;
        return this.patchState({
          appState: {
            style
          },
          page: {
            shapes: __spreadValues({}, Object.fromEntries(Object.keys(shapes).map((id) => [id, { style }])))
          }
        });
      };
      this.patchStyle = (style) => {
        return this.patchState({
          appState: {
            style
          }
        });
      };
      this.finishStyleUpdate = () => {
        const { state, snapshot } = this;
        const { shapes } = state.page;
        return this.setState({
          before: snapshot,
          after: {
            appState: {
              style: state.appState.style
            },
            page: {
              shapes: __spreadValues({}, Object.fromEntries(Object.entries(shapes).map(([id, { style }]) => [id, { style }])))
            }
          }
        });
      };
      this.setNextStyleForAllShapes = (style) => {
        const { shapes } = this.state.page;
        return this.setState({
          before: {
            appState: {
              style: Object.fromEntries(Object.keys(style).map((key) => [
                key,
                this.state.appState.style[key]
              ]))
            },
            page: {
              shapes: __spreadValues({}, Object.fromEntries(Object.entries(shapes).map(([id, shape]) => [
                id,
                {
                  style: Object.fromEntries(Object.keys(style).map((key) => [
                    key,
                    shape.style[key]
                  ]))
                }
              ])))
            }
          },
          after: {
            appState: {
              style
            },
            page: {
              shapes: __spreadValues({}, Object.fromEntries(Object.keys(shapes).map((id) => [id, { style }])))
            }
          }
        });
      };
      this.resetStyle = (prop) => {
        const { shapes } = this.state.page;
        const { state } = this;
        const initialStyle = initialState2.appState.style[prop];
        return this.setState({
          before: {
            appState: state.appState,
            page: {
              shapes: __spreadValues({}, Object.fromEntries(Object.entries(shapes).map(([id, shape]) => [
                id,
                {
                  style: { [prop]: shape.style[prop] }
                }
              ])))
            }
          },
          after: {
            appState: {
              style: { [prop]: initialStyle }
            },
            page: {
              shapes: __spreadValues({}, Object.fromEntries(Object.keys(shapes).map((id) => [id, { [prop]: initialStyle }])))
            }
          }
        });
      };
      this.zoomToContent = () => {
        const shapes = Object.values(this.state.page.shapes);
        const pageState = this.state.pageState;
        if (shapes.length === 0) {
          this.patchState({
            pageState: {
              camera: {
                zoom: 1,
                point: [0, 0]
              }
            }
          });
        }
        const bounds = Utils.getCommonBounds(Object.values(shapes).map(shapeUtils.draw.getBounds));
        const { zoom } = pageState.camera;
        const mx = (window.innerWidth - bounds.width * zoom) / 2 / zoom;
        const my = (window.innerHeight - bounds.height * zoom) / 2 / zoom;
        const point = $a8e101027d325e52$export$e947a0f742cf021e.round($a8e101027d325e52$export$e947a0f742cf021e.add([-bounds.minX, -bounds.minY], [mx, my]));
        return this.patchState({
          pageState: { camera: { point } }
        });
      };
      this.resetStyles = () => {
        const { shapes } = this.state.page;
        const { state } = this;
        const currentAppState = state.appState;
        const initialAppState = initialState2.appState;
        return this.setState({
          before: {
            appState: currentAppState,
            page: {
              shapes: __spreadValues({}, Object.fromEntries(Object.keys(shapes).map((id) => [
                id,
                {
                  style: currentAppState.style
                }
              ])))
            }
          },
          after: {
            appState: initialAppState,
            page: {
              shapes: __spreadValues({}, Object.fromEntries(Object.keys(shapes).map((id) => [
                id,
                { style: initialAppState.style }
              ])))
            },
            pageState: {
              camera: {
                zoom: 1
              }
            }
          }
        });
      };
      this.copyStyles = () => {
        const { state } = this;
        const { style } = state.appState;
        copyTextToClipboard(`{
  size: ${style.size},
  smoothing: ${style.smoothing},
  thinning: ${style.thinning},
  streamline: ${style.streamline},
  easing: ${EASING_STRINGS[style.easing].toString()},
  start: {
    taper: ${style.taperStart},
    cap: ${style.capStart},
  },
  end: {
    taper: ${style.taperEnd},
    cap: ${style.capEnd},
  },
}`);
      };
      this.copySvg = () => {
        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        const shapes = Object.values(this.state.page.shapes);
        for (const shape of shapes) {
          console.log(shape.points);
        }
        const bounds = Utils.getCommonBounds(shapes.map(draw.getBounds));
        const padding = 40;
        shapes.forEach((shape) => {
          const fillElm = document.getElementById("path_" + shape.id);
          if (!fillElm)
            return;
          const fillClone = fillElm.cloneNode(false);
          const strokeElm = document.getElementById("path_stroke_" + shape.id);
          if (strokeElm) {
            const g2 = document.createElementNS("http://www.w3.org/2000/svg", "g");
            g2.setAttribute("transform", `translate(${shape.point[0]}, ${shape.point[1]})`);
            const strokeClone = strokeElm.cloneNode(false);
            g2.appendChild(strokeClone);
            g2.appendChild(fillClone);
            svg.appendChild(g2);
          } else {
            fillClone.setAttribute("transform", `translate(${shape.point[0]}, ${shape.point[1]})`);
            svg.appendChild(fillClone);
          }
        });
        svg.setAttribute("viewBox", [
          bounds.minX - padding,
          bounds.minY - padding,
          bounds.width + padding * 2,
          bounds.height + padding * 2
        ].join(" "));
        svg.setAttribute("width", String(bounds.width));
        svg.setAttribute("height", String(bounds.height));
        const s = new XMLSerializer();
        const svgString = s.serializeToString(svg).replaceAll("&#10;      ", "").replaceAll(/((\s|")[0-9]*\.[0-9]{2})([0-9]*)(\b|"|\))/g, "$1");
        copyTextToClipboard(svgString);
        return svgString;
      };
      this.resetDoc = () => {
        const { shapes } = this.state.page;
        return this.setState({
          before: {
            page: {
              shapes
            }
          },
          after: {
            page: {
              shapes: __spreadValues({}, Object.fromEntries(Object.keys(shapes).map((key) => [key, void 0])))
            },
            pageState: {
              camera: {
                point: [0, 0],
                zoom: 1
              }
            }
          }
        });
      };
      this.onPinchStart = () => {
        if (this.state.appState.status !== "idle")
          return;
        this.patchState({
          appState: { status: "pinching" }
        });
      };
      this.selectDrawingTool = () => {
        this.patchState({
          appState: {
            tool: "drawing"
          }
        });
      };
      this.selectErasingTool = () => {
        this.patchState({
          appState: {
            tool: "erasing"
          }
        });
      };
    }
  };
  var app = new AppState(initialState2, "perfect-freehand", 1, (p3, n3) => n3);
  function useAppState(selector) {
    if (selector) {
      return app.useStore(selector);
    }
    return app.useStore();
  }

  // esbuild-css-modules-plugin-namespace:/tmp/tmp-36113-QuffWQ0IL1Wq/freehand/src/components/editor/editor.module.css.js
  var digest = "c6e267b91bddbf88d55fefc13314467ae65fdf833dd8582d9b9d5d9d18539d01";
  var css2 = `._container_13606_1 {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
}
`;
  (function() {
    if (typeof document === "undefined") {
      return;
    }
    if (!document.getElementById(digest)) {
      var el = document.createElement("style");
      el.id = digest;
      el.textContent = css2;
      document.head.appendChild(el);
    }
  })();
  var editor_module_css_default = { "container": "_container_13606_1" };

  // src/components/editor/editor.tsx
  function Editor() {
    const {
      onPinch,
      onPinchStart,
      onPinchEnd,
      onPan,
      onPointerDown,
      onPointerMove,
      onPointerUp,
      shapeUtils: shapeUtils2
    } = app;
    const { page, pageState } = useAppState();
    React4.useEffect(() => {
      window.freehand = app;
    }, []);
    return /* @__PURE__ */ React4.createElement("div", {
      className: editor_module_css_default.container
    }, /* @__PURE__ */ React4.createElement(Renderer, {
      page,
      pageState,
      shapeUtils: shapeUtils2,
      onPointerDown,
      onPointerMove,
      onPointerUp,
      onPinch,
      onPinchStart,
      onPinchEnd,
      onPan
    }));
  }

  // src/components/controls/controls.tsx
  var React9 = __toModule(require_react());

  // src/components/colors/colors.tsx
  var React5 = __toModule(require_react());

  // node_modules/@radix-ui/react-use-layout-effect/dist/index.module.js
  var o = __toModule(require_react());
  var useLayoutEffect7 = Boolean(globalThis === null || globalThis === void 0 ? void 0 : globalThis.document) ? o.useLayoutEffect : () => {
  };

  // node_modules/@radix-ui/react-id/dist/index.module.js
  var e2 = __toModule(require_react());
  var r = e2["useId".toString()] || (() => {
  });
  var n = 0;
  function useId(o5) {
    const [u3, i2] = e2.useState(r());
    return useLayoutEffect7(() => {
      o5 || i2((t6) => t6 != null ? t6 : String(n++));
    }, [o5]), o5 || (u3 ? `radix-${u3}` : "");
  }

  // node_modules/@radix-ui/react-compose-refs/dist/index.module.js
  var o2 = __toModule(require_react());
  function composeRefs(...o5) {
    return (e8) => o5.forEach((o6) => function(o7, e9) {
      typeof o7 == "function" ? o7(e9) : o7 != null && (o7.current = e9);
    }(o6, e8));
  }
  function useComposedRefs(...e8) {
    return o2.useCallback(composeRefs(...e8), e8);
  }

  // node_modules/@radix-ui/react-slot/dist/index.module.js
  var t2 = __toModule(require_react());

  // node_modules/@babel/runtime/helpers/esm/extends.js
  function _extends() {
    return _extends = Object.assign ? Object.assign.bind() : function(n3) {
      for (var e8 = 1; e8 < arguments.length; e8++) {
        var t6 = arguments[e8];
        for (var r4 in t6)
          ({}).hasOwnProperty.call(t6, r4) && (n3[r4] = t6[r4]);
      }
      return n3;
    }, _extends.apply(null, arguments);
  }

  // node_modules/@radix-ui/react-slot/dist/index.module.js
  var Slot = /* @__PURE__ */ t2.forwardRef((e8, o5) => {
    const _a = e8, { children: a3 } = _a, s = __objRest(_a, ["children"]);
    return t2.Children.toArray(a3).some(l3) ? /* @__PURE__ */ t2.createElement(t2.Fragment, null, t2.Children.map(a3, (e9) => l3(e9) ? /* @__PURE__ */ t2.createElement(n2, _extends({}, s, { ref: o5 }), e9.props.children) : e9)) : /* @__PURE__ */ t2.createElement(n2, _extends({}, s, { ref: o5 }), a3);
  });
  Slot.displayName = "Slot";
  var n2 = /* @__PURE__ */ t2.forwardRef((r4, n3) => {
    const _a = r4, { children: l5 } = _a, a3 = __objRest(_a, ["children"]);
    return t2.isValidElement(l5) ? /* @__PURE__ */ t2.cloneElement(l5, __spreadProps(__spreadValues({}, o3(a3, l5.props)), { ref: composeRefs(n3, l5.ref) })) : t2.Children.count(l5) > 1 ? t2.Children.only(null) : null;
  });
  n2.displayName = "SlotClone";
  var Slottable = ({ children: e8 }) => /* @__PURE__ */ t2.createElement(t2.Fragment, null, e8);
  function l3(e8) {
    return t2.isValidElement(e8) && e8.type === Slottable;
  }
  function o3(e8, t6) {
    const r4 = __spreadValues({}, t6);
    for (const n3 in t6) {
      const l5 = e8[n3], o5 = t6[n3];
      /^on[A-Z]/.test(n3) ? r4[n3] = (...e9) => {
        o5 == null || o5(...e9), l5 == null || l5(...e9);
      } : n3 === "style" ? r4[n3] = __spreadValues(__spreadValues({}, l5), o5) : n3 === "className" && (r4[n3] = [l5, o5].filter(Boolean).join(" "));
    }
    return __spreadValues(__spreadValues({}, e8), r4);
  }

  // node_modules/@radix-ui/react-primitive/dist/index.module.js
  var r2 = __toModule(require_react());
  var Primitive = ["a", "button", "div", "h2", "h3", "img", "li", "nav", "ol", "p", "span", "svg", "ul"].reduce((o5, i2) => __spreadProps(__spreadValues({}, o5), { [i2]: /* @__PURE__ */ r2.forwardRef((o6, m4) => {
    const _a = o6, { asChild: a3 } = _a, s = __objRest(_a, ["asChild"]), n3 = a3 ? Slot : i2;
    return r2.useEffect(() => {
      window[Symbol.for("radix-ui")] = true;
    }, []), /* @__PURE__ */ r2.createElement(n3, _extends({}, s, { ref: m4 }));
  }) }), {});

  // node_modules/@radix-ui/react-context/dist/index.module.js
  var e3 = __toModule(require_react());
  function createContext4(t6, n3) {
    const o5 = /* @__PURE__ */ e3.createContext(n3);
    function r4(t7) {
      const _a = t7, { children: n4 } = _a, r5 = __objRest(_a, ["children"]), c = e3.useMemo(() => r5, Object.values(r5));
      return e3.createElement(o5.Provider, { value: c }, n4);
    }
    return r4.displayName = t6 + "Provider", [r4, function(r5) {
      const c = e3.useContext(o5);
      if (c)
        return c;
      if (n3 !== void 0)
        return n3;
      throw new Error(`\`${r5}\` must be used within \`${t6}\``);
    }];
  }
  function createContextScope(n3, o5 = []) {
    let r4 = [];
    const c = () => {
      const t6 = r4.map((t7) => /* @__PURE__ */ e3.createContext(t7));
      return function(o6) {
        const r5 = (o6 == null ? void 0 : o6[n3]) || t6;
        return e3.useMemo(() => ({ [`__scope${n3}`]: __spreadProps(__spreadValues({}, o6), { [n3]: r5 }) }), [o6, r5]);
      };
    };
    return c.scopeName = n3, [function(t6, o6) {
      const c2 = /* @__PURE__ */ e3.createContext(o6), u3 = r4.length;
      function s(t7) {
        const _a = t7, { scope: o7, children: r5 } = _a, s2 = __objRest(_a, ["scope", "children"]), i2 = (o7 == null ? void 0 : o7[n3][u3]) || c2, a3 = e3.useMemo(() => s2, Object.values(s2));
        return e3.createElement(i2.Provider, { value: a3 }, r5);
      }
      return r4 = [...r4, o6], s.displayName = t6 + "Provider", [s, function(r5, s2) {
        const i2 = (s2 == null ? void 0 : s2[n3][u3]) || c2, a3 = e3.useContext(i2);
        if (a3)
          return a3;
        if (o6 !== void 0)
          return o6;
        throw new Error(`\`${r5}\` must be used within \`${t6}\``);
      }];
    }, t3(c, ...o5)];
  }
  function t3(...t6) {
    const n3 = t6[0];
    if (t6.length === 1)
      return n3;
    const o5 = () => {
      const o6 = t6.map((e8) => ({ useScope: e8(), scopeName: e8.scopeName }));
      return function(t7) {
        const r4 = o6.reduce((e8, { useScope: n4, scopeName: o7 }) => __spreadValues(__spreadValues({}, e8), n4(t7)[`__scope${o7}`]), {});
        return e3.useMemo(() => ({ [`__scope${n3.scopeName}`]: r4 }), [r4]);
      };
    };
    return o5.scopeName = n3.scopeName, o5;
  }

  // node_modules/@radix-ui/react-label/dist/index.module.js
  var l4 = __toModule(require_react());
  var [i, a2] = createContext4("Label", { id: void 0, controlRef: { current: null } });
  var Label = /* @__PURE__ */ l4.forwardRef((o5, a3) => {
    const _a = o5, { htmlFor: c, id: u3 } = _a, s = __objRest(_a, ["htmlFor", "id"]), d3 = l4.useRef(null), f3 = l4.useRef(null), m4 = useComposedRefs(a3, f3), b4 = useId(u3);
    return l4.useEffect(() => {
      if (c) {
        const e8 = document.getElementById(c);
        if (f3.current && e8) {
          const t6 = () => e8.getAttribute("aria-labelledby"), r4 = [b4, t6()].filter(Boolean).join(" ");
          return e8.setAttribute("aria-labelledby", r4), d3.current = e8, () => {
            var r5;
            const o6 = (r5 = t6()) === null || r5 === void 0 ? void 0 : r5.replace(b4, "");
            o6 === "" ? e8.removeAttribute("aria-labelledby") : o6 && e8.setAttribute("aria-labelledby", o6);
          };
        }
      }
    }, [b4, c]), /* @__PURE__ */ l4.createElement(i, { id: b4, controlRef: d3 }, /* @__PURE__ */ l4.createElement(Primitive.span, _extends({ role: "label", id: b4 }, s, { ref: m4, onMouseDown: (e8) => {
      var t6;
      (t6 = o5.onMouseDown) === null || t6 === void 0 || t6.call(o5, e8), !e8.defaultPrevented && e8.detail > 1 && e8.preventDefault();
    }, onClick: (e8) => {
      var t6;
      if ((t6 = o5.onClick) === null || t6 === void 0 || t6.call(o5, e8), !d3.current || e8.defaultPrevented)
        return;
      const r4 = d3.current.contains(e8.target), l5 = e8.isTrusted === true;
      !r4 && l5 && (d3.current.click(), d3.current.focus());
    } })));
  });
  var useLabelContext = (e8) => {
    const t6 = a2("LabelConsumer"), { controlRef: r4 } = t6;
    return l4.useEffect(() => {
      e8 && (r4.current = e8);
    }, [e8, r4]), t6.id;
  };
  var Root = Label;

  // esbuild-css-modules-plugin-namespace:/tmp/tmp-36113-LRHUFdgOuMdK/freehand/src/components/colors/colors.module.css.js
  var digest2 = "5c6c6d09b67933d6fa0794247e1cb5da5603f7d934dee44aad70aef98adfba4a";
  var css3 = `._grid_bihe2_1 {
  display: flex;
  grid-column: span 2;
  margin-left: -4px;
}

._color_bihe2_7 {
  cursor: pointer;
  flex-grow: 2;
  border: none;
  height: 24px;
  width: 100%;
  padding: none;
}

._selected_bihe2_16 {
  border-bottom: 5px solid dodgerblue;
}
`;
  (function() {
    if (typeof document === "undefined") {
      return;
    }
    if (!document.getElementById(digest2)) {
      var el = document.createElement("style");
      el.id = digest2;
      el.textContent = css3;
      document.head.appendChild(el);
    }
  })();
  var colors_module_css_default = { "grid": "_grid_bihe2_1", "color": "_color_bihe2_7", "selected": "_selected_bihe2_16" };

  // src/components/colors/colors.tsx
  function Colors(props) {
    return /* @__PURE__ */ React5.createElement(React5.Fragment, null, /* @__PURE__ */ React5.createElement(Root, {
      htmlFor: props.name
    }, props.name), /* @__PURE__ */ React5.createElement("div", {
      className: colors_module_css_default.grid
    }, props.colors.map((color) => {
      return /* @__PURE__ */ React5.createElement("button", {
        key: color,
        className: color === props.color ? [colors_module_css_default.color, colors_module_css_default.selected].join(" ") : colors_module_css_default.color,
        style: {
          backgroundColor: color
        },
        onClick: () => props.onChange(color)
      });
    })));
  }

  // src/components/checkbox/checkbox.tsx
  var React6 = __toModule(require_react());

  // node_modules/@radix-ui/react-presence/dist/index.module.js
  var t4 = __toModule(require_react());
  var Presence = (u3) => {
    const { present: o5, children: i2 } = u3, s = function(n3) {
      const [u4, o6] = t4.useState(), i3 = t4.useRef({}), s2 = t4.useRef(n3), c2 = t4.useRef("none"), a4 = n3 ? "mounted" : "unmounted", [d3, m4] = function(e8, n4) {
        return t4.useReducer((e9, t6) => {
          const r4 = n4[e9][t6];
          return r4 != null ? r4 : e9;
        }, e8);
      }(a4, { mounted: { UNMOUNT: "unmounted", ANIMATION_OUT: "unmountSuspended" }, unmountSuspended: { MOUNT: "mounted", ANIMATION_END: "unmounted" }, unmounted: { MOUNT: "mounted" } });
      return t4.useEffect(() => {
        const e8 = r3(i3.current);
        c2.current = d3 === "mounted" ? e8 : "none";
      }, [d3]), useLayoutEffect7(() => {
        const e8 = i3.current, t6 = s2.current;
        if (t6 !== n3) {
          const u5 = c2.current, o7 = r3(e8);
          if (n3)
            m4("MOUNT");
          else if (o7 === "none" || (e8 == null ? void 0 : e8.display) === "none")
            m4("UNMOUNT");
          else {
            const e9 = u5 !== o7;
            m4(t6 && e9 ? "ANIMATION_OUT" : "UNMOUNT");
          }
          s2.current = n3;
        }
      }, [n3, m4]), useLayoutEffect7(() => {
        if (u4) {
          const e8 = (e9) => {
            const n5 = r3(i3.current).includes(e9.animationName);
            e9.target === u4 && n5 && m4("ANIMATION_END");
          }, n4 = (e9) => {
            e9.target === u4 && (c2.current = r3(i3.current));
          };
          return u4.addEventListener("animationstart", n4), u4.addEventListener("animationcancel", e8), u4.addEventListener("animationend", e8), () => {
            u4.removeEventListener("animationstart", n4), u4.removeEventListener("animationcancel", e8), u4.removeEventListener("animationend", e8);
          };
        }
        m4("ANIMATION_END");
      }, [u4, m4]), { isPresent: ["mounted", "unmountSuspended"].includes(d3), ref: t4.useCallback((e8) => {
        e8 && (i3.current = getComputedStyle(e8)), o6(e8);
      }, []) };
    }(o5), c = typeof i2 == "function" ? i2({ present: s.isPresent }) : t4.Children.only(i2), a3 = useComposedRefs(s.ref, c.ref);
    return typeof i2 == "function" || s.isPresent ? /* @__PURE__ */ t4.cloneElement(c, { ref: a3 }) : null;
  };
  function r3(e8) {
    return (e8 == null ? void 0 : e8.animationName) || "none";
  }
  Presence.displayName = "Presence";

  // node_modules/@radix-ui/react-use-size/dist/index.module.js
  var e4 = __toModule(require_react());
  function useSize(r4) {
    const [i2, t6] = e4.useState(void 0);
    return e4.useEffect(() => {
      if (r4) {
        const e8 = new ResizeObserver((e9) => {
          if (!Array.isArray(e9))
            return;
          if (!e9.length)
            return;
          const i3 = e9[0];
          let o5, n3;
          if ("borderBoxSize" in i3) {
            const e10 = i3.borderBoxSize, r5 = Array.isArray(e10) ? e10[0] : e10;
            o5 = r5.inlineSize, n3 = r5.blockSize;
          } else {
            const e10 = r4.getBoundingClientRect();
            o5 = e10.width, n3 = e10.height;
          }
          t6({ width: o5, height: n3 });
        });
        return e8.observe(r4, { box: "border-box" }), () => e8.unobserve(r4);
      }
      t6(void 0);
    }, [r4]), i2;
  }

  // node_modules/@radix-ui/react-use-previous/dist/index.module.js
  var e5 = __toModule(require_react());
  function usePrevious(r4) {
    const u3 = e5.useRef({ value: r4, previous: r4 });
    return e5.useMemo(() => (u3.current.value !== r4 && (u3.current.previous = u3.current.value, u3.current.value = r4), u3.current.previous), [r4]);
  }

  // node_modules/@radix-ui/react-use-callback-ref/dist/index.module.js
  var e6 = __toModule(require_react());
  function useCallbackRef(r4) {
    const t6 = e6.useRef(r4);
    return e6.useEffect(() => {
      t6.current = r4;
    }), e6.useMemo(() => (...e8) => {
      var r5;
      return (r5 = t6.current) === null || r5 === void 0 ? void 0 : r5.call(t6, ...e8);
    }, []);
  }

  // node_modules/@radix-ui/react-use-controllable-state/dist/index.module.js
  var t5 = __toModule(require_react());
  function useControllableState({ prop: o5, defaultProp: r4, onChange: n3 = () => {
  } }) {
    const [a3, u3] = function({ defaultProp: o6, onChange: r5 }) {
      const n4 = t5.useState(o6), [a4] = n4, u4 = t5.useRef(a4), c2 = useCallbackRef(r5);
      return t5.useEffect(() => {
        u4.current !== a4 && (c2(a4), u4.current = a4);
      }, [a4, u4, c2]), n4;
    }({ defaultProp: r4, onChange: n3 }), c = o5 !== void 0, f3 = c ? o5 : a3, l5 = useCallbackRef(n3);
    return [f3, t5.useCallback((e8) => {
      if (c) {
        const t6 = e8, r5 = typeof e8 == "function" ? t6(o5) : e8;
        r5 !== o5 && l5(r5);
      } else
        u3(e8);
    }, [c, o5, u3, l5])];
  }

  // node_modules/@radix-ui/primitive/dist/index.module.js
  function composeEventHandlers(e8, n3, { checkForDefaultPrevented: t6 = true } = {}) {
    return function(r4) {
      if (e8 == null || e8(r4), t6 === false || !r4.defaultPrevented)
        return n3 == null ? void 0 : n3(r4);
    };
  }

  // node_modules/@radix-ui/react-checkbox/dist/index.module.js
  var d2 = __toModule(require_react());
  var [u, p] = createContextScope("Checkbox");
  var [m2, b2] = u("Checkbox");
  var Checkbox = /* @__PURE__ */ d2.forwardRef((t6, o5) => {
    const _a = t6, { __scopeCheckbox: a3, "aria-labelledby": i2, name: u3, checked: p3, defaultChecked: b4, required: k, disabled: C2, value: y2 = "on", onCheckedChange: v2 } = _a, E2 = __objRest(_a, ["__scopeCheckbox", "aria-labelledby", "name", "checked", "defaultChecked", "required", "disabled", "value", "onCheckedChange"]), [w3, g2] = d2.useState(null), I2 = useComposedRefs(o5, (e8) => g2(e8)), R3 = useLabelContext(w3), D2 = i2 || R3, P2 = d2.useRef(false), _2 = !w3 || Boolean(w3.closest("form")), [q = false, K3] = useControllableState({ prop: p3, defaultProp: b4, onChange: v2 });
    return d2.createElement(m2, { scope: a3, state: q, disabled: C2 }, /* @__PURE__ */ d2.createElement(Primitive.button, _extends({ type: "button", role: "checkbox", "aria-checked": x(q) ? "mixed" : q, "aria-labelledby": D2, "aria-required": k, "data-state": h2(q), "data-disabled": C2 ? "" : void 0, disabled: C2, value: y2 }, E2, { ref: I2, onKeyDown: composeEventHandlers(t6.onKeyDown, (e8) => {
      e8.key === "Enter" && e8.preventDefault();
    }), onClick: composeEventHandlers(t6.onClick, (e8) => {
      K3((e9) => !!x(e9) || !e9), _2 && (P2.current = e8.isPropagationStopped(), P2.current || e8.stopPropagation());
    }) })), _2 && /* @__PURE__ */ d2.createElement(f, { control: w3, bubbles: !P2.current, name: u3, value: y2, checked: q, required: k, disabled: C2, style: { transform: "translateX(-100%)" } }));
  });
  var CheckboxIndicator = /* @__PURE__ */ d2.forwardRef((r4, o5) => {
    const _a = r4, { __scopeCheckbox: a3, forceMount: n3 } = _a, c = __objRest(_a, ["__scopeCheckbox", "forceMount"]), i2 = b2("CheckboxIndicator", a3);
    return d2.createElement(Presence, { present: n3 || x(i2.state) || i2.state === true }, /* @__PURE__ */ d2.createElement(Primitive.span, _extends({ "data-state": h2(i2.state), "data-disabled": i2.disabled ? "" : void 0 }, c, { ref: o5, style: __spreadValues({ pointerEvents: "none" }, r4.style) })));
  });
  var f = (e8) => {
    const _a = e8, { control: t6, checked: r4, bubbles: n3 = true } = _a, c = __objRest(_a, ["control", "checked", "bubbles"]), i2 = d2.useRef(null), s = usePrevious(r4), u3 = useSize(t6);
    return d2.useEffect(() => {
      const e9 = i2.current, t7 = window.HTMLInputElement.prototype, o5 = Object.getOwnPropertyDescriptor(t7, "checked").set;
      if (s !== r4 && o5) {
        const t8 = new Event("click", { bubbles: n3 });
        e9.indeterminate = x(r4), o5.call(e9, !x(r4) && r4), e9.dispatchEvent(t8);
      }
    }, [s, r4, n3]), /* @__PURE__ */ d2.createElement("input", _extends({ type: "checkbox", "aria-hidden": true, defaultChecked: !x(r4) && r4 }, c, { tabIndex: -1, ref: i2, style: __spreadProps(__spreadValues(__spreadValues({}, e8.style), u3), { position: "absolute", pointerEvents: "none", opacity: 0, margin: 0 }) }));
  };
  function x(e8) {
    return e8 === "indeterminate";
  }
  function h2(e8) {
    return x(e8) ? "indeterminate" : e8 ? "checked" : "unchecked";
  }
  var Root2 = Checkbox;
  var Indicator = CheckboxIndicator;

  // esbuild-css-modules-plugin-namespace:/tmp/tmp-36113-JANkrBXgSRHh/freehand/src/components/checkbox/checkbox.module.css.js
  var digest3 = "5b5da856c9d209989672878c7eecea98820dd93da4075f55c02ff7c924250140";
  var css4 = `._root_hcu64_1 {
  position: relative;
  flex-grow: 2;
  max-width: 200px;
  display: flex;
  height: 16px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
}

._root_hcu64_1:disabled {
  opacity: 0.5;
}
._root_hcu64_1:disabled::after {
  background-color: gainsboro;
  opacity: 1;
}

._root_hcu64_1:focus {
  outline: none;
}

._root_hcu64_1:focus::after {
  border: 2px solid dodgerblue;
}

._root_hcu64_1::after {
  content: '';
  position: absolute;
  left: 0px;
  top: 0px;
  bottom: 0px;
  width: 16px;
  height: 16px;
  border: 1px solid gainsboro;
  border-radius: 2px;
  box-sizing: border-box;
}

._indicator_hcu64_42 {
  position: initial;
  height: 16px;
  width: 16px;
  border-radius: 2px;
  box-sizing: border-box;
  background-color: dodgerblue;
  border: 1px solid dodgerblue;
  z-index: 2;
}
`;
  (function() {
    if (typeof document === "undefined") {
      return;
    }
    if (!document.getElementById(digest3)) {
      var el = document.createElement("style");
      el.id = digest3;
      el.textContent = css4;
      document.head.appendChild(el);
    }
  })();
  var checkbox_module_css_default = { "root": "_root_hcu64_1", "indicator": "_indicator_hcu64_42" };

  // src/components/checkbox/checkbox.tsx
  function Checkbox2(props) {
    return /* @__PURE__ */ React6.createElement(React6.Fragment, null, /* @__PURE__ */ React6.createElement(Root, {
      dir: "ltr",
      htmlFor: props.name
    }, props.name), /* @__PURE__ */ React6.createElement(Root2, __spreadProps(__spreadValues({}, props), {
      dir: "ltr",
      className: checkbox_module_css_default.root
    }), /* @__PURE__ */ React6.createElement(Indicator, {
      className: checkbox_module_css_default.indicator
    })), /* @__PURE__ */ React6.createElement("div", null));
  }

  // src/components/select/select.tsx
  var React7 = __toModule(require_react());

  // esbuild-css-modules-plugin-namespace:/tmp/tmp-36113-8qDdb4177nUN/freehand/src/components/select/select.module.css.js
  var digest4 = "5c9b75b4537a5c5e0714fc5c6b8c1ff34eea03fc672b0e94957c0c30a27dfe76";
  var css5 = `._select_1eg20_1 {
  grid-column: 2 / span 2;
  padding: 0;
}

._select_1eg20_1 select {
  position: relative;
  display: flex;
  height: 30px;
  width: calc(100% + 6px);
  background: none;
  border: none;
  cursor: pointer;
  border-radius: none;
  padding: 0;
  margin-left: -6px;
  outline: none;
  font: inherit;
  border: 2px solid transparent;
}

._select_1eg20_1 select:focus {
  outline: none;
  border: 2px solid dodgerblue;
}
`;
  (function() {
    if (typeof document === "undefined") {
      return;
    }
    if (!document.getElementById(digest4)) {
      var el = document.createElement("style");
      el.id = digest4;
      el.textContent = css5;
      document.head.appendChild(el);
    }
  })();
  var select_module_css_default = { "select": "_select_1eg20_1" };

  // src/components/select/select.tsx
  function Select({
    onValueChange,
    onDoubleClick,
    name,
    value,
    children
  }) {
    const handleValueChange = React7.useCallback((e8) => {
      onValueChange == null ? void 0 : onValueChange(e8.currentTarget.value);
    }, [onValueChange]);
    return /* @__PURE__ */ React7.createElement(React7.Fragment, null, /* @__PURE__ */ React7.createElement(Root, {
      dir: "ltr",
      htmlFor: name,
      onDoubleClick
    }, name), /* @__PURE__ */ React7.createElement("div", {
      className: select_module_css_default.select
    }, /* @__PURE__ */ React7.createElement("select", {
      name,
      value,
      onChange: handleValueChange
    }, children)));
  }

  // src/components/slider/slider.tsx
  var React8 = __toModule(require_react());

  // node_modules/@radix-ui/react-collection/dist/index.module.js
  var import_react51 = __toModule(require_react());
  function createCollection(c) {
    const n3 = c + "CollectionProvider", [l5, i2] = createContextScope(n3), [f3, a3] = l5(n3, { collectionRef: { current: null }, itemMap: new Map() }), u3 = (e8) => {
      const { scope: r4, children: t6 } = e8, c2 = import_react51.default.useRef(null), n4 = import_react51.default.useRef(new Map()).current;
      return import_react51.default.createElement(f3, { scope: r4, itemMap: n4, collectionRef: c2 }, t6);
    }, m4 = c + "CollectionSlot", s = /* @__PURE__ */ import_react51.default.forwardRef((t6, c2) => {
      const { scope: n4, children: l6 } = t6, i3 = a3(m4, n4), f4 = useComposedRefs(c2, i3.collectionRef);
      return import_react51.default.createElement(Slot, { ref: f4 }, l6);
    }), p3 = c + "CollectionItemSlot", d3 = "data-radix-collection-item", R3 = /* @__PURE__ */ import_react51.default.forwardRef((t6, c2) => {
      const _a = t6, { scope: n4, children: l6 } = _a, i3 = __objRest(_a, ["scope", "children"]), f4 = import_react51.default.useRef(null), u4 = useComposedRefs(c2, f4), m5 = a3(p3, n4);
      return import_react51.default.useEffect(() => (m5.itemMap.set(f4, __spreadValues({ ref: f4 }, i3)), () => {
        m5.itemMap.delete(f4);
      })), /* @__PURE__ */ import_react51.default.createElement(Slot, { [d3]: "", ref: u4 }, l6);
    });
    return [{ Provider: u3, Slot: s, ItemSlot: R3 }, function(e8) {
      const r4 = a3(c + "CollectionConsumer", e8);
      return import_react51.default.useCallback(() => {
        const e9 = r4.collectionRef.current;
        if (!e9)
          return [];
        const t6 = Array.from(e9.querySelectorAll(`[${d3}]`));
        return Array.from(r4.itemMap.values()).sort((e10, r5) => t6.indexOf(e10.ref.current) - t6.indexOf(r5.ref.current));
      }, [r4.collectionRef, r4.itemMap]);
    }, i2];
  }

  // node_modules/@radix-ui/react-use-direction/dist/index.module.js
  var e7 = __toModule(require_react());
  function useDirection(t6, n3) {
    const [r4, o5] = e7.useState("ltr"), [i2, u3] = e7.useState(), c = e7.useRef(0);
    return e7.useEffect(() => {
      if (n3 === void 0 && t6 != null && t6.parentElement) {
        const e8 = getComputedStyle(t6.parentElement);
        u3(e8);
      }
    }, [t6, n3]), e7.useEffect(() => (n3 === void 0 && function e8() {
      c.current = requestAnimationFrame(() => {
        const t7 = i2 == null ? void 0 : i2.direction;
        t7 && o5(t7), e8();
      });
    }(), () => cancelAnimationFrame(c.current)), [i2, n3, o5]), n3 || r4;
  }

  // node_modules/@radix-ui/number/dist/index.module.js
  function clamp(t6, [a3, n3]) {
    return Math.min(n3, Math.max(a3, t6));
  }

  // node_modules/@radix-ui/react-slider/dist/index.module.js
  var u2 = __toModule(require_react());
  var m3 = ["PageUp", "PageDown"];
  var f2 = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"];
  var p2 = { ltr: ["ArrowDown", "Home", "ArrowLeft", "PageDown"], rtl: ["ArrowDown", "Home", "ArrowRight", "PageDown"] };
  var [S2, h3, v] = createCollection("Slider");
  var [w2, g] = createContextScope("Slider", [v]);
  var [x2, b3] = w2("Slider");
  var Slider = /* @__PURE__ */ u2.forwardRef((e8, t6) => {
    const _a = e8, { name: n3, min: r4 = 0, max: o5 = 100, step: a3 = 1, orientation: d3 = "horizontal", disabled: p3 = false, minStepsBetweenThumbs: h4 = 0, defaultValue: v2 = [r4], value: w3, onValueChange: g2 = () => {
    } } = _a, b4 = __objRest(_a, ["name", "min", "max", "step", "orientation", "disabled", "minStepsBetweenThumbs", "defaultValue", "value", "onValueChange"]), [E2, y2] = u2.useState(null), _2 = useComposedRefs(t6, (e9) => y2(e9)), M2 = u2.useRef(new Set()), K3 = u2.useRef(0), T2 = d3 === "horizontal", k = !E2 || Boolean(E2.closest("form")), C2 = T2 ? R2 : D, [I2 = [], z] = useControllableState({ prop: w3, defaultProp: v2, onChange: (e9) => {
      var t7;
      (t7 = [...M2.current][K3.current]) === null || t7 === void 0 || t7.focus(), g2(e9);
    } });
    function A2(e9, t7) {
      const n4 = function(e10) {
        return (String(e10).split(".")[1] || "").length;
      }(a3), i2 = function(e10, t8) {
        const n5 = Math.pow(10, t8);
        return Math.round(e10 * n5) / n5;
      }(Math.round((e9 - r4) / a3) * a3 + r4, n4), l5 = clamp(i2, [r4, o5]);
      z((e10 = []) => {
        const n5 = function(e11 = [], t8, n6) {
          const r5 = [...e11];
          return r5[n6] = t8, r5.sort((e12, t9) => e12 - t9);
        }(e10, l5, t7);
        return function(e11, t8) {
          if (t8 > 0) {
            const n6 = function(e12) {
              return e12.slice(0, -1).map((t9, n7) => e12[n7 + 1] - t9);
            }(e11);
            return Math.min(...n6) >= t8;
          }
          return true;
        }(n5, h4 * a3) ? (K3.current = n5.indexOf(l5), String(n5) === String(e10) ? e10 : n5) : e10;
      });
    }
    return u2.createElement(x2, { scope: e8.__scopeSlider, disabled: p3, min: r4, max: o5, valueIndexToChangeRef: K3, thumbs: M2.current, values: I2, orientation: d3 }, /* @__PURE__ */ u2.createElement(S2.Provider, { scope: e8.__scopeSlider }, /* @__PURE__ */ u2.createElement(S2.Slot, { scope: e8.__scopeSlider }, /* @__PURE__ */ u2.createElement(C2, _extends({ "aria-disabled": p3, "data-disabled": p3 ? "" : void 0 }, b4, { ref: _2, min: r4, max: o5, onSlideStart: p3 ? void 0 : function(e9) {
      A2(e9, function(e10, t7) {
        if (e10.length === 1)
          return 0;
        const n4 = e10.map((e11) => Math.abs(e11 - t7)), r5 = Math.min(...n4);
        return n4.indexOf(r5);
      }(I2, e9));
    }, onSlideMove: p3 ? void 0 : function(e9) {
      A2(e9, K3.current);
    }, onHomeKeyDown: () => !p3 && A2(r4, 0), onEndKeyDown: () => !p3 && A2(o5, I2.length - 1), onStepKeyDown: ({ event: e9, direction: t7 }) => {
      if (!p3) {
        const n4 = m3.includes(e9.key) || e9.shiftKey && f2.includes(e9.key) ? 10 : 1, r5 = K3.current;
        A2(I2[r5] + a3 * n4 * t7, r5);
      }
    } })))), k && I2.map((e9, t7) => /* @__PURE__ */ u2.createElement(P, { key: t7, name: n3 ? n3 + (I2.length > 1 ? "[]" : "") : void 0, value: e9 })));
  });
  var [E, y] = w2("Slider", { startEdge: "left", endEdge: "right", size: "width", direction: 1 });
  var R2 = /* @__PURE__ */ u2.forwardRef((e8, t6) => {
    const _a = e8, { min: n3, max: r4, dir: i2, onSlideStart: a3, onSlideMove: d3, onStepKeyDown: s } = _a, m4 = __objRest(_a, ["min", "max", "dir", "onSlideStart", "onSlideMove", "onStepKeyDown"]), [f3, S3] = u2.useState(null), h4 = useComposedRefs(t6, (e9) => S3(e9)), v2 = u2.useRef(), w3 = useDirection(f3, i2), g2 = w3 === "ltr";
    function x3(e9) {
      const t7 = v2.current || f3.getBoundingClientRect(), o5 = T([0, t7.width], g2 ? [n3, r4] : [r4, n3]);
      return v2.current = t7, o5(e9 - t7.left);
    }
    return u2.createElement(E, { scope: e8.__scopeSlider, startEdge: g2 ? "left" : "right", endEdge: g2 ? "right" : "left", direction: g2 ? 1 : -1, size: "width" }, /* @__PURE__ */ u2.createElement(_, _extends({ "data-orientation": "horizontal" }, m4, { ref: h4, style: __spreadProps(__spreadValues({}, m4.style), { "--radix-slider-thumb-transform": "translateX(-50%)" }), onSlideStart: (e9) => {
      const t7 = x3(e9.clientX);
      a3 == null || a3(t7);
    }, onSlideMove: (e9) => {
      const t7 = x3(e9.clientX);
      d3 == null || d3(t7);
    }, onSlideEnd: () => v2.current = void 0, onStepKeyDown: (e9) => {
      const t7 = p2[w3].includes(e9.key);
      s == null || s({ event: e9, direction: t7 ? -1 : 1 });
    } })));
  });
  var D = /* @__PURE__ */ u2.forwardRef((e8, t6) => {
    const _a = e8, { min: n3, max: r4, onSlideStart: o5, onSlideMove: i2, onStepKeyDown: a3 } = _a, d3 = __objRest(_a, ["min", "max", "onSlideStart", "onSlideMove", "onStepKeyDown"]), s = u2.useRef(null), m4 = useComposedRefs(t6, s), f3 = u2.useRef();
    function S3(e9) {
      const t7 = f3.current || s.current.getBoundingClientRect(), o6 = T([0, t7.height], [r4, n3]);
      return f3.current = t7, o6(e9 - t7.top);
    }
    return u2.createElement(E, { scope: e8.__scopeSlider, startEdge: "bottom", endEdge: "top", size: "height", direction: 1 }, /* @__PURE__ */ u2.createElement(_, _extends({ "data-orientation": "vertical" }, d3, { ref: m4, style: __spreadProps(__spreadValues({}, d3.style), { "--radix-slider-thumb-transform": "translateY(50%)" }), onSlideStart: (e9) => {
      const t7 = S3(e9.clientY);
      o5 == null || o5(t7);
    }, onSlideMove: (e9) => {
      const t7 = S3(e9.clientY);
      i2 == null || i2(t7);
    }, onSlideEnd: () => f3.current = void 0, onStepKeyDown: (e9) => {
      const t7 = p2.ltr.includes(e9.key);
      a3 == null || a3({ event: e9, direction: t7 ? -1 : 1 });
    } })));
  });
  var _ = /* @__PURE__ */ u2.forwardRef((e8, n3) => {
    const _a = e8, { __scopeSlider: r4, onSlideStart: o5, onSlideMove: i2, onSlideEnd: a3, onHomeKeyDown: l5, onEndKeyDown: s, onStepKeyDown: p3 } = _a, S3 = __objRest(_a, ["__scopeSlider", "onSlideStart", "onSlideMove", "onSlideEnd", "onHomeKeyDown", "onEndKeyDown", "onStepKeyDown"]), h4 = b3("Slider", r4);
    return u2.createElement(Primitive.span, _extends({}, S3, { ref: n3, onKeyDown: composeEventHandlers(e8.onKeyDown, (e9) => {
      e9.key === "Home" ? (l5(e9), e9.preventDefault()) : e9.key === "End" ? (s(e9), e9.preventDefault()) : m3.concat(f2).includes(e9.key) && (p3(e9), e9.preventDefault());
    }), onPointerDown: composeEventHandlers(e8.onPointerDown, (e9) => {
      const t6 = e9.target;
      t6.setPointerCapture(e9.pointerId), e9.preventDefault(), h4.thumbs.has(t6) ? t6.focus() : o5(e9);
    }), onPointerMove: composeEventHandlers(e8.onPointerMove, (e9) => {
      e9.target.hasPointerCapture(e9.pointerId) && i2(e9);
    }), onPointerUp: composeEventHandlers(e8.onPointerUp, (e9) => {
      const t6 = e9.target;
      t6.hasPointerCapture(e9.pointerId) && (t6.releasePointerCapture(e9.pointerId), a3(e9));
    }) }));
  });
  var SliderTrack = /* @__PURE__ */ u2.forwardRef((e8, n3) => {
    const _a = e8, { __scopeSlider: r4 } = _a, o5 = __objRest(_a, ["__scopeSlider"]), i2 = b3("SliderTrack", r4);
    return u2.createElement(Primitive.span, _extends({ "data-disabled": i2.disabled ? "" : void 0, "data-orientation": i2.orientation }, o5, { ref: n3 }));
  });
  var SliderRange = /* @__PURE__ */ u2.forwardRef((e8, n3) => {
    const _a = e8, { __scopeSlider: r4 } = _a, o5 = __objRest(_a, ["__scopeSlider"]), i2 = b3("SliderRange", r4), a3 = y("SliderRange", r4), d3 = u2.useRef(null), s = useComposedRefs(n3, d3), m4 = i2.values.length, f3 = i2.values.map((e9) => K2(e9, i2.min, i2.max)), p3 = m4 > 1 ? Math.min(...f3) : 0, S3 = 100 - Math.max(...f3);
    return u2.createElement(Primitive.span, _extends({ "data-orientation": i2.orientation, "data-disabled": i2.disabled ? "" : void 0 }, o5, { ref: s, style: __spreadProps(__spreadValues({}, e8.style), { [a3.startEdge]: p3 + "%", [a3.endEdge]: S3 + "%" }) }));
  });
  var SliderThumb = /* @__PURE__ */ u2.forwardRef((e8, t6) => {
    const n3 = h3(e8.__scopeSlider), [r4, o5] = u2.useState(null), i2 = useComposedRefs(t6, (e9) => o5(e9)), a3 = u2.useMemo(() => r4 ? n3().findIndex((e9) => e9.ref.current === r4) : -1, [n3, r4]);
    return u2.createElement(M, _extends({}, e8, { ref: i2, index: a3 }));
  });
  var M = /* @__PURE__ */ u2.forwardRef((e8, r4) => {
    const _a = e8, { __scopeSlider: o5, index: i2 } = _a, a3 = __objRest(_a, ["__scopeSlider", "index"]), s = b3("SliderThumb", o5), m4 = y("SliderThumb", o5), [f3, p3] = u2.useState(null), h4 = useComposedRefs(r4, (e9) => p3(e9)), v2 = useSize(f3), w3 = s.values[i2], g2 = w3 === void 0 ? 0 : K2(w3, s.min, s.max), x3 = function(e9, t6) {
      return t6 > 2 ? `Value ${e9 + 1} of ${t6}` : t6 === 2 ? ["Minimum", "Maximum"][e9] : void 0;
    }(i2, s.values.length), E2 = v2 == null ? void 0 : v2[m4.size], R3 = E2 ? function(e9, t6, n3) {
      const r5 = e9 / 2, o6 = T([0, 50], [0, r5]);
      return (r5 - o6(t6) * n3) * n3;
    }(E2, g2, m4.direction) : 0;
    return u2.useEffect(() => {
      if (f3)
        return s.thumbs.add(f3), () => {
          s.thumbs.delete(f3);
        };
    }, [f3, s.thumbs]), /* @__PURE__ */ u2.createElement("span", { style: { transform: "var(--radix-slider-thumb-transform)", position: "absolute", [m4.startEdge]: `calc(${g2}% + ${R3}px)` } }, /* @__PURE__ */ u2.createElement(S2.ItemSlot, { scope: e8.__scopeSlider }, /* @__PURE__ */ u2.createElement(Primitive.span, _extends({ role: "slider", "aria-label": e8["aria-label"] || x3, "aria-valuemin": s.min, "aria-valuenow": w3, "aria-valuemax": s.max, "aria-orientation": s.orientation, "data-orientation": s.orientation, "data-disabled": s.disabled ? "" : void 0, tabIndex: s.disabled ? void 0 : 0 }, a3, { ref: h4, style: w3 === void 0 ? { display: "none" } : e8.style, onFocus: composeEventHandlers(e8.onFocus, () => {
      s.valueIndexToChangeRef.current = i2;
    }) }))));
  });
  var P = (e8) => {
    const _a = e8, { value: t6 } = _a, n3 = __objRest(_a, ["value"]), o5 = u2.useRef(null), i2 = usePrevious(t6);
    return u2.useEffect(() => {
      const e9 = o5.current, n4 = window.HTMLInputElement.prototype, r4 = Object.getOwnPropertyDescriptor(n4, "value").set;
      if (i2 !== t6 && r4) {
        const n5 = new Event("input", { bubbles: true });
        r4.call(e9, t6), e9.dispatchEvent(n5);
      }
    }, [i2, t6]), /* @__PURE__ */ u2.createElement("input", _extends({ style: { display: "none" } }, n3, { ref: o5, defaultValue: t6 }));
  };
  function K2(e8, t6, n3) {
    return 100 / (n3 - t6) * (e8 - t6);
  }
  function T(e8, t6) {
    return (n3) => {
      if (e8[0] === e8[1] || t6[0] === t6[1])
        return t6[0];
      const r4 = (t6[1] - t6[0]) / (e8[1] - e8[0]);
      return t6[0] + r4 * (n3 - e8[0]);
    };
  }
  var Root3 = Slider;
  var Track = SliderTrack;
  var Range = SliderRange;
  var Thumb = SliderThumb;

  // esbuild-css-modules-plugin-namespace:/tmp/tmp-36113-W4qjTNNdhOxJ/freehand/src/components/slider/slider.module.css.js
  var digest5 = "79a9062af00b87ae1b086312d3402cef0bdd28eb1adb62e58f35ae08d39805a2";
  var css6 = `._root_1bglo_1 {
  max-width: 200px;
  height: 16px;
  position: relative;
  display: flex;
  align-items: center;
  flex-shrink: 0;
  flex-grow: 1;
  user-select: none;
  touch-action: none;
}

._range_1bglo_13 {
  position: absolute;
  height: 3px;
  background-color: dodgerblue;
  border-radius: 5px;
}

._track_1bglo_20 {
  position: relative;
  height: 3px;
  flex-grow: 1;
  background-color: gainsboro;
  border-radius: 5px;
}

._thumb_1bglo_28 {
  position: relative;
  height: 4px;
  width: 4px;
  outline: none;
}

._thumbBall_1bglo_35 {
  display: block;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
}

._thumbBall_1bglo_35::after {
  display: block;
  content: '';
  width: 12px;
  height: 12px;
  border-radius: 100%;
  background-color: white;
  border: 2px solid dodgerblue;
  transform: scale(1);
  transition: all 0.12s;
}

._thumb_1bglo_28:focus > ._thumbBall_1bglo_35::after {
  background-color: dodgerblue;
}

._numberInput_1bglo_60 {
  font-family: inherit;
  font-size: 12px;
  border: none;
  width: 40px;
  text-align: right;
  padding: 4px 4px;
}

._numberInput_1bglo_60::-webkit-outer-spin-button,
._numberInput_1bglo_60::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

._numberInput_1bglo_60:focus {
  border-radius: 2px;
  outline: 2px solid dodgerblue;
}
`;
  (function() {
    if (typeof document === "undefined") {
      return;
    }
    if (!document.getElementById(digest5)) {
      var el = document.createElement("style");
      el.id = digest5;
      el.textContent = css6;
      document.head.appendChild(el);
    }
  })();
  var slider_module_css_default = { "root": "_root_1bglo_1", "range": "_range_1bglo_13", "track": "_track_1bglo_20", "thumb": "_thumb_1bglo_28", "thumbBall": "_thumbBall_1bglo_35", "numberInput": "_numberInput_1bglo_60" };

  // src/components/slider/slider.tsx
  function Slider2(_a) {
    var _b = _a, {
      onDoubleClick,
      onPointerUp,
      onPointerDown,
      onValueChange,
      min,
      max,
      step,
      label,
      value = [0]
    } = _b, props = __objRest(_b, [
      "onDoubleClick",
      "onPointerUp",
      "onPointerDown",
      "onValueChange",
      "min",
      "max",
      "step",
      "label",
      "value"
    ]);
    const handleValueChange = React8.useCallback((e8) => {
      onValueChange == null ? void 0 : onValueChange([+e8.currentTarget.value]);
    }, [onValueChange]);
    return /* @__PURE__ */ React8.createElement(React8.Fragment, null, /* @__PURE__ */ React8.createElement(Root, {
      dir: "ltr",
      htmlFor: props.name,
      onDoubleClick
    }, props.name), /* @__PURE__ */ React8.createElement(Root3, __spreadProps(__spreadValues({}, props), {
      className: slider_module_css_default.root,
      dir: "ltr",
      min,
      max,
      step,
      value,
      onPointerDown,
      onPointerUp,
      onValueChange
    }), /* @__PURE__ */ React8.createElement(Track, {
      className: slider_module_css_default.track
    }, /* @__PURE__ */ React8.createElement(Range, {
      className: slider_module_css_default.range
    })), value.map((_2, i2) => /* @__PURE__ */ React8.createElement(Thumb, {
      className: slider_module_css_default.thumb,
      key: i2
    }, /* @__PURE__ */ React8.createElement("div", {
      className: slider_module_css_default.thumbBall
    })))), label ? /* @__PURE__ */ React8.createElement("span", {
      style: { textAlign: "right" }
    }, label) : /* @__PURE__ */ React8.createElement("input", {
      className: slider_module_css_default.numberInput,
      type: "number",
      value: value[0],
      min,
      max,
      step,
      onChange: handleValueChange
    }));
  }

  // esbuild-css-modules-plugin-namespace:/tmp/tmp-36113-3Mn6uAuSNH1b/freehand/src/components/controls/controls.module.css.js
  var digest6 = "58ed9a2094b8c760c4e6adbcb7164787b05308fbaccc5c24e577a05e54e175e9";
  var css7 = `._container_1l8m7_1 {
  position: fixed;
  width: min(100%, 320px);
  top: 48px;
  left: 0px;
  padding: 12px;
  background-color: rgba(255, 255, 255, 0.95);
  border-bottom-right-radius: 16px;
  box-shadow: 0px 0px 8px -4px rgba(0, 0, 0, 0.16),
    0px 0px 36px 0px rgba(0, 0, 0, 0.08);
  z-index: 100;
  transform: translate(-100%, 0px);
}

._open_1l8m7_15 {
  transform: translate(0%, 0px);
  transition: transform 0.2s;
}

._inputs_1l8m7_20 {
  display: grid;
  grid-template-columns: 96px 1fr auto;
  grid-auto-rows: 32px;
  align-items: center;
  column-gap: 16px;
}

._colors_1l8m7_28 {
  padding: 12px 0;
}

hr {
  grid-column: 1 / span 3;
  height: 1px;
  border: none;
  background-color: gainsboro;
  width: calc(100% + 24px);
  margin-left: -12px;
}

._buttonsRow_1l8m7_41 {
  display: flex;
  height: 40px;
}

._rowButton_1l8m7_46 {
  cursor: pointer;
  flex-grow: 2;
  font-family: 'Recursive', sans-serif;
  border: none;
  background-color: transparent;
  border: 2px solid transparent;
}

._rowButton_1l8m7_46:hover {
  color: dodgerblue;
}

._rowButton_1l8m7_46:focus {
  outline: none;
  border: 2px solid dodgerblue;
}
`;
  (function() {
    if (typeof document === "undefined") {
      return;
    }
    if (!document.getElementById(digest6)) {
      var el = document.createElement("style");
      el.id = digest6;
      el.textContent = css7;
      document.head.appendChild(el);
    }
  })();
  var controls_module_css_default = { "container": "_container_1l8m7_1", "open": "_open_1l8m7_15", "inputs": "_inputs_1l8m7_20", "colors": "_colors_1l8m7_28", "buttonsRow": "_buttonsRow_1l8m7_41", "rowButton": "_rowButton_1l8m7_46" };

  // src/components/controls/controls.tsx
  var COLORS = [
    "#000000",
    "#ffc107",
    "#ff5722",
    "#e91e63",
    "#673ab7",
    "#00bcd4",
    "#efefef"
  ];
  var EASINGS2 = [
    "linear",
    "easeInQuad",
    "easeOutQuad",
    "easeInOutQuad",
    "easeInCubic",
    "easeOutCubic",
    "easeInOutCubic",
    "easeInQuart",
    "easeOutQuart",
    "easeInOutQuart",
    "easeInQuint",
    "easeOutQuint",
    "easeInOutQuint",
    "easeInSine",
    "easeOutSine",
    "easeInOutSine",
    "easeInExpo",
    "easeOutExpo",
    "easeInOutExpo"
  ];
  var appStateSelector = (s) => s.appState;
  function Controls() {
    const appState = useAppState(appStateSelector);
    const { style } = appState;
    const handleSizeChangeStart = React9.useCallback(() => {
      app.setSnapshot();
    }, []);
    const handleSizeChange = React9.useCallback((v2) => {
      app.patchStyleForAllShapes({ size: v2[0] });
    }, []);
    const handleStrokeWidthChangeStart = React9.useCallback(() => {
      app.setSnapshot();
    }, []);
    const handleStrokeWidthChange = React9.useCallback((v2) => {
      app.patchStyleForAllShapes({ strokeWidth: v2[0] });
    }, []);
    const handleThinningChangeStart = React9.useCallback(() => {
      app.setSnapshot();
    }, []);
    const handleThinningChange = React9.useCallback((v2) => {
      app.patchStyleForAllShapes({ thinning: v2[0] });
    }, []);
    const handleStreamlineChangeStart = React9.useCallback(() => {
      app.setSnapshot();
    }, []);
    const handleStreamlineChange = React9.useCallback((v2) => {
      app.patchStyleForAllShapes({ streamline: v2[0] });
    }, []);
    const handleSmoothingChangeStart = React9.useCallback(() => {
      app.setSnapshot();
    }, []);
    const handleSmoothingChange = React9.useCallback((v2) => {
      app.patchStyleForAllShapes({ smoothing: v2[0] });
    }, []);
    const handleEasingChange = React9.useCallback((easing) => {
      app.patchStyleForAllShapes({ easing });
    }, []);
    const handleCapStartChange = React9.useCallback((v2) => {
      app.setNextStyleForAllShapes({ capStart: !!v2 });
    }, []);
    const handleTaperStartChangeStart = React9.useCallback(() => {
      app.setSnapshot();
    }, []);
    const handleTaperStartChange = React9.useCallback((v2) => {
      app.patchStyleForAllShapes({ taperStart: v2[0] === 100 ? true : v2[0] });
    }, []);
    const handleEasingStartChange = React9.useCallback((easing) => {
      app.patchStyleForAllShapes({ easingStart: easing });
    }, []);
    const handleCapEndChange = React9.useCallback((v2) => {
      app.setNextStyleForAllShapes({ capEnd: !!v2 });
    }, []);
    const handleTaperEndChangeStart = React9.useCallback(() => {
      app.setSnapshot();
    }, []);
    const handleTaperEndChange = React9.useCallback((v2) => {
      app.patchStyleForAllShapes({ taperEnd: v2[0] === 100 ? true : v2[0] });
    }, []);
    const handleEasingEndChange = React9.useCallback((easing) => {
      app.patchStyleForAllShapes({ easingEnd: easing });
    }, []);
    const handleIsFilledChange = React9.useCallback((v2) => {
      app.setNextStyleForAllShapes({ isFilled: !!v2 });
    }, []);
    const handleStyleChangeComplete = React9.useCallback(() => {
      app.finishStyleUpdate();
    }, []);
    const handleStrokeColorChange = React9.useCallback((color) => {
      app.patchStyle({ stroke: color });
    }, []);
    const handleFillColorChange = React9.useCallback((color) => {
      app.patchStyle({ fill: color });
    }, []);
    const handleResetSize = React9.useCallback(() => {
      app.resetStyle("size");
    }, []);
    const handleResetThinning = React9.useCallback(() => {
      app.resetStyle("thinning");
    }, []);
    const handleResetStreamline = React9.useCallback(() => {
      app.resetStyle("streamline");
    }, []);
    const handleResetSmoothing = React9.useCallback(() => {
      app.resetStyle("smoothing");
    }, []);
    const handleResetEasing = React9.useCallback(() => {
      app.resetStyle("easing");
    }, []);
    const handleResetTaperStart = React9.useCallback(() => {
      app.resetStyle("taperStart");
    }, []);
    const handleResetEasingStart = React9.useCallback(() => {
      app.resetStyle("easingStart");
    }, []);
    const handleResetTaperEnd = React9.useCallback(() => {
      app.resetStyle("taperEnd");
    }, []);
    const handleResetEasingEnd = React9.useCallback(() => {
      app.resetStyle("easingEnd");
    }, []);
    const handleResetStrokeWidth = React9.useCallback(() => {
      app.resetStyle("strokeWidth");
    }, []);
    return /* @__PURE__ */ React9.createElement("div", {
      className: [
        controls_module_css_default.container,
        appState.isPanelOpen ? controls_module_css_default.open : ""
      ].join(" ")
    }, /* @__PURE__ */ React9.createElement("div", {
      className: controls_module_css_default.inputs
    }, /* @__PURE__ */ React9.createElement(Slider2, {
      name: "Size",
      value: [style.size],
      min: 1,
      max: 100,
      step: 1,
      onDoubleClick: handleResetSize,
      onValueChange: handleSizeChange,
      onPointerDown: handleSizeChangeStart,
      onPointerUp: handleStyleChangeComplete
    }), /* @__PURE__ */ React9.createElement(Slider2, {
      name: "Thinning",
      value: [style.thinning],
      min: -0.99,
      max: 0.99,
      step: 0.01,
      onDoubleClick: handleResetThinning,
      onValueChange: handleThinningChange,
      onPointerDown: handleThinningChangeStart,
      onPointerUp: handleStyleChangeComplete
    }), /* @__PURE__ */ React9.createElement(Slider2, {
      name: "Streamline",
      value: [style.streamline],
      min: 0.01,
      max: 0.99,
      step: 0.01,
      onDoubleClick: handleResetStreamline,
      onValueChange: handleStreamlineChange,
      onPointerDown: handleStreamlineChangeStart,
      onPointerUp: handleStyleChangeComplete
    }), /* @__PURE__ */ React9.createElement(Slider2, {
      name: "Smoothing",
      value: [style.smoothing],
      min: 0.01,
      max: 0.99,
      step: 0.01,
      onDoubleClick: handleResetSmoothing,
      onValueChange: handleSmoothingChange,
      onPointerDown: handleSmoothingChangeStart,
      onPointerUp: handleStyleChangeComplete
    }), /* @__PURE__ */ React9.createElement(Select, {
      name: "Easing",
      value: style.easing,
      onValueChange: handleEasingChange,
      onDoubleClick: handleResetEasing
    }, EASINGS2.map((easing) => /* @__PURE__ */ React9.createElement("option", {
      key: easing,
      value: easing
    }, easing[0].toUpperCase() + easing.slice(1)))), /* @__PURE__ */ React9.createElement("hr", null), /* @__PURE__ */ React9.createElement(Slider2, {
      name: "Taper Start",
      value: [
        Math.max(0, Math.min(100, style.taperStart === true ? 100 : style.taperStart === false ? 0 : style.taperStart))
      ],
      label: typeof style.taperStart === "boolean" ? style.taperStart.toString() : void 0,
      min: 0,
      max: 100,
      step: 1,
      onDoubleClick: handleResetTaperStart,
      onValueChange: handleTaperStartChange,
      onPointerDown: handleTaperStartChangeStart,
      onPointerUp: handleStyleChangeComplete
    }), style.taperStart <= 0 && /* @__PURE__ */ React9.createElement(Checkbox2, {
      name: "Cap Start",
      disabled: style.taperStart > 0,
      checked: style.taperStart === 0 && style.capStart,
      onCheckedChange: handleCapStartChange
    }), style.taperStart > 0 && /* @__PURE__ */ React9.createElement(Select, {
      name: "Easing Start",
      value: style.easingStart,
      onValueChange: handleEasingStartChange,
      onDoubleClick: handleResetEasingStart
    }, EASINGS2.map((easing) => /* @__PURE__ */ React9.createElement("option", {
      key: easing,
      value: easing
    }, easing[0].toUpperCase() + easing.slice(1)))), /* @__PURE__ */ React9.createElement("hr", null), /* @__PURE__ */ React9.createElement(Slider2, {
      name: "Taper End",
      value: [
        Math.max(0, Math.min(100, style.taperEnd === true ? 100 : style.taperEnd === false ? 0 : style.taperEnd))
      ],
      min: 0,
      max: 100,
      step: 1,
      onDoubleClick: handleResetTaperEnd,
      onValueChange: handleTaperEndChange,
      onPointerDown: handleTaperEndChangeStart,
      onPointerUp: handleStyleChangeComplete,
      label: typeof style.taperEnd === "boolean" ? style.taperEnd.toString() : void 0
    }), style.taperEnd <= 0 && /* @__PURE__ */ React9.createElement(Checkbox2, {
      name: "Cap End",
      disabled: style.taperEnd > 0,
      checked: style.taperEnd === 0 && style.capEnd,
      onCheckedChange: handleCapEndChange
    }), style.taperEnd > 0 && /* @__PURE__ */ React9.createElement(Select, {
      name: "Easing End",
      value: style.easingEnd,
      onValueChange: handleEasingEndChange,
      onDoubleClick: handleResetEasingEnd
    }, EASINGS2.map((easing) => /* @__PURE__ */ React9.createElement("option", {
      key: easing,
      value: easing
    }, easing[0].toUpperCase() + easing.slice(1)))), /* @__PURE__ */ React9.createElement("hr", null), /* @__PURE__ */ React9.createElement(Checkbox2, {
      name: "Fill",
      checked: style.isFilled,
      onCheckedChange: handleIsFilledChange
    }), style.isFilled && /* @__PURE__ */ React9.createElement(Colors, {
      name: "",
      color: style.fill,
      colors: COLORS,
      onChange: handleFillColorChange
    }), /* @__PURE__ */ React9.createElement(Slider2, {
      name: "Stroke",
      value: [style.strokeWidth],
      min: 0,
      max: 100,
      step: 1,
      onDoubleClick: handleResetStrokeWidth,
      onValueChange: handleStrokeWidthChange,
      onPointerDown: handleStrokeWidthChangeStart,
      onPointerUp: handleStyleChangeComplete
    }), style.strokeWidth > 0 && /* @__PURE__ */ React9.createElement(Colors, {
      name: "",
      color: style.stroke,
      colors: COLORS,
      onChange: handleStrokeColorChange
    })), /* @__PURE__ */ React9.createElement("hr", null), /* @__PURE__ */ React9.createElement("div", {
      className: controls_module_css_default.buttonsRow
    }, /* @__PURE__ */ React9.createElement("button", {
      className: controls_module_css_default.rowButton,
      onClick: app.resetStyles
    }, "Reset Options"), /* @__PURE__ */ React9.createElement("button", {
      className: controls_module_css_default.rowButton,
      onClick: app.copyStyles
    }, "Copy Options")), /* @__PURE__ */ React9.createElement("hr", null), /* @__PURE__ */ React9.createElement("div", {
      className: controls_module_css_default.buttonsRow
    }, /* @__PURE__ */ React9.createElement("button", {
      className: controls_module_css_default.rowButton,
      onClick: app.copySvg
    }, "Copy to SVG")));
  }

  // src/components/panel/panel.tsx
  var React10 = __toModule(require_react());

  // esbuild-css-modules-plugin-namespace:/tmp/tmp-36113-3h7u6LLGcjNk/freehand/src/components/panel/panel.module.css.js
  var digest7 = "324775bcea3e5b6ae0b06482c9f49befc269dbb4705caf6f6e2c5e54b055cdfa";
  var css8 = `._container_tfbz8_1 {
  position: absolute;
  display: flex;
  z-index: 20;
  width: fit-content;
  user-select: none;
}

._container_tfbz8_1 a,
._container_tfbz8_1 button {
  border: none;
  height: 40px;
  width: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: black;
  font-family: 'Recursive', sans-serif;
  user-select: none;
  background-color: rgba(255, 255, 255, 1);
  text-shadow: 1px 1px 2px rgba(255, 255, 255, 1),
    1px 1px 3px rgba(255, 255, 255, 1), 1px 1px 8px rgba(255, 255, 255, 1);
}

._container_tfbz8_1 button {
  padding: 16px 40px;
}

._container_tfbz8_1 a:hover,
._container_tfbz8_1 button:hover,
._container_tfbz8_1 button[data-active='true'] {
  color: dodgerblue;
  background-color: white;
}

._bottom_tfbz8_36 {
  bottom: 0px;
}

._left_tfbz8_40 {
  left: 0px;
}

._right_tfbz8_44 {
  right: 0px;
}

._top_tfbz8_48 {
  top: 0px;
}

._center_tfbz8_52 {
  position: fixed;
  width: 100%;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: none;
  z-index: 10;
}

._center_tfbz8_52 a {
  color: black;
  text-decoration: none;
}
`;
  (function() {
    if (typeof document === "undefined") {
      return;
    }
    if (!document.getElementById(digest7)) {
      var el = document.createElement("style");
      el.id = digest7;
      el.textContent = css8;
      document.head.appendChild(el);
    }
  })();
  var panel_module_css_default = { "container": "_container_tfbz8_1", "bottom": "_bottom_tfbz8_36", "left": "_left_tfbz8_40", "right": "_right_tfbz8_44", "top": "_top_tfbz8_48", "center": "_center_tfbz8_52" };

  // node_modules/@radix-ui/react-icons/dist/react-icons.esm.js
  var import_react52 = __toModule(require_react());
  function _objectWithoutPropertiesLoose(source, excluded) {
    if (source == null)
      return {};
    var target = {};
    var sourceKeys = Object.keys(source);
    var key, i2;
    for (i2 = 0; i2 < sourceKeys.length; i2++) {
      key = sourceKeys[i2];
      if (excluded.indexOf(key) >= 0)
        continue;
      target[key] = source[key];
    }
    return target;
  }
  var _excluded$2s = ["color"];
  var HamburgerMenuIcon = /* @__PURE__ */ (0, import_react52.forwardRef)(function(_ref, forwardedRef) {
    var _ref$color = _ref.color, color = _ref$color === void 0 ? "currentColor" : _ref$color, props = _objectWithoutPropertiesLoose(_ref, _excluded$2s);
    return (0, import_react52.createElement)("svg", Object.assign({
      width: "15",
      height: "15",
      viewBox: "0 0 15 15",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg"
    }, props, {
      ref: forwardedRef
    }), (0, import_react52.createElement)("path", {
      d: "M1.5 3C1.22386 3 1 3.22386 1 3.5C1 3.77614 1.22386 4 1.5 4H13.5C13.7761 4 14 3.77614 14 3.5C14 3.22386 13.7761 3 13.5 3H1.5ZM1 7.5C1 7.22386 1.22386 7 1.5 7H13.5C13.7761 7 14 7.22386 14 7.5C14 7.77614 13.7761 8 13.5 8H1.5C1.22386 8 1 7.77614 1 7.5ZM1 11.5C1 11.2239 1.22386 11 1.5 11H13.5C13.7761 11 14 11.2239 14 11.5C14 11.7761 13.7761 12 13.5 12H1.5C1.22386 12 1 11.7761 1 11.5Z",
      fill: color,
      fillRule: "evenodd",
      clipRule: "evenodd"
    }));
  });

  // src/components/panel/panel.tsx
  function Panel() {
    const tool = useAppState((s) => s.appState.tool);
    return /* @__PURE__ */ React10.createElement(React10.Fragment, null, /* @__PURE__ */ React10.createElement("div", {
      className: [panel_module_css_default.top, panel_module_css_default.center].join(" ")
    }, /* @__PURE__ */ React10.createElement("a", {
      href: "https://github.com/steveruizok/perfect-freehand",
      target: "_blank",
      rel: "noopener nofollow"
    }, "pen-test")), /* @__PURE__ */ React10.createElement("div", {
      className: [panel_module_css_default.container, panel_module_css_default.top, panel_module_css_default.left].join(" ")
    }, /* @__PURE__ */ React10.createElement("a", {
      onClick: app.togglePanelOpen
    }, /* @__PURE__ */ React10.createElement(HamburgerMenuIcon, {
      height: 24,
      width: 24,
      color: "black"
    }))), /* @__PURE__ */ React10.createElement("div", {
      className: [panel_module_css_default.container, panel_module_css_default.bottom, panel_module_css_default.left].join(" ")
    }, /* @__PURE__ */ React10.createElement("button", {
      onClick: app.selectDrawingTool,
      "data-active": tool === "drawing"
    }, "Draw")), /* @__PURE__ */ React10.createElement("div", {
      className: [panel_module_css_default.container, panel_module_css_default.bottom, panel_module_css_default.right].join(" ")
    }, /* @__PURE__ */ React10.createElement("button", {
      onClick: app.undo
    }, "Undo"), /* @__PURE__ */ React10.createElement("button", {
      onClick: app.redo
    }, "Redo"), /* @__PURE__ */ React10.createElement("button", {
      onClick: app.resetDoc
    }, "Clear")));
  }

  // src/hooks/useKeyboardShortcuts.ts
  var React11 = __toModule(require_react());

  // node_modules/hotkeys-js/dist/hotkeys.esm.js
  var isff = typeof navigator !== "undefined" ? navigator.userAgent.toLowerCase().indexOf("firefox") > 0 : false;
  function addEvent(object, event, method, useCapture) {
    if (object.addEventListener) {
      object.addEventListener(event, method, useCapture);
    } else if (object.attachEvent) {
      object.attachEvent("on".concat(event), function() {
        method(window.event);
      });
    }
  }
  function getMods(modifier, key) {
    var mods = key.slice(0, key.length - 1);
    for (var i2 = 0; i2 < mods.length; i2++) {
      mods[i2] = modifier[mods[i2].toLowerCase()];
    }
    return mods;
  }
  function getKeys(key) {
    if (typeof key !== "string")
      key = "";
    key = key.replace(/\s/g, "");
    var keys = key.split(",");
    var index = keys.lastIndexOf("");
    for (; index >= 0; ) {
      keys[index - 1] += ",";
      keys.splice(index, 1);
      index = keys.lastIndexOf("");
    }
    return keys;
  }
  function compareArray(a1, a22) {
    var arr1 = a1.length >= a22.length ? a1 : a22;
    var arr2 = a1.length >= a22.length ? a22 : a1;
    var isIndex = true;
    for (var i2 = 0; i2 < arr1.length; i2++) {
      if (arr2.indexOf(arr1[i2]) === -1)
        isIndex = false;
    }
    return isIndex;
  }
  var _keyMap = {
    backspace: 8,
    tab: 9,
    clear: 12,
    enter: 13,
    return: 13,
    esc: 27,
    escape: 27,
    space: 32,
    left: 37,
    up: 38,
    right: 39,
    down: 40,
    del: 46,
    delete: 46,
    ins: 45,
    insert: 45,
    home: 36,
    end: 35,
    pageup: 33,
    pagedown: 34,
    capslock: 20,
    num_0: 96,
    num_1: 97,
    num_2: 98,
    num_3: 99,
    num_4: 100,
    num_5: 101,
    num_6: 102,
    num_7: 103,
    num_8: 104,
    num_9: 105,
    num_multiply: 106,
    num_add: 107,
    num_enter: 108,
    num_subtract: 109,
    num_decimal: 110,
    num_divide: 111,
    "\u21EA": 20,
    ",": 188,
    ".": 190,
    "/": 191,
    "`": 192,
    "-": isff ? 173 : 189,
    "=": isff ? 61 : 187,
    ";": isff ? 59 : 186,
    "'": 222,
    "[": 219,
    "]": 221,
    "\\": 220
  };
  var _modifier = {
    "\u21E7": 16,
    shift: 16,
    "\u2325": 18,
    alt: 18,
    option: 18,
    "\u2303": 17,
    ctrl: 17,
    control: 17,
    "\u2318": 91,
    cmd: 91,
    command: 91
  };
  var modifierMap = {
    16: "shiftKey",
    18: "altKey",
    17: "ctrlKey",
    91: "metaKey",
    shiftKey: 16,
    ctrlKey: 17,
    altKey: 18,
    metaKey: 91
  };
  var _mods = {
    16: false,
    18: false,
    17: false,
    91: false
  };
  var _handlers = {};
  for (k = 1; k < 20; k++) {
    _keyMap["f".concat(k)] = 111 + k;
  }
  var k;
  var _downKeys = [];
  var winListendFocus = false;
  var _scope = "all";
  var elementHasBindEvent = [];
  var code = function code2(x3) {
    return _keyMap[x3.toLowerCase()] || _modifier[x3.toLowerCase()] || x3.toUpperCase().charCodeAt(0);
  };
  function setScope(scope) {
    _scope = scope || "all";
  }
  function getScope() {
    return _scope || "all";
  }
  function getPressedKeyCodes() {
    return _downKeys.slice(0);
  }
  function filter(event) {
    var target = event.target || event.srcElement;
    var tagName = target.tagName;
    var flag = true;
    if (target.isContentEditable || (tagName === "INPUT" || tagName === "TEXTAREA" || tagName === "SELECT") && !target.readOnly) {
      flag = false;
    }
    return flag;
  }
  function isPressed(keyCode) {
    if (typeof keyCode === "string") {
      keyCode = code(keyCode);
    }
    return _downKeys.indexOf(keyCode) !== -1;
  }
  function deleteScope(scope, newScope) {
    var handlers;
    var i2;
    if (!scope)
      scope = getScope();
    for (var key in _handlers) {
      if (Object.prototype.hasOwnProperty.call(_handlers, key)) {
        handlers = _handlers[key];
        for (i2 = 0; i2 < handlers.length; ) {
          if (handlers[i2].scope === scope)
            handlers.splice(i2, 1);
          else
            i2++;
        }
      }
    }
    if (getScope() === scope)
      setScope(newScope || "all");
  }
  function clearModifier(event) {
    var key = event.keyCode || event.which || event.charCode;
    var i2 = _downKeys.indexOf(key);
    if (i2 >= 0) {
      _downKeys.splice(i2, 1);
    }
    if (event.key && event.key.toLowerCase() === "meta") {
      _downKeys.splice(0, _downKeys.length);
    }
    if (key === 93 || key === 224)
      key = 91;
    if (key in _mods) {
      _mods[key] = false;
      for (var k in _modifier) {
        if (_modifier[k] === key)
          hotkeys[k] = false;
      }
    }
  }
  function unbind(keysInfo) {
    if (typeof keysInfo === "undefined") {
      Object.keys(_handlers).forEach(function(key) {
        return delete _handlers[key];
      });
    } else if (Array.isArray(keysInfo)) {
      keysInfo.forEach(function(info) {
        if (info.key)
          eachUnbind(info);
      });
    } else if (typeof keysInfo === "object") {
      if (keysInfo.key)
        eachUnbind(keysInfo);
    } else if (typeof keysInfo === "string") {
      for (var _len = arguments.length, args = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
        args[_key - 1] = arguments[_key];
      }
      var scope = args[0], method = args[1];
      if (typeof scope === "function") {
        method = scope;
        scope = "";
      }
      eachUnbind({
        key: keysInfo,
        scope,
        method,
        splitKey: "+"
      });
    }
  }
  var eachUnbind = function eachUnbind2(_ref) {
    var key = _ref.key, scope = _ref.scope, method = _ref.method, _ref$splitKey = _ref.splitKey, splitKey = _ref$splitKey === void 0 ? "+" : _ref$splitKey;
    var multipleKeys = getKeys(key);
    multipleKeys.forEach(function(originKey) {
      var unbindKeys = originKey.split(splitKey);
      var len = unbindKeys.length;
      var lastKey = unbindKeys[len - 1];
      var keyCode = lastKey === "*" ? "*" : code(lastKey);
      if (!_handlers[keyCode])
        return;
      if (!scope)
        scope = getScope();
      var mods = len > 1 ? getMods(_modifier, unbindKeys) : [];
      _handlers[keyCode] = _handlers[keyCode].filter(function(record) {
        var isMatchingMethod = method ? record.method === method : true;
        return !(isMatchingMethod && record.scope === scope && compareArray(record.mods, mods));
      });
    });
  };
  function eventHandler(event, handler, scope, element) {
    if (handler.element !== element) {
      return;
    }
    var modifiersMatch;
    if (handler.scope === scope || handler.scope === "all") {
      modifiersMatch = handler.mods.length > 0;
      for (var y2 in _mods) {
        if (Object.prototype.hasOwnProperty.call(_mods, y2)) {
          if (!_mods[y2] && handler.mods.indexOf(+y2) > -1 || _mods[y2] && handler.mods.indexOf(+y2) === -1) {
            modifiersMatch = false;
          }
        }
      }
      if (handler.mods.length === 0 && !_mods[16] && !_mods[18] && !_mods[17] && !_mods[91] || modifiersMatch || handler.shortcut === "*") {
        if (handler.method(event, handler) === false) {
          if (event.preventDefault)
            event.preventDefault();
          else
            event.returnValue = false;
          if (event.stopPropagation)
            event.stopPropagation();
          if (event.cancelBubble)
            event.cancelBubble = true;
        }
      }
    }
  }
  function dispatch(event, element) {
    var asterisk = _handlers["*"];
    var key = event.keyCode || event.which || event.charCode;
    if (!hotkeys.filter.call(this, event))
      return;
    if (key === 93 || key === 224)
      key = 91;
    if (_downKeys.indexOf(key) === -1 && key !== 229)
      _downKeys.push(key);
    ["ctrlKey", "altKey", "shiftKey", "metaKey"].forEach(function(keyName) {
      var keyNum = modifierMap[keyName];
      if (event[keyName] && _downKeys.indexOf(keyNum) === -1) {
        _downKeys.push(keyNum);
      } else if (!event[keyName] && _downKeys.indexOf(keyNum) > -1) {
        _downKeys.splice(_downKeys.indexOf(keyNum), 1);
      } else if (keyName === "metaKey" && event[keyName] && _downKeys.length === 3) {
        if (!(event.ctrlKey || event.shiftKey || event.altKey)) {
          _downKeys = _downKeys.slice(_downKeys.indexOf(keyNum));
        }
      }
    });
    if (key in _mods) {
      _mods[key] = true;
      for (var k in _modifier) {
        if (_modifier[k] === key)
          hotkeys[k] = true;
      }
      if (!asterisk)
        return;
    }
    for (var e8 in _mods) {
      if (Object.prototype.hasOwnProperty.call(_mods, e8)) {
        _mods[e8] = event[modifierMap[e8]];
      }
    }
    if (event.getModifierState && !(event.altKey && !event.ctrlKey) && event.getModifierState("AltGraph")) {
      if (_downKeys.indexOf(17) === -1) {
        _downKeys.push(17);
      }
      if (_downKeys.indexOf(18) === -1) {
        _downKeys.push(18);
      }
      _mods[17] = true;
      _mods[18] = true;
    }
    var scope = getScope();
    if (asterisk) {
      for (var i2 = 0; i2 < asterisk.length; i2++) {
        if (asterisk[i2].scope === scope && (event.type === "keydown" && asterisk[i2].keydown || event.type === "keyup" && asterisk[i2].keyup)) {
          eventHandler(event, asterisk[i2], scope, element);
        }
      }
    }
    if (!(key in _handlers))
      return;
    for (var _i = 0; _i < _handlers[key].length; _i++) {
      if (event.type === "keydown" && _handlers[key][_i].keydown || event.type === "keyup" && _handlers[key][_i].keyup) {
        if (_handlers[key][_i].key) {
          var record = _handlers[key][_i];
          var splitKey = record.splitKey;
          var keyShortcut = record.key.split(splitKey);
          var _downKeysCurrent = [];
          for (var a3 = 0; a3 < keyShortcut.length; a3++) {
            _downKeysCurrent.push(code(keyShortcut[a3]));
          }
          if (_downKeysCurrent.sort().join("") === _downKeys.sort().join("")) {
            eventHandler(event, record, scope, element);
          }
        }
      }
    }
  }
  function isElementBind(element) {
    return elementHasBindEvent.indexOf(element) > -1;
  }
  function hotkeys(key, option, method) {
    _downKeys = [];
    var keys = getKeys(key);
    var mods = [];
    var scope = "all";
    var element = document;
    var i2 = 0;
    var keyup = false;
    var keydown = true;
    var splitKey = "+";
    var capture = false;
    if (method === void 0 && typeof option === "function") {
      method = option;
    }
    if (Object.prototype.toString.call(option) === "[object Object]") {
      if (option.scope)
        scope = option.scope;
      if (option.element)
        element = option.element;
      if (option.keyup)
        keyup = option.keyup;
      if (option.keydown !== void 0)
        keydown = option.keydown;
      if (option.capture !== void 0)
        capture = option.capture;
      if (typeof option.splitKey === "string")
        splitKey = option.splitKey;
    }
    if (typeof option === "string")
      scope = option;
    for (; i2 < keys.length; i2++) {
      key = keys[i2].split(splitKey);
      mods = [];
      if (key.length > 1)
        mods = getMods(_modifier, key);
      key = key[key.length - 1];
      key = key === "*" ? "*" : code(key);
      if (!(key in _handlers))
        _handlers[key] = [];
      _handlers[key].push({
        keyup,
        keydown,
        scope,
        mods,
        shortcut: keys[i2],
        method,
        key: keys[i2],
        splitKey,
        element
      });
    }
    if (typeof element !== "undefined" && !isElementBind(element) && window) {
      elementHasBindEvent.push(element);
      addEvent(element, "keydown", function(e8) {
        dispatch(e8, element);
      }, capture);
      if (!winListendFocus) {
        winListendFocus = true;
        addEvent(window, "focus", function() {
          _downKeys = [];
        }, capture);
      }
      addEvent(element, "keyup", function(e8) {
        dispatch(e8, element);
        clearModifier(e8);
      }, capture);
    }
  }
  function trigger(shortcut) {
    var scope = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "all";
    Object.keys(_handlers).forEach(function(key) {
      var data = _handlers[key].find(function(item) {
        return item.scope === scope && item.shortcut === shortcut;
      });
      if (data && data.method) {
        data.method();
      }
    });
  }
  var _api = {
    setScope,
    getScope,
    deleteScope,
    getPressedKeyCodes,
    isPressed,
    filter,
    trigger,
    unbind,
    keyMap: _keyMap,
    modifier: _modifier,
    modifierMap
  };
  for (a3 in _api) {
    if (Object.prototype.hasOwnProperty.call(_api, a3)) {
      hotkeys[a3] = _api[a3];
    }
  }
  var a3;
  if (typeof window !== "undefined") {
    _hotkeys = window.hotkeys;
    hotkeys.noConflict = function(deep) {
      if (deep && window.hotkeys === hotkeys) {
        window.hotkeys = _hotkeys;
      }
      return hotkeys;
    };
    window.hotkeys = hotkeys;
  }
  var _hotkeys;

  // node_modules/react-hotkeys-hook/dist/react-hotkeys-hook.esm.js
  var import_react53 = __toModule(require_react());
  hotkeys.filter = function() {
    return true;
  };
  var tagFilter = function tagFilter2(_ref, enableOnTags) {
    var target = _ref.target;
    var targetTagName = target && target.tagName;
    return Boolean(targetTagName && enableOnTags && enableOnTags.includes(targetTagName));
  };
  var isKeyboardEventTriggeredByInput = function isKeyboardEventTriggeredByInput2(ev) {
    return tagFilter(ev, ["INPUT", "TEXTAREA", "SELECT"]);
  };
  function useHotkeys(keys, callback, options, deps) {
    if (options instanceof Array) {
      deps = options;
      options = void 0;
    }
    var _ref2 = options || {}, enableOnTags = _ref2.enableOnTags, filter2 = _ref2.filter, keyup = _ref2.keyup, keydown = _ref2.keydown, _ref2$filterPreventDe = _ref2.filterPreventDefault, filterPreventDefault = _ref2$filterPreventDe === void 0 ? true : _ref2$filterPreventDe, _ref2$enabled = _ref2.enabled, enabled = _ref2$enabled === void 0 ? true : _ref2$enabled, _ref2$enableOnContent = _ref2.enableOnContentEditable, enableOnContentEditable = _ref2$enableOnContent === void 0 ? false : _ref2$enableOnContent;
    var ref = (0, import_react53.useRef)(null);
    var memoisedCallback = (0, import_react53.useCallback)(function(keyboardEvent, hotkeysEvent) {
      var _keyboardEvent$target, _ref$current;
      if (filter2 && !filter2(keyboardEvent)) {
        return !filterPreventDefault;
      }
      if (isKeyboardEventTriggeredByInput(keyboardEvent) && !tagFilter(keyboardEvent, enableOnTags) || (_keyboardEvent$target = keyboardEvent.target) != null && _keyboardEvent$target.isContentEditable && !enableOnContentEditable) {
        return true;
      }
      if (ref.current === null || document.activeElement === ref.current || (_ref$current = ref.current) != null && _ref$current.contains(document.activeElement)) {
        callback(keyboardEvent, hotkeysEvent);
        return true;
      }
      return false;
    }, deps ? [ref, enableOnTags, filter2].concat(deps) : [ref, enableOnTags, filter2]);
    (0, import_react53.useEffect)(function() {
      if (!enabled) {
        hotkeys.unbind(keys, memoisedCallback);
        return;
      }
      if (keyup && keydown !== true) {
        options.keydown = false;
      }
      hotkeys(keys, options || {}, memoisedCallback);
      return function() {
        return hotkeys.unbind(keys, memoisedCallback);
      };
    }, [memoisedCallback, keys, enabled]);
    return ref;
  }
  var isHotkeyPressed = hotkeys.isPressed;

  // src/hooks/useKeyboardShortcuts.ts
  function useKeyboardShortcuts() {
    useHotkeys("command+z,ctrl+z", () => {
      app.undo();
    });
    useHotkeys("command+shift+z,ctrl+shift+z", () => {
      app.redo();
    });
    useHotkeys("command+c,ctrl+c", () => {
      app.copySvg();
    });
    useHotkeys("command+shift+c,ctrl+shift+c", () => {
      app.copyStyles();
    });
    useHotkeys("e,backspace", () => {
      app.resetDoc();
    });
  }

  // src/app.tsx
  function App() {
    useKeyboardShortcuts();
    return /* @__PURE__ */ React12.createElement("div", {
      className: "app"
    }, /* @__PURE__ */ React12.createElement(Editor, null), /* @__PURE__ */ React12.createElement(Controls, null), /* @__PURE__ */ React12.createElement(Panel, null));
  }
  var AppWrapper = () => {
    return /* @__PURE__ */ React12.createElement(App, null);
  };
  var app_default = AppWrapper;

  // src/index.tsx
  import_react_dom.default.render(/* @__PURE__ */ import_react54.default.createElement(import_react54.default.StrictMode, null, /* @__PURE__ */ import_react54.default.createElement(app_default, null)), document.getElementById("root"));
})();
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
/**
 * String.prototype.replaceAll() polyfill
 * https://gomakethings.com/how-to-replace-a-section-of-a-string-with-another-one-with-vanilla-js/
 * @author Chris Ferdinandi
 * @license MIT
 */
//# sourceMappingURL=bundle.js.map
