const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./popout-tS9LwmkN.js","./Chat-BzEhZNuB.js","./FloatingWindow-BVWP42EY.js","./FriendWindow-CyumR7Tr.js","./profileTheme-BoxoUV1c.js","./LibraryPanel-DgScrnqn.js","./image-BcMYu1G_.js","./netImage-C5KMi6wh.js","./ProfilePanel-D-O557yh.js","./init-BYTeb6H3.js","./ParticleBuffer-Kt94O0gz.js","./index-DCtk3S7A.js","./Lobby-DpqddBwG.js","./LobbyJumpMenu-C1gWaC9S.js","./externalizeLogImages-8vjl5LWE.js","./sessionlogsServer-CBzjyrhq.js","./LobbyJumpMenu-D2rnEDg8.css","./Room-BOpgssRM.js","./roomFile-BbxPCAWd.js","./Settings-DvJ2Y-Kt.js","./VisitedLobby-ZrbJ5CWm.js"])))=>i.map(i=>d[i]);
function _mergeNamespaces(n2, m2) {
  for (var i = 0; i < m2.length; i++) {
    const e = m2[i];
    if (typeof e !== "string" && !Array.isArray(e)) {
      for (const k2 in e) {
        if (k2 !== "default" && !(k2 in n2)) {
          const d = Object.getOwnPropertyDescriptor(e, k2);
          if (d) {
            Object.defineProperty(n2, k2, d.get ? d : {
              enumerable: true,
              get: () => e[k2]
            });
          }
        }
      }
    }
  }
  return Object.freeze(Object.defineProperty(n2, Symbol.toStringTag, { value: "Module" }));
}
function getDefaultExportFromCjs(x) {
  return x && x.__esModule && Object.prototype.hasOwnProperty.call(x, "default") ? x["default"] : x;
}
var jsxRuntime = { exports: {} };
var reactJsxRuntime_production_min = {};
var react = { exports: {} };
var react_production_min = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var l$1 = Symbol.for("react.element"), n$1 = Symbol.for("react.portal"), p$2 = Symbol.for("react.fragment"), q$1 = Symbol.for("react.strict_mode"), r = Symbol.for("react.profiler"), t = Symbol.for("react.provider"), u = Symbol.for("react.context"), v$1 = Symbol.for("react.forward_ref"), w = Symbol.for("react.suspense"), x$1 = Symbol.for("react.memo"), y = Symbol.for("react.lazy"), z$1 = Symbol.iterator;
function A$1(a) {
  if (null === a || "object" !== typeof a) return null;
  a = z$1 && a[z$1] || a["@@iterator"];
  return "function" === typeof a ? a : null;
}
var B$1 = { isMounted: function() {
  return false;
}, enqueueForceUpdate: function() {
}, enqueueReplaceState: function() {
}, enqueueSetState: function() {
} }, C$1 = Object.assign, D$1 = {};
function E$1(a, b, e) {
  this.props = a;
  this.context = b;
  this.refs = D$1;
  this.updater = e || B$1;
}
E$1.prototype.isReactComponent = {};
E$1.prototype.setState = function(a, b) {
  if ("object" !== typeof a && "function" !== typeof a && null != a) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
  this.updater.enqueueSetState(this, a, b, "setState");
};
E$1.prototype.forceUpdate = function(a) {
  this.updater.enqueueForceUpdate(this, a, "forceUpdate");
};
function F() {
}
F.prototype = E$1.prototype;
function G$1(a, b, e) {
  this.props = a;
  this.context = b;
  this.refs = D$1;
  this.updater = e || B$1;
}
var H$1 = G$1.prototype = new F();
H$1.constructor = G$1;
C$1(H$1, E$1.prototype);
H$1.isPureReactComponent = true;
var I$1 = Array.isArray, J = Object.prototype.hasOwnProperty, K$1 = { current: null }, L$1 = { key: true, ref: true, __self: true, __source: true };
function M$1(a, b, e) {
  var d, c = {}, k2 = null, h = null;
  if (null != b) for (d in void 0 !== b.ref && (h = b.ref), void 0 !== b.key && (k2 = "" + b.key), b) J.call(b, d) && !L$1.hasOwnProperty(d) && (c[d] = b[d]);
  var g = arguments.length - 2;
  if (1 === g) c.children = e;
  else if (1 < g) {
    for (var f2 = Array(g), m2 = 0; m2 < g; m2++) f2[m2] = arguments[m2 + 2];
    c.children = f2;
  }
  if (a && a.defaultProps) for (d in g = a.defaultProps, g) void 0 === c[d] && (c[d] = g[d]);
  return { $$typeof: l$1, type: a, key: k2, ref: h, props: c, _owner: K$1.current };
}
function N$1(a, b) {
  return { $$typeof: l$1, type: a.type, key: b, ref: a.ref, props: a.props, _owner: a._owner };
}
function O$1(a) {
  return "object" === typeof a && null !== a && a.$$typeof === l$1;
}
function escape(a) {
  var b = { "=": "=0", ":": "=2" };
  return "$" + a.replace(/[=:]/g, function(a2) {
    return b[a2];
  });
}
var P$1 = /\/+/g;
function Q$1(a, b) {
  return "object" === typeof a && null !== a && null != a.key ? escape("" + a.key) : b.toString(36);
}
function R$1(a, b, e, d, c) {
  var k2 = typeof a;
  if ("undefined" === k2 || "boolean" === k2) a = null;
  var h = false;
  if (null === a) h = true;
  else switch (k2) {
    case "string":
    case "number":
      h = true;
      break;
    case "object":
      switch (a.$$typeof) {
        case l$1:
        case n$1:
          h = true;
      }
  }
  if (h) return h = a, c = c(h), a = "" === d ? "." + Q$1(h, 0) : d, I$1(c) ? (e = "", null != a && (e = a.replace(P$1, "$&/") + "/"), R$1(c, b, e, "", function(a2) {
    return a2;
  })) : null != c && (O$1(c) && (c = N$1(c, e + (!c.key || h && h.key === c.key ? "" : ("" + c.key).replace(P$1, "$&/") + "/") + a)), b.push(c)), 1;
  h = 0;
  d = "" === d ? "." : d + ":";
  if (I$1(a)) for (var g = 0; g < a.length; g++) {
    k2 = a[g];
    var f2 = d + Q$1(k2, g);
    h += R$1(k2, b, e, f2, c);
  }
  else if (f2 = A$1(a), "function" === typeof f2) for (a = f2.call(a), g = 0; !(k2 = a.next()).done; ) k2 = k2.value, f2 = d + Q$1(k2, g++), h += R$1(k2, b, e, f2, c);
  else if ("object" === k2) throw b = String(a), Error("Objects are not valid as a React child (found: " + ("[object Object]" === b ? "object with keys {" + Object.keys(a).join(", ") + "}" : b) + "). If you meant to render a collection of children, use an array instead.");
  return h;
}
function S$1(a, b, e) {
  if (null == a) return a;
  var d = [], c = 0;
  R$1(a, d, "", "", function(a2) {
    return b.call(e, a2, c++);
  });
  return d;
}
function T$1(a) {
  if (-1 === a._status) {
    var b = a._result;
    b = b();
    b.then(function(b3) {
      if (0 === a._status || -1 === a._status) a._status = 1, a._result = b3;
    }, function(b3) {
      if (0 === a._status || -1 === a._status) a._status = 2, a._result = b3;
    });
    -1 === a._status && (a._status = 0, a._result = b);
  }
  if (1 === a._status) return a._result.default;
  throw a._result;
}
var U$1 = { current: null }, V$1 = { transition: null }, W$1 = { ReactCurrentDispatcher: U$1, ReactCurrentBatchConfig: V$1, ReactCurrentOwner: K$1 };
function X$1() {
  throw Error("act(...) is not supported in production builds of React.");
}
react_production_min.Children = { map: S$1, forEach: function(a, b, e) {
  S$1(a, function() {
    b.apply(this, arguments);
  }, e);
}, count: function(a) {
  var b = 0;
  S$1(a, function() {
    b++;
  });
  return b;
}, toArray: function(a) {
  return S$1(a, function(a2) {
    return a2;
  }) || [];
}, only: function(a) {
  if (!O$1(a)) throw Error("React.Children.only expected to receive a single React element child.");
  return a;
} };
react_production_min.Component = E$1;
react_production_min.Fragment = p$2;
react_production_min.Profiler = r;
react_production_min.PureComponent = G$1;
react_production_min.StrictMode = q$1;
react_production_min.Suspense = w;
react_production_min.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = W$1;
react_production_min.act = X$1;
react_production_min.cloneElement = function(a, b, e) {
  if (null === a || void 0 === a) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + a + ".");
  var d = C$1({}, a.props), c = a.key, k2 = a.ref, h = a._owner;
  if (null != b) {
    void 0 !== b.ref && (k2 = b.ref, h = K$1.current);
    void 0 !== b.key && (c = "" + b.key);
    if (a.type && a.type.defaultProps) var g = a.type.defaultProps;
    for (f2 in b) J.call(b, f2) && !L$1.hasOwnProperty(f2) && (d[f2] = void 0 === b[f2] && void 0 !== g ? g[f2] : b[f2]);
  }
  var f2 = arguments.length - 2;
  if (1 === f2) d.children = e;
  else if (1 < f2) {
    g = Array(f2);
    for (var m2 = 0; m2 < f2; m2++) g[m2] = arguments[m2 + 2];
    d.children = g;
  }
  return { $$typeof: l$1, type: a.type, key: c, ref: k2, props: d, _owner: h };
};
react_production_min.createContext = function(a) {
  a = { $$typeof: u, _currentValue: a, _currentValue2: a, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null };
  a.Provider = { $$typeof: t, _context: a };
  return a.Consumer = a;
};
react_production_min.createElement = M$1;
react_production_min.createFactory = function(a) {
  var b = M$1.bind(null, a);
  b.type = a;
  return b;
};
react_production_min.createRef = function() {
  return { current: null };
};
react_production_min.forwardRef = function(a) {
  return { $$typeof: v$1, render: a };
};
react_production_min.isValidElement = O$1;
react_production_min.lazy = function(a) {
  return { $$typeof: y, _payload: { _status: -1, _result: a }, _init: T$1 };
};
react_production_min.memo = function(a, b) {
  return { $$typeof: x$1, type: a, compare: void 0 === b ? null : b };
};
react_production_min.startTransition = function(a) {
  var b = V$1.transition;
  V$1.transition = {};
  try {
    a();
  } finally {
    V$1.transition = b;
  }
};
react_production_min.unstable_act = X$1;
react_production_min.useCallback = function(a, b) {
  return U$1.current.useCallback(a, b);
};
react_production_min.useContext = function(a) {
  return U$1.current.useContext(a);
};
react_production_min.useDebugValue = function() {
};
react_production_min.useDeferredValue = function(a) {
  return U$1.current.useDeferredValue(a);
};
react_production_min.useEffect = function(a, b) {
  return U$1.current.useEffect(a, b);
};
react_production_min.useId = function() {
  return U$1.current.useId();
};
react_production_min.useImperativeHandle = function(a, b, e) {
  return U$1.current.useImperativeHandle(a, b, e);
};
react_production_min.useInsertionEffect = function(a, b) {
  return U$1.current.useInsertionEffect(a, b);
};
react_production_min.useLayoutEffect = function(a, b) {
  return U$1.current.useLayoutEffect(a, b);
};
react_production_min.useMemo = function(a, b) {
  return U$1.current.useMemo(a, b);
};
react_production_min.useReducer = function(a, b, e) {
  return U$1.current.useReducer(a, b, e);
};
react_production_min.useRef = function(a) {
  return U$1.current.useRef(a);
};
react_production_min.useState = function(a) {
  return U$1.current.useState(a);
};
react_production_min.useSyncExternalStore = function(a, b, e) {
  return U$1.current.useSyncExternalStore(a, b, e);
};
react_production_min.useTransition = function() {
  return U$1.current.useTransition();
};
react_production_min.version = "18.3.1";
{
  react.exports = react_production_min;
}
var reactExports = react.exports;
const React$2 = /* @__PURE__ */ getDefaultExportFromCjs(reactExports);
const React$3 = /* @__PURE__ */ _mergeNamespaces({
  __proto__: null,
  default: React$2
}, [reactExports]);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var f = reactExports, k = Symbol.for("react.element"), l = Symbol.for("react.fragment"), m$1 = Object.prototype.hasOwnProperty, n = f.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, p$1 = { key: true, ref: true, __self: true, __source: true };
function q(c, a, g) {
  var b, d = {}, e = null, h = null;
  void 0 !== g && (e = "" + g);
  void 0 !== a.key && (e = "" + a.key);
  void 0 !== a.ref && (h = a.ref);
  for (b in a) m$1.call(a, b) && !p$1.hasOwnProperty(b) && (d[b] = a[b]);
  if (c && c.defaultProps) for (b in a = c.defaultProps, a) void 0 === d[b] && (d[b] = a[b]);
  return { $$typeof: k, type: c, key: e, ref: h, props: d, _owner: n.current };
}
reactJsxRuntime_production_min.Fragment = l;
reactJsxRuntime_production_min.jsx = q;
reactJsxRuntime_production_min.jsxs = q;
{
  jsxRuntime.exports = reactJsxRuntime_production_min;
}
var jsxRuntimeExports = jsxRuntime.exports;
const jsxRuntime_default = /* @__PURE__ */ getDefaultExportFromCjs(jsxRuntimeExports);
const ReactJSXRuntime = /* @__PURE__ */ _mergeNamespaces({
  __proto__: null,
  default: jsxRuntime_default
}, [jsxRuntimeExports]);
var client = {};
var reactDom = { exports: {} };
var reactDom_production_min = {};
var scheduler = { exports: {} };
var scheduler_production_min = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
(function(exports) {
  function f2(a, b) {
    var c = a.length;
    a.push(b);
    a: for (; 0 < c; ) {
      var d = c - 1 >>> 1, e = a[d];
      if (0 < g(e, b)) a[d] = b, a[c] = e, c = d;
      else break a;
    }
  }
  function h(a) {
    return 0 === a.length ? null : a[0];
  }
  function k2(a) {
    if (0 === a.length) return null;
    var b = a[0], c = a.pop();
    if (c !== b) {
      a[0] = c;
      a: for (var d = 0, e = a.length, w2 = e >>> 1; d < w2; ) {
        var m2 = 2 * (d + 1) - 1, C2 = a[m2], n2 = m2 + 1, x = a[n2];
        if (0 > g(C2, c)) n2 < e && 0 > g(x, C2) ? (a[d] = x, a[n2] = c, d = n2) : (a[d] = C2, a[m2] = c, d = m2);
        else if (n2 < e && 0 > g(x, c)) a[d] = x, a[n2] = c, d = n2;
        else break a;
      }
    }
    return b;
  }
  function g(a, b) {
    var c = a.sortIndex - b.sortIndex;
    return 0 !== c ? c : a.id - b.id;
  }
  if ("object" === typeof performance && "function" === typeof performance.now) {
    var l2 = performance;
    exports.unstable_now = function() {
      return l2.now();
    };
  } else {
    var p2 = Date, q2 = p2.now();
    exports.unstable_now = function() {
      return p2.now() - q2;
    };
  }
  var r2 = [], t2 = [], u2 = 1, v2 = null, y2 = 3, z2 = false, A2 = false, B2 = false, D2 = "function" === typeof setTimeout ? setTimeout : null, E2 = "function" === typeof clearTimeout ? clearTimeout : null, F2 = "undefined" !== typeof setImmediate ? setImmediate : null;
  "undefined" !== typeof navigator && void 0 !== navigator.scheduling && void 0 !== navigator.scheduling.isInputPending && navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function G2(a) {
    for (var b = h(t2); null !== b; ) {
      if (null === b.callback) k2(t2);
      else if (b.startTime <= a) k2(t2), b.sortIndex = b.expirationTime, f2(r2, b);
      else break;
      b = h(t2);
    }
  }
  function H2(a) {
    B2 = false;
    G2(a);
    if (!A2) if (null !== h(r2)) A2 = true, I2(J2);
    else {
      var b = h(t2);
      null !== b && K2(H2, b.startTime - a);
    }
  }
  function J2(a, b) {
    A2 = false;
    B2 && (B2 = false, E2(L2), L2 = -1);
    z2 = true;
    var c = y2;
    try {
      G2(b);
      for (v2 = h(r2); null !== v2 && (!(v2.expirationTime > b) || a && !M2()); ) {
        var d = v2.callback;
        if ("function" === typeof d) {
          v2.callback = null;
          y2 = v2.priorityLevel;
          var e = d(v2.expirationTime <= b);
          b = exports.unstable_now();
          "function" === typeof e ? v2.callback = e : v2 === h(r2) && k2(r2);
          G2(b);
        } else k2(r2);
        v2 = h(r2);
      }
      if (null !== v2) var w2 = true;
      else {
        var m2 = h(t2);
        null !== m2 && K2(H2, m2.startTime - b);
        w2 = false;
      }
      return w2;
    } finally {
      v2 = null, y2 = c, z2 = false;
    }
  }
  var N2 = false, O2 = null, L2 = -1, P2 = 5, Q2 = -1;
  function M2() {
    return exports.unstable_now() - Q2 < P2 ? false : true;
  }
  function R2() {
    if (null !== O2) {
      var a = exports.unstable_now();
      Q2 = a;
      var b = true;
      try {
        b = O2(true, a);
      } finally {
        b ? S2() : (N2 = false, O2 = null);
      }
    } else N2 = false;
  }
  var S2;
  if ("function" === typeof F2) S2 = function() {
    F2(R2);
  };
  else if ("undefined" !== typeof MessageChannel) {
    var T2 = new MessageChannel(), U2 = T2.port2;
    T2.port1.onmessage = R2;
    S2 = function() {
      U2.postMessage(null);
    };
  } else S2 = function() {
    D2(R2, 0);
  };
  function I2(a) {
    O2 = a;
    N2 || (N2 = true, S2());
  }
  function K2(a, b) {
    L2 = D2(function() {
      a(exports.unstable_now());
    }, b);
  }
  exports.unstable_IdlePriority = 5;
  exports.unstable_ImmediatePriority = 1;
  exports.unstable_LowPriority = 4;
  exports.unstable_NormalPriority = 3;
  exports.unstable_Profiling = null;
  exports.unstable_UserBlockingPriority = 2;
  exports.unstable_cancelCallback = function(a) {
    a.callback = null;
  };
  exports.unstable_continueExecution = function() {
    A2 || z2 || (A2 = true, I2(J2));
  };
  exports.unstable_forceFrameRate = function(a) {
    0 > a || 125 < a ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : P2 = 0 < a ? Math.floor(1e3 / a) : 5;
  };
  exports.unstable_getCurrentPriorityLevel = function() {
    return y2;
  };
  exports.unstable_getFirstCallbackNode = function() {
    return h(r2);
  };
  exports.unstable_next = function(a) {
    switch (y2) {
      case 1:
      case 2:
      case 3:
        var b = 3;
        break;
      default:
        b = y2;
    }
    var c = y2;
    y2 = b;
    try {
      return a();
    } finally {
      y2 = c;
    }
  };
  exports.unstable_pauseExecution = function() {
  };
  exports.unstable_requestPaint = function() {
  };
  exports.unstable_runWithPriority = function(a, b) {
    switch (a) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        a = 3;
    }
    var c = y2;
    y2 = a;
    try {
      return b();
    } finally {
      y2 = c;
    }
  };
  exports.unstable_scheduleCallback = function(a, b, c) {
    var d = exports.unstable_now();
    "object" === typeof c && null !== c ? (c = c.delay, c = "number" === typeof c && 0 < c ? d + c : d) : c = d;
    switch (a) {
      case 1:
        var e = -1;
        break;
      case 2:
        e = 250;
        break;
      case 5:
        e = 1073741823;
        break;
      case 4:
        e = 1e4;
        break;
      default:
        e = 5e3;
    }
    e = c + e;
    a = { id: u2++, callback: b, priorityLevel: a, startTime: c, expirationTime: e, sortIndex: -1 };
    c > d ? (a.sortIndex = c, f2(t2, a), null === h(r2) && a === h(t2) && (B2 ? (E2(L2), L2 = -1) : B2 = true, K2(H2, c - d))) : (a.sortIndex = e, f2(r2, a), A2 || z2 || (A2 = true, I2(J2)));
    return a;
  };
  exports.unstable_shouldYield = M2;
  exports.unstable_wrapCallback = function(a) {
    var b = y2;
    return function() {
      var c = y2;
      y2 = b;
      try {
        return a.apply(this, arguments);
      } finally {
        y2 = c;
      }
    };
  };
})(scheduler_production_min);
{
  scheduler.exports = scheduler_production_min;
}
var schedulerExports = scheduler.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var aa = reactExports, ca = schedulerExports;
function p(a) {
  for (var b = "https://reactjs.org/docs/error-decoder.html?invariant=" + a, c = 1; c < arguments.length; c++) b += "&args[]=" + encodeURIComponent(arguments[c]);
  return "Minified React error #" + a + "; visit " + b + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
var da = /* @__PURE__ */ new Set(), ea = {};
function fa(a, b) {
  ha(a, b);
  ha(a + "Capture", b);
}
function ha(a, b) {
  ea[a] = b;
  for (a = 0; a < b.length; a++) da.add(b[a]);
}
var ia = !("undefined" === typeof window || "undefined" === typeof window.document || "undefined" === typeof window.document.createElement), ja = Object.prototype.hasOwnProperty, ka = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, la = {}, ma = {};
function oa(a) {
  if (ja.call(ma, a)) return true;
  if (ja.call(la, a)) return false;
  if (ka.test(a)) return ma[a] = true;
  la[a] = true;
  return false;
}
function pa(a, b, c, d) {
  if (null !== c && 0 === c.type) return false;
  switch (typeof b) {
    case "function":
    case "symbol":
      return true;
    case "boolean":
      if (d) return false;
      if (null !== c) return !c.acceptsBooleans;
      a = a.toLowerCase().slice(0, 5);
      return "data-" !== a && "aria-" !== a;
    default:
      return false;
  }
}
function qa(a, b, c, d) {
  if (null === b || "undefined" === typeof b || pa(a, b, c, d)) return true;
  if (d) return false;
  if (null !== c) switch (c.type) {
    case 3:
      return !b;
    case 4:
      return false === b;
    case 5:
      return isNaN(b);
    case 6:
      return isNaN(b) || 1 > b;
  }
  return false;
}
function v(a, b, c, d, e, f2, g) {
  this.acceptsBooleans = 2 === b || 3 === b || 4 === b;
  this.attributeName = d;
  this.attributeNamespace = e;
  this.mustUseProperty = c;
  this.propertyName = a;
  this.type = b;
  this.sanitizeURL = f2;
  this.removeEmptyString = g;
}
var z = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(a) {
  z[a] = new v(a, 0, false, a, null, false, false);
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(a) {
  var b = a[0];
  z[b] = new v(b, 1, false, a[1], null, false, false);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(a) {
  z[a] = new v(a, 2, false, a.toLowerCase(), null, false, false);
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(a) {
  z[a] = new v(a, 2, false, a, null, false, false);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(a) {
  z[a] = new v(a, 3, false, a.toLowerCase(), null, false, false);
});
["checked", "multiple", "muted", "selected"].forEach(function(a) {
  z[a] = new v(a, 3, true, a, null, false, false);
});
["capture", "download"].forEach(function(a) {
  z[a] = new v(a, 4, false, a, null, false, false);
});
["cols", "rows", "size", "span"].forEach(function(a) {
  z[a] = new v(a, 6, false, a, null, false, false);
});
["rowSpan", "start"].forEach(function(a) {
  z[a] = new v(a, 5, false, a.toLowerCase(), null, false, false);
});
var ra = /[\-:]([a-z])/g;
function sa(a) {
  return a[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(a) {
  var b = a.replace(
    ra,
    sa
  );
  z[b] = new v(b, 1, false, a, null, false, false);
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(a) {
  var b = a.replace(ra, sa);
  z[b] = new v(b, 1, false, a, "http://www.w3.org/1999/xlink", false, false);
});
["xml:base", "xml:lang", "xml:space"].forEach(function(a) {
  var b = a.replace(ra, sa);
  z[b] = new v(b, 1, false, a, "http://www.w3.org/XML/1998/namespace", false, false);
});
["tabIndex", "crossOrigin"].forEach(function(a) {
  z[a] = new v(a, 1, false, a.toLowerCase(), null, false, false);
});
z.xlinkHref = new v("xlinkHref", 1, false, "xlink:href", "http://www.w3.org/1999/xlink", true, false);
["src", "href", "action", "formAction"].forEach(function(a) {
  z[a] = new v(a, 1, false, a.toLowerCase(), null, true, true);
});
function ta(a, b, c, d) {
  var e = z.hasOwnProperty(b) ? z[b] : null;
  if (null !== e ? 0 !== e.type : d || !(2 < b.length) || "o" !== b[0] && "O" !== b[0] || "n" !== b[1] && "N" !== b[1]) qa(b, c, e, d) && (c = null), d || null === e ? oa(b) && (null === c ? a.removeAttribute(b) : a.setAttribute(b, "" + c)) : e.mustUseProperty ? a[e.propertyName] = null === c ? 3 === e.type ? false : "" : c : (b = e.attributeName, d = e.attributeNamespace, null === c ? a.removeAttribute(b) : (e = e.type, c = 3 === e || 4 === e && true === c ? "" : "" + c, d ? a.setAttributeNS(d, b, c) : a.setAttribute(b, c)));
}
var ua = aa.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, va = Symbol.for("react.element"), wa = Symbol.for("react.portal"), ya = Symbol.for("react.fragment"), za = Symbol.for("react.strict_mode"), Aa = Symbol.for("react.profiler"), Ba = Symbol.for("react.provider"), Ca = Symbol.for("react.context"), Da = Symbol.for("react.forward_ref"), Ea = Symbol.for("react.suspense"), Fa = Symbol.for("react.suspense_list"), Ga = Symbol.for("react.memo"), Ha = Symbol.for("react.lazy");
var Ia = Symbol.for("react.offscreen");
var Ja = Symbol.iterator;
function Ka(a) {
  if (null === a || "object" !== typeof a) return null;
  a = Ja && a[Ja] || a["@@iterator"];
  return "function" === typeof a ? a : null;
}
var A = Object.assign, La;
function Ma(a) {
  if (void 0 === La) try {
    throw Error();
  } catch (c) {
    var b = c.stack.trim().match(/\n( *(at )?)/);
    La = b && b[1] || "";
  }
  return "\n" + La + a;
}
var Na = false;
function Oa(a, b) {
  if (!a || Na) return "";
  Na = true;
  var c = Error.prepareStackTrace;
  Error.prepareStackTrace = void 0;
  try {
    if (b) if (b = function() {
      throw Error();
    }, Object.defineProperty(b.prototype, "props", { set: function() {
      throw Error();
    } }), "object" === typeof Reflect && Reflect.construct) {
      try {
        Reflect.construct(b, []);
      } catch (l2) {
        var d = l2;
      }
      Reflect.construct(a, [], b);
    } else {
      try {
        b.call();
      } catch (l2) {
        d = l2;
      }
      a.call(b.prototype);
    }
    else {
      try {
        throw Error();
      } catch (l2) {
        d = l2;
      }
      a();
    }
  } catch (l2) {
    if (l2 && d && "string" === typeof l2.stack) {
      for (var e = l2.stack.split("\n"), f2 = d.stack.split("\n"), g = e.length - 1, h = f2.length - 1; 1 <= g && 0 <= h && e[g] !== f2[h]; ) h--;
      for (; 1 <= g && 0 <= h; g--, h--) if (e[g] !== f2[h]) {
        if (1 !== g || 1 !== h) {
          do
            if (g--, h--, 0 > h || e[g] !== f2[h]) {
              var k2 = "\n" + e[g].replace(" at new ", " at ");
              a.displayName && k2.includes("<anonymous>") && (k2 = k2.replace("<anonymous>", a.displayName));
              return k2;
            }
          while (1 <= g && 0 <= h);
        }
        break;
      }
    }
  } finally {
    Na = false, Error.prepareStackTrace = c;
  }
  return (a = a ? a.displayName || a.name : "") ? Ma(a) : "";
}
function Pa(a) {
  switch (a.tag) {
    case 5:
      return Ma(a.type);
    case 16:
      return Ma("Lazy");
    case 13:
      return Ma("Suspense");
    case 19:
      return Ma("SuspenseList");
    case 0:
    case 2:
    case 15:
      return a = Oa(a.type, false), a;
    case 11:
      return a = Oa(a.type.render, false), a;
    case 1:
      return a = Oa(a.type, true), a;
    default:
      return "";
  }
}
function Qa(a) {
  if (null == a) return null;
  if ("function" === typeof a) return a.displayName || a.name || null;
  if ("string" === typeof a) return a;
  switch (a) {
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
  if ("object" === typeof a) switch (a.$$typeof) {
    case Ca:
      return (a.displayName || "Context") + ".Consumer";
    case Ba:
      return (a._context.displayName || "Context") + ".Provider";
    case Da:
      var b = a.render;
      a = a.displayName;
      a || (a = b.displayName || b.name || "", a = "" !== a ? "ForwardRef(" + a + ")" : "ForwardRef");
      return a;
    case Ga:
      return b = a.displayName || null, null !== b ? b : Qa(a.type) || "Memo";
    case Ha:
      b = a._payload;
      a = a._init;
      try {
        return Qa(a(b));
      } catch (c) {
      }
  }
  return null;
}
function Ra(a) {
  var b = a.type;
  switch (a.tag) {
    case 24:
      return "Cache";
    case 9:
      return (b.displayName || "Context") + ".Consumer";
    case 10:
      return (b._context.displayName || "Context") + ".Provider";
    case 18:
      return "DehydratedFragment";
    case 11:
      return a = b.render, a = a.displayName || a.name || "", b.displayName || ("" !== a ? "ForwardRef(" + a + ")" : "ForwardRef");
    case 7:
      return "Fragment";
    case 5:
      return b;
    case 4:
      return "Portal";
    case 3:
      return "Root";
    case 6:
      return "Text";
    case 16:
      return Qa(b);
    case 8:
      return b === za ? "StrictMode" : "Mode";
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
      if ("function" === typeof b) return b.displayName || b.name || null;
      if ("string" === typeof b) return b;
  }
  return null;
}
function Sa(a) {
  switch (typeof a) {
    case "boolean":
    case "number":
    case "string":
    case "undefined":
      return a;
    case "object":
      return a;
    default:
      return "";
  }
}
function Ta(a) {
  var b = a.type;
  return (a = a.nodeName) && "input" === a.toLowerCase() && ("checkbox" === b || "radio" === b);
}
function Ua(a) {
  var b = Ta(a) ? "checked" : "value", c = Object.getOwnPropertyDescriptor(a.constructor.prototype, b), d = "" + a[b];
  if (!a.hasOwnProperty(b) && "undefined" !== typeof c && "function" === typeof c.get && "function" === typeof c.set) {
    var e = c.get, f2 = c.set;
    Object.defineProperty(a, b, { configurable: true, get: function() {
      return e.call(this);
    }, set: function(a2) {
      d = "" + a2;
      f2.call(this, a2);
    } });
    Object.defineProperty(a, b, { enumerable: c.enumerable });
    return { getValue: function() {
      return d;
    }, setValue: function(a2) {
      d = "" + a2;
    }, stopTracking: function() {
      a._valueTracker = null;
      delete a[b];
    } };
  }
}
function Va(a) {
  a._valueTracker || (a._valueTracker = Ua(a));
}
function Wa(a) {
  if (!a) return false;
  var b = a._valueTracker;
  if (!b) return true;
  var c = b.getValue();
  var d = "";
  a && (d = Ta(a) ? a.checked ? "true" : "false" : a.value);
  a = d;
  return a !== c ? (b.setValue(a), true) : false;
}
function Xa(a) {
  a = a || ("undefined" !== typeof document ? document : void 0);
  if ("undefined" === typeof a) return null;
  try {
    return a.activeElement || a.body;
  } catch (b) {
    return a.body;
  }
}
function Ya(a, b) {
  var c = b.checked;
  return A({}, b, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: null != c ? c : a._wrapperState.initialChecked });
}
function Za(a, b) {
  var c = null == b.defaultValue ? "" : b.defaultValue, d = null != b.checked ? b.checked : b.defaultChecked;
  c = Sa(null != b.value ? b.value : c);
  a._wrapperState = { initialChecked: d, initialValue: c, controlled: "checkbox" === b.type || "radio" === b.type ? null != b.checked : null != b.value };
}
function ab(a, b) {
  b = b.checked;
  null != b && ta(a, "checked", b, false);
}
function bb(a, b) {
  ab(a, b);
  var c = Sa(b.value), d = b.type;
  if (null != c) if ("number" === d) {
    if (0 === c && "" === a.value || a.value != c) a.value = "" + c;
  } else a.value !== "" + c && (a.value = "" + c);
  else if ("submit" === d || "reset" === d) {
    a.removeAttribute("value");
    return;
  }
  b.hasOwnProperty("value") ? cb(a, b.type, c) : b.hasOwnProperty("defaultValue") && cb(a, b.type, Sa(b.defaultValue));
  null == b.checked && null != b.defaultChecked && (a.defaultChecked = !!b.defaultChecked);
}
function db(a, b, c) {
  if (b.hasOwnProperty("value") || b.hasOwnProperty("defaultValue")) {
    var d = b.type;
    if (!("submit" !== d && "reset" !== d || void 0 !== b.value && null !== b.value)) return;
    b = "" + a._wrapperState.initialValue;
    c || b === a.value || (a.value = b);
    a.defaultValue = b;
  }
  c = a.name;
  "" !== c && (a.name = "");
  a.defaultChecked = !!a._wrapperState.initialChecked;
  "" !== c && (a.name = c);
}
function cb(a, b, c) {
  if ("number" !== b || Xa(a.ownerDocument) !== a) null == c ? a.defaultValue = "" + a._wrapperState.initialValue : a.defaultValue !== "" + c && (a.defaultValue = "" + c);
}
var eb = Array.isArray;
function fb(a, b, c, d) {
  a = a.options;
  if (b) {
    b = {};
    for (var e = 0; e < c.length; e++) b["$" + c[e]] = true;
    for (c = 0; c < a.length; c++) e = b.hasOwnProperty("$" + a[c].value), a[c].selected !== e && (a[c].selected = e), e && d && (a[c].defaultSelected = true);
  } else {
    c = "" + Sa(c);
    b = null;
    for (e = 0; e < a.length; e++) {
      if (a[e].value === c) {
        a[e].selected = true;
        d && (a[e].defaultSelected = true);
        return;
      }
      null !== b || a[e].disabled || (b = a[e]);
    }
    null !== b && (b.selected = true);
  }
}
function gb(a, b) {
  if (null != b.dangerouslySetInnerHTML) throw Error(p(91));
  return A({}, b, { value: void 0, defaultValue: void 0, children: "" + a._wrapperState.initialValue });
}
function hb(a, b) {
  var c = b.value;
  if (null == c) {
    c = b.children;
    b = b.defaultValue;
    if (null != c) {
      if (null != b) throw Error(p(92));
      if (eb(c)) {
        if (1 < c.length) throw Error(p(93));
        c = c[0];
      }
      b = c;
    }
    null == b && (b = "");
    c = b;
  }
  a._wrapperState = { initialValue: Sa(c) };
}
function ib(a, b) {
  var c = Sa(b.value), d = Sa(b.defaultValue);
  null != c && (c = "" + c, c !== a.value && (a.value = c), null == b.defaultValue && a.defaultValue !== c && (a.defaultValue = c));
  null != d && (a.defaultValue = "" + d);
}
function jb(a) {
  var b = a.textContent;
  b === a._wrapperState.initialValue && "" !== b && null !== b && (a.value = b);
}
function kb(a) {
  switch (a) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function lb(a, b) {
  return null == a || "http://www.w3.org/1999/xhtml" === a ? kb(b) : "http://www.w3.org/2000/svg" === a && "foreignObject" === b ? "http://www.w3.org/1999/xhtml" : a;
}
var mb, nb = function(a) {
  return "undefined" !== typeof MSApp && MSApp.execUnsafeLocalFunction ? function(b, c, d, e) {
    MSApp.execUnsafeLocalFunction(function() {
      return a(b, c, d, e);
    });
  } : a;
}(function(a, b) {
  if ("http://www.w3.org/2000/svg" !== a.namespaceURI || "innerHTML" in a) a.innerHTML = b;
  else {
    mb = mb || document.createElement("div");
    mb.innerHTML = "<svg>" + b.valueOf().toString() + "</svg>";
    for (b = mb.firstChild; a.firstChild; ) a.removeChild(a.firstChild);
    for (; b.firstChild; ) a.appendChild(b.firstChild);
  }
});
function ob(a, b) {
  if (b) {
    var c = a.firstChild;
    if (c && c === a.lastChild && 3 === c.nodeType) {
      c.nodeValue = b;
      return;
    }
  }
  a.textContent = b;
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
}, qb = ["Webkit", "ms", "Moz", "O"];
Object.keys(pb).forEach(function(a) {
  qb.forEach(function(b) {
    b = b + a.charAt(0).toUpperCase() + a.substring(1);
    pb[b] = pb[a];
  });
});
function rb(a, b, c) {
  return null == b || "boolean" === typeof b || "" === b ? "" : c || "number" !== typeof b || 0 === b || pb.hasOwnProperty(a) && pb[a] ? ("" + b).trim() : b + "px";
}
function sb(a, b) {
  a = a.style;
  for (var c in b) if (b.hasOwnProperty(c)) {
    var d = 0 === c.indexOf("--"), e = rb(c, b[c], d);
    "float" === c && (c = "cssFloat");
    d ? a.setProperty(c, e) : a[c] = e;
  }
}
var tb = A({ menuitem: true }, { area: true, base: true, br: true, col: true, embed: true, hr: true, img: true, input: true, keygen: true, link: true, meta: true, param: true, source: true, track: true, wbr: true });
function ub(a, b) {
  if (b) {
    if (tb[a] && (null != b.children || null != b.dangerouslySetInnerHTML)) throw Error(p(137, a));
    if (null != b.dangerouslySetInnerHTML) {
      if (null != b.children) throw Error(p(60));
      if ("object" !== typeof b.dangerouslySetInnerHTML || !("__html" in b.dangerouslySetInnerHTML)) throw Error(p(61));
    }
    if (null != b.style && "object" !== typeof b.style) throw Error(p(62));
  }
}
function vb(a, b) {
  if (-1 === a.indexOf("-")) return "string" === typeof b.is;
  switch (a) {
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
function xb(a) {
  a = a.target || a.srcElement || window;
  a.correspondingUseElement && (a = a.correspondingUseElement);
  return 3 === a.nodeType ? a.parentNode : a;
}
var yb = null, zb = null, Ab = null;
function Bb(a) {
  if (a = Cb(a)) {
    if ("function" !== typeof yb) throw Error(p(280));
    var b = a.stateNode;
    b && (b = Db(b), yb(a.stateNode, a.type, b));
  }
}
function Eb(a) {
  zb ? Ab ? Ab.push(a) : Ab = [a] : zb = a;
}
function Fb() {
  if (zb) {
    var a = zb, b = Ab;
    Ab = zb = null;
    Bb(a);
    if (b) for (a = 0; a < b.length; a++) Bb(b[a]);
  }
}
function Gb(a, b) {
  return a(b);
}
function Hb() {
}
var Ib = false;
function Jb(a, b, c) {
  if (Ib) return a(b, c);
  Ib = true;
  try {
    return Gb(a, b, c);
  } finally {
    if (Ib = false, null !== zb || null !== Ab) Hb(), Fb();
  }
}
function Kb(a, b) {
  var c = a.stateNode;
  if (null === c) return null;
  var d = Db(c);
  if (null === d) return null;
  c = d[b];
  a: switch (b) {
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
      (d = !d.disabled) || (a = a.type, d = !("button" === a || "input" === a || "select" === a || "textarea" === a));
      a = !d;
      break a;
    default:
      a = false;
  }
  if (a) return null;
  if (c && "function" !== typeof c) throw Error(p(231, b, typeof c));
  return c;
}
var Lb = false;
if (ia) try {
  var Mb = {};
  Object.defineProperty(Mb, "passive", { get: function() {
    Lb = true;
  } });
  window.addEventListener("test", Mb, Mb);
  window.removeEventListener("test", Mb, Mb);
} catch (a) {
  Lb = false;
}
function Nb(a, b, c, d, e, f2, g, h, k2) {
  var l2 = Array.prototype.slice.call(arguments, 3);
  try {
    b.apply(c, l2);
  } catch (m2) {
    this.onError(m2);
  }
}
var Ob = false, Pb = null, Qb = false, Rb = null, Sb = { onError: function(a) {
  Ob = true;
  Pb = a;
} };
function Tb(a, b, c, d, e, f2, g, h, k2) {
  Ob = false;
  Pb = null;
  Nb.apply(Sb, arguments);
}
function Ub(a, b, c, d, e, f2, g, h, k2) {
  Tb.apply(this, arguments);
  if (Ob) {
    if (Ob) {
      var l2 = Pb;
      Ob = false;
      Pb = null;
    } else throw Error(p(198));
    Qb || (Qb = true, Rb = l2);
  }
}
function Vb(a) {
  var b = a, c = a;
  if (a.alternate) for (; b.return; ) b = b.return;
  else {
    a = b;
    do
      b = a, 0 !== (b.flags & 4098) && (c = b.return), a = b.return;
    while (a);
  }
  return 3 === b.tag ? c : null;
}
function Wb(a) {
  if (13 === a.tag) {
    var b = a.memoizedState;
    null === b && (a = a.alternate, null !== a && (b = a.memoizedState));
    if (null !== b) return b.dehydrated;
  }
  return null;
}
function Xb(a) {
  if (Vb(a) !== a) throw Error(p(188));
}
function Yb(a) {
  var b = a.alternate;
  if (!b) {
    b = Vb(a);
    if (null === b) throw Error(p(188));
    return b !== a ? null : a;
  }
  for (var c = a, d = b; ; ) {
    var e = c.return;
    if (null === e) break;
    var f2 = e.alternate;
    if (null === f2) {
      d = e.return;
      if (null !== d) {
        c = d;
        continue;
      }
      break;
    }
    if (e.child === f2.child) {
      for (f2 = e.child; f2; ) {
        if (f2 === c) return Xb(e), a;
        if (f2 === d) return Xb(e), b;
        f2 = f2.sibling;
      }
      throw Error(p(188));
    }
    if (c.return !== d.return) c = e, d = f2;
    else {
      for (var g = false, h = e.child; h; ) {
        if (h === c) {
          g = true;
          c = e;
          d = f2;
          break;
        }
        if (h === d) {
          g = true;
          d = e;
          c = f2;
          break;
        }
        h = h.sibling;
      }
      if (!g) {
        for (h = f2.child; h; ) {
          if (h === c) {
            g = true;
            c = f2;
            d = e;
            break;
          }
          if (h === d) {
            g = true;
            d = f2;
            c = e;
            break;
          }
          h = h.sibling;
        }
        if (!g) throw Error(p(189));
      }
    }
    if (c.alternate !== d) throw Error(p(190));
  }
  if (3 !== c.tag) throw Error(p(188));
  return c.stateNode.current === c ? a : b;
}
function Zb(a) {
  a = Yb(a);
  return null !== a ? $b(a) : null;
}
function $b(a) {
  if (5 === a.tag || 6 === a.tag) return a;
  for (a = a.child; null !== a; ) {
    var b = $b(a);
    if (null !== b) return b;
    a = a.sibling;
  }
  return null;
}
var ac = ca.unstable_scheduleCallback, bc = ca.unstable_cancelCallback, cc = ca.unstable_shouldYield, dc = ca.unstable_requestPaint, B = ca.unstable_now, ec$1 = ca.unstable_getCurrentPriorityLevel, fc = ca.unstable_ImmediatePriority, gc = ca.unstable_UserBlockingPriority, hc = ca.unstable_NormalPriority, ic = ca.unstable_LowPriority, jc = ca.unstable_IdlePriority, kc = null, lc$1 = null;
function mc(a) {
  if (lc$1 && "function" === typeof lc$1.onCommitFiberRoot) try {
    lc$1.onCommitFiberRoot(kc, a, void 0, 128 === (a.current.flags & 128));
  } catch (b) {
  }
}
var oc = Math.clz32 ? Math.clz32 : nc, pc = Math.log, qc = Math.LN2;
function nc(a) {
  a >>>= 0;
  return 0 === a ? 32 : 31 - (pc(a) / qc | 0) | 0;
}
var rc = 64, sc = 4194304;
function tc(a) {
  switch (a & -a) {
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
      return a & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return a & 130023424;
    case 134217728:
      return 134217728;
    case 268435456:
      return 268435456;
    case 536870912:
      return 536870912;
    case 1073741824:
      return 1073741824;
    default:
      return a;
  }
}
function uc(a, b) {
  var c = a.pendingLanes;
  if (0 === c) return 0;
  var d = 0, e = a.suspendedLanes, f2 = a.pingedLanes, g = c & 268435455;
  if (0 !== g) {
    var h = g & ~e;
    0 !== h ? d = tc(h) : (f2 &= g, 0 !== f2 && (d = tc(f2)));
  } else g = c & ~e, 0 !== g ? d = tc(g) : 0 !== f2 && (d = tc(f2));
  if (0 === d) return 0;
  if (0 !== b && b !== d && 0 === (b & e) && (e = d & -d, f2 = b & -b, e >= f2 || 16 === e && 0 !== (f2 & 4194240))) return b;
  0 !== (d & 4) && (d |= c & 16);
  b = a.entangledLanes;
  if (0 !== b) for (a = a.entanglements, b &= d; 0 < b; ) c = 31 - oc(b), e = 1 << c, d |= a[c], b &= ~e;
  return d;
}
function vc(a, b) {
  switch (a) {
    case 1:
    case 2:
    case 4:
      return b + 250;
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
      return b + 5e3;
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
function wc(a, b) {
  for (var c = a.suspendedLanes, d = a.pingedLanes, e = a.expirationTimes, f2 = a.pendingLanes; 0 < f2; ) {
    var g = 31 - oc(f2), h = 1 << g, k2 = e[g];
    if (-1 === k2) {
      if (0 === (h & c) || 0 !== (h & d)) e[g] = vc(h, b);
    } else k2 <= b && (a.expiredLanes |= h);
    f2 &= ~h;
  }
}
function xc(a) {
  a = a.pendingLanes & -1073741825;
  return 0 !== a ? a : a & 1073741824 ? 1073741824 : 0;
}
function yc() {
  var a = rc;
  rc <<= 1;
  0 === (rc & 4194240) && (rc = 64);
  return a;
}
function zc(a) {
  for (var b = [], c = 0; 31 > c; c++) b.push(a);
  return b;
}
function Ac(a, b, c) {
  a.pendingLanes |= b;
  536870912 !== b && (a.suspendedLanes = 0, a.pingedLanes = 0);
  a = a.eventTimes;
  b = 31 - oc(b);
  a[b] = c;
}
function Bc(a, b) {
  var c = a.pendingLanes & ~b;
  a.pendingLanes = b;
  a.suspendedLanes = 0;
  a.pingedLanes = 0;
  a.expiredLanes &= b;
  a.mutableReadLanes &= b;
  a.entangledLanes &= b;
  b = a.entanglements;
  var d = a.eventTimes;
  for (a = a.expirationTimes; 0 < c; ) {
    var e = 31 - oc(c), f2 = 1 << e;
    b[e] = 0;
    d[e] = -1;
    a[e] = -1;
    c &= ~f2;
  }
}
function Cc(a, b) {
  var c = a.entangledLanes |= b;
  for (a = a.entanglements; c; ) {
    var d = 31 - oc(c), e = 1 << d;
    e & b | a[d] & b && (a[d] |= b);
    c &= ~e;
  }
}
var C = 0;
function Dc(a) {
  a &= -a;
  return 1 < a ? 4 < a ? 0 !== (a & 268435455) ? 16 : 536870912 : 4 : 1;
}
var Ec, Fc, Gc, Hc, Ic, Jc = false, Kc = [], Lc = null, Mc = null, Nc = null, Oc = /* @__PURE__ */ new Map(), Pc = /* @__PURE__ */ new Map(), Qc = [], Rc = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function Sc(a, b) {
  switch (a) {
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
      Oc.delete(b.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      Pc.delete(b.pointerId);
  }
}
function Tc(a, b, c, d, e, f2) {
  if (null === a || a.nativeEvent !== f2) return a = { blockedOn: b, domEventName: c, eventSystemFlags: d, nativeEvent: f2, targetContainers: [e] }, null !== b && (b = Cb(b), null !== b && Fc(b)), a;
  a.eventSystemFlags |= d;
  b = a.targetContainers;
  null !== e && -1 === b.indexOf(e) && b.push(e);
  return a;
}
function Uc(a, b, c, d, e) {
  switch (b) {
    case "focusin":
      return Lc = Tc(Lc, a, b, c, d, e), true;
    case "dragenter":
      return Mc = Tc(Mc, a, b, c, d, e), true;
    case "mouseover":
      return Nc = Tc(Nc, a, b, c, d, e), true;
    case "pointerover":
      var f2 = e.pointerId;
      Oc.set(f2, Tc(Oc.get(f2) || null, a, b, c, d, e));
      return true;
    case "gotpointercapture":
      return f2 = e.pointerId, Pc.set(f2, Tc(Pc.get(f2) || null, a, b, c, d, e)), true;
  }
  return false;
}
function Vc(a) {
  var b = Wc(a.target);
  if (null !== b) {
    var c = Vb(b);
    if (null !== c) {
      if (b = c.tag, 13 === b) {
        if (b = Wb(c), null !== b) {
          a.blockedOn = b;
          Ic(a.priority, function() {
            Gc(c);
          });
          return;
        }
      } else if (3 === b && c.stateNode.current.memoizedState.isDehydrated) {
        a.blockedOn = 3 === c.tag ? c.stateNode.containerInfo : null;
        return;
      }
    }
  }
  a.blockedOn = null;
}
function Xc(a) {
  if (null !== a.blockedOn) return false;
  for (var b = a.targetContainers; 0 < b.length; ) {
    var c = Yc(a.domEventName, a.eventSystemFlags, b[0], a.nativeEvent);
    if (null === c) {
      c = a.nativeEvent;
      var d = new c.constructor(c.type, c);
      wb = d;
      c.target.dispatchEvent(d);
      wb = null;
    } else return b = Cb(c), null !== b && Fc(b), a.blockedOn = c, false;
    b.shift();
  }
  return true;
}
function Zc(a, b, c) {
  Xc(a) && c.delete(b);
}
function $c() {
  Jc = false;
  null !== Lc && Xc(Lc) && (Lc = null);
  null !== Mc && Xc(Mc) && (Mc = null);
  null !== Nc && Xc(Nc) && (Nc = null);
  Oc.forEach(Zc);
  Pc.forEach(Zc);
}
function ad(a, b) {
  a.blockedOn === b && (a.blockedOn = null, Jc || (Jc = true, ca.unstable_scheduleCallback(ca.unstable_NormalPriority, $c)));
}
function bd(a) {
  function b(b3) {
    return ad(b3, a);
  }
  if (0 < Kc.length) {
    ad(Kc[0], a);
    for (var c = 1; c < Kc.length; c++) {
      var d = Kc[c];
      d.blockedOn === a && (d.blockedOn = null);
    }
  }
  null !== Lc && ad(Lc, a);
  null !== Mc && ad(Mc, a);
  null !== Nc && ad(Nc, a);
  Oc.forEach(b);
  Pc.forEach(b);
  for (c = 0; c < Qc.length; c++) d = Qc[c], d.blockedOn === a && (d.blockedOn = null);
  for (; 0 < Qc.length && (c = Qc[0], null === c.blockedOn); ) Vc(c), null === c.blockedOn && Qc.shift();
}
var cd = ua.ReactCurrentBatchConfig, dd = true;
function ed(a, b, c, d) {
  var e = C, f2 = cd.transition;
  cd.transition = null;
  try {
    C = 1, fd$1(a, b, c, d);
  } finally {
    C = e, cd.transition = f2;
  }
}
function gd(a, b, c, d) {
  var e = C, f2 = cd.transition;
  cd.transition = null;
  try {
    C = 4, fd$1(a, b, c, d);
  } finally {
    C = e, cd.transition = f2;
  }
}
function fd$1(a, b, c, d) {
  if (dd) {
    var e = Yc(a, b, c, d);
    if (null === e) hd(a, b, d, id, c), Sc(a, d);
    else if (Uc(e, a, b, c, d)) d.stopPropagation();
    else if (Sc(a, d), b & 4 && -1 < Rc.indexOf(a)) {
      for (; null !== e; ) {
        var f2 = Cb(e);
        null !== f2 && Ec(f2);
        f2 = Yc(a, b, c, d);
        null === f2 && hd(a, b, d, id, c);
        if (f2 === e) break;
        e = f2;
      }
      null !== e && d.stopPropagation();
    } else hd(a, b, d, null, c);
  }
}
var id = null;
function Yc(a, b, c, d) {
  id = null;
  a = xb(d);
  a = Wc(a);
  if (null !== a) if (b = Vb(a), null === b) a = null;
  else if (c = b.tag, 13 === c) {
    a = Wb(b);
    if (null !== a) return a;
    a = null;
  } else if (3 === c) {
    if (b.stateNode.current.memoizedState.isDehydrated) return 3 === b.tag ? b.stateNode.containerInfo : null;
    a = null;
  } else b !== a && (a = null);
  id = a;
  return null;
}
function jd(a) {
  switch (a) {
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
      switch (ec$1()) {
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
var kd = null, ld = null, md = null;
function nd() {
  if (md) return md;
  var a, b = ld, c = b.length, d, e = "value" in kd ? kd.value : kd.textContent, f2 = e.length;
  for (a = 0; a < c && b[a] === e[a]; a++) ;
  var g = c - a;
  for (d = 1; d <= g && b[c - d] === e[f2 - d]; d++) ;
  return md = e.slice(a, 1 < d ? 1 - d : void 0);
}
function od(a) {
  var b = a.keyCode;
  "charCode" in a ? (a = a.charCode, 0 === a && 13 === b && (a = 13)) : a = b;
  10 === a && (a = 13);
  return 32 <= a || 13 === a ? a : 0;
}
function pd() {
  return true;
}
function qd() {
  return false;
}
function rd(a) {
  function b(b3, d, e, f2, g) {
    this._reactName = b3;
    this._targetInst = e;
    this.type = d;
    this.nativeEvent = f2;
    this.target = g;
    this.currentTarget = null;
    for (var c in a) a.hasOwnProperty(c) && (b3 = a[c], this[c] = b3 ? b3(f2) : f2[c]);
    this.isDefaultPrevented = (null != f2.defaultPrevented ? f2.defaultPrevented : false === f2.returnValue) ? pd : qd;
    this.isPropagationStopped = qd;
    return this;
  }
  A(b.prototype, { preventDefault: function() {
    this.defaultPrevented = true;
    var a2 = this.nativeEvent;
    a2 && (a2.preventDefault ? a2.preventDefault() : "unknown" !== typeof a2.returnValue && (a2.returnValue = false), this.isDefaultPrevented = pd);
  }, stopPropagation: function() {
    var a2 = this.nativeEvent;
    a2 && (a2.stopPropagation ? a2.stopPropagation() : "unknown" !== typeof a2.cancelBubble && (a2.cancelBubble = true), this.isPropagationStopped = pd);
  }, persist: function() {
  }, isPersistent: pd });
  return b;
}
var sd = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(a) {
  return a.timeStamp || Date.now();
}, defaultPrevented: 0, isTrusted: 0 }, td$1 = rd(sd), ud = A({}, sd, { view: 0, detail: 0 }), vd = rd(ud), wd, xd, yd, Ad = A({}, ud, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: zd, button: 0, buttons: 0, relatedTarget: function(a) {
  return void 0 === a.relatedTarget ? a.fromElement === a.srcElement ? a.toElement : a.fromElement : a.relatedTarget;
}, movementX: function(a) {
  if ("movementX" in a) return a.movementX;
  a !== yd && (yd && "mousemove" === a.type ? (wd = a.screenX - yd.screenX, xd = a.screenY - yd.screenY) : xd = wd = 0, yd = a);
  return wd;
}, movementY: function(a) {
  return "movementY" in a ? a.movementY : xd;
} }), Bd = rd(Ad), Cd = A({}, Ad, { dataTransfer: 0 }), Dd = rd(Cd), Ed = A({}, ud, { relatedTarget: 0 }), Fd = rd(Ed), Gd = A({}, sd, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Hd = rd(Gd), Id = A({}, sd, { clipboardData: function(a) {
  return "clipboardData" in a ? a.clipboardData : window.clipboardData;
} }), Jd = rd(Id), Kd = A({}, sd, { data: 0 }), Ld = rd(Kd), Md = {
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
}, Nd = {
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
}, Od = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
function Pd(a) {
  var b = this.nativeEvent;
  return b.getModifierState ? b.getModifierState(a) : (a = Od[a]) ? !!b[a] : false;
}
function zd() {
  return Pd;
}
var Qd = A({}, ud, { key: function(a) {
  if (a.key) {
    var b = Md[a.key] || a.key;
    if ("Unidentified" !== b) return b;
  }
  return "keypress" === a.type ? (a = od(a), 13 === a ? "Enter" : String.fromCharCode(a)) : "keydown" === a.type || "keyup" === a.type ? Nd[a.keyCode] || "Unidentified" : "";
}, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: zd, charCode: function(a) {
  return "keypress" === a.type ? od(a) : 0;
}, keyCode: function(a) {
  return "keydown" === a.type || "keyup" === a.type ? a.keyCode : 0;
}, which: function(a) {
  return "keypress" === a.type ? od(a) : "keydown" === a.type || "keyup" === a.type ? a.keyCode : 0;
} }), Rd = rd(Qd), Sd = A({}, Ad, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Td = rd(Sd), Ud = A({}, ud, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: zd }), Vd = rd(Ud), Wd = A({}, sd, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Xd = rd(Wd), Yd = A({}, Ad, {
  deltaX: function(a) {
    return "deltaX" in a ? a.deltaX : "wheelDeltaX" in a ? -a.wheelDeltaX : 0;
  },
  deltaY: function(a) {
    return "deltaY" in a ? a.deltaY : "wheelDeltaY" in a ? -a.wheelDeltaY : "wheelDelta" in a ? -a.wheelDelta : 0;
  },
  deltaZ: 0,
  deltaMode: 0
}), Zd = rd(Yd), $d = [9, 13, 27, 32], ae = ia && "CompositionEvent" in window, be = null;
ia && "documentMode" in document && (be = document.documentMode);
var ce = ia && "TextEvent" in window && !be, de = ia && (!ae || be && 8 < be && 11 >= be), ee = String.fromCharCode(32), fe = false;
function ge(a, b) {
  switch (a) {
    case "keyup":
      return -1 !== $d.indexOf(b.keyCode);
    case "keydown":
      return 229 !== b.keyCode;
    case "keypress":
    case "mousedown":
    case "focusout":
      return true;
    default:
      return false;
  }
}
function he(a) {
  a = a.detail;
  return "object" === typeof a && "data" in a ? a.data : null;
}
var ie = false;
function je(a, b) {
  switch (a) {
    case "compositionend":
      return he(b);
    case "keypress":
      if (32 !== b.which) return null;
      fe = true;
      return ee;
    case "textInput":
      return a = b.data, a === ee && fe ? null : a;
    default:
      return null;
  }
}
function ke(a, b) {
  if (ie) return "compositionend" === a || !ae && ge(a, b) ? (a = nd(), md = ld = kd = null, ie = false, a) : null;
  switch (a) {
    case "paste":
      return null;
    case "keypress":
      if (!(b.ctrlKey || b.altKey || b.metaKey) || b.ctrlKey && b.altKey) {
        if (b.char && 1 < b.char.length) return b.char;
        if (b.which) return String.fromCharCode(b.which);
      }
      return null;
    case "compositionend":
      return de && "ko" !== b.locale ? null : b.data;
    default:
      return null;
  }
}
var le = { color: true, date: true, datetime: true, "datetime-local": true, email: true, month: true, number: true, password: true, range: true, search: true, tel: true, text: true, time: true, url: true, week: true };
function me(a) {
  var b = a && a.nodeName && a.nodeName.toLowerCase();
  return "input" === b ? !!le[a.type] : "textarea" === b ? true : false;
}
function ne(a, b, c, d) {
  Eb(d);
  b = oe(b, "onChange");
  0 < b.length && (c = new td$1("onChange", "change", null, c, d), a.push({ event: c, listeners: b }));
}
var pe = null, qe = null;
function re$1(a) {
  se(a, 0);
}
function te$1(a) {
  var b = ue(a);
  if (Wa(b)) return a;
}
function ve(a, b) {
  if ("change" === a) return b;
}
var we = false;
if (ia) {
  var xe;
  if (ia) {
    var ye = "oninput" in document;
    if (!ye) {
      var ze = document.createElement("div");
      ze.setAttribute("oninput", "return;");
      ye = "function" === typeof ze.oninput;
    }
    xe = ye;
  } else xe = false;
  we = xe && (!document.documentMode || 9 < document.documentMode);
}
function Ae() {
  pe && (pe.detachEvent("onpropertychange", Be), qe = pe = null);
}
function Be(a) {
  if ("value" === a.propertyName && te$1(qe)) {
    var b = [];
    ne(b, qe, a, xb(a));
    Jb(re$1, b);
  }
}
function Ce(a, b, c) {
  "focusin" === a ? (Ae(), pe = b, qe = c, pe.attachEvent("onpropertychange", Be)) : "focusout" === a && Ae();
}
function De(a) {
  if ("selectionchange" === a || "keyup" === a || "keydown" === a) return te$1(qe);
}
function Ee(a, b) {
  if ("click" === a) return te$1(b);
}
function Fe(a, b) {
  if ("input" === a || "change" === a) return te$1(b);
}
function Ge(a, b) {
  return a === b && (0 !== a || 1 / a === 1 / b) || a !== a && b !== b;
}
var He = "function" === typeof Object.is ? Object.is : Ge;
function Ie(a, b) {
  if (He(a, b)) return true;
  if ("object" !== typeof a || null === a || "object" !== typeof b || null === b) return false;
  var c = Object.keys(a), d = Object.keys(b);
  if (c.length !== d.length) return false;
  for (d = 0; d < c.length; d++) {
    var e = c[d];
    if (!ja.call(b, e) || !He(a[e], b[e])) return false;
  }
  return true;
}
function Je(a) {
  for (; a && a.firstChild; ) a = a.firstChild;
  return a;
}
function Ke(a, b) {
  var c = Je(a);
  a = 0;
  for (var d; c; ) {
    if (3 === c.nodeType) {
      d = a + c.textContent.length;
      if (a <= b && d >= b) return { node: c, offset: b - a };
      a = d;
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
function Le(a, b) {
  return a && b ? a === b ? true : a && 3 === a.nodeType ? false : b && 3 === b.nodeType ? Le(a, b.parentNode) : "contains" in a ? a.contains(b) : a.compareDocumentPosition ? !!(a.compareDocumentPosition(b) & 16) : false : false;
}
function Me() {
  for (var a = window, b = Xa(); b instanceof a.HTMLIFrameElement; ) {
    try {
      var c = "string" === typeof b.contentWindow.location.href;
    } catch (d) {
      c = false;
    }
    if (c) a = b.contentWindow;
    else break;
    b = Xa(a.document);
  }
  return b;
}
function Ne(a) {
  var b = a && a.nodeName && a.nodeName.toLowerCase();
  return b && ("input" === b && ("text" === a.type || "search" === a.type || "tel" === a.type || "url" === a.type || "password" === a.type) || "textarea" === b || "true" === a.contentEditable);
}
function Oe(a) {
  var b = Me(), c = a.focusedElem, d = a.selectionRange;
  if (b !== c && c && c.ownerDocument && Le(c.ownerDocument.documentElement, c)) {
    if (null !== d && Ne(c)) {
      if (b = d.start, a = d.end, void 0 === a && (a = b), "selectionStart" in c) c.selectionStart = b, c.selectionEnd = Math.min(a, c.value.length);
      else if (a = (b = c.ownerDocument || document) && b.defaultView || window, a.getSelection) {
        a = a.getSelection();
        var e = c.textContent.length, f2 = Math.min(d.start, e);
        d = void 0 === d.end ? f2 : Math.min(d.end, e);
        !a.extend && f2 > d && (e = d, d = f2, f2 = e);
        e = Ke(c, f2);
        var g = Ke(
          c,
          d
        );
        e && g && (1 !== a.rangeCount || a.anchorNode !== e.node || a.anchorOffset !== e.offset || a.focusNode !== g.node || a.focusOffset !== g.offset) && (b = b.createRange(), b.setStart(e.node, e.offset), a.removeAllRanges(), f2 > d ? (a.addRange(b), a.extend(g.node, g.offset)) : (b.setEnd(g.node, g.offset), a.addRange(b)));
      }
    }
    b = [];
    for (a = c; a = a.parentNode; ) 1 === a.nodeType && b.push({ element: a, left: a.scrollLeft, top: a.scrollTop });
    "function" === typeof c.focus && c.focus();
    for (c = 0; c < b.length; c++) a = b[c], a.element.scrollLeft = a.left, a.element.scrollTop = a.top;
  }
}
var Pe = ia && "documentMode" in document && 11 >= document.documentMode, Qe = null, Re = null, Se = null, Te = false;
function Ue(a, b, c) {
  var d = c.window === c ? c.document : 9 === c.nodeType ? c : c.ownerDocument;
  Te || null == Qe || Qe !== Xa(d) || (d = Qe, "selectionStart" in d && Ne(d) ? d = { start: d.selectionStart, end: d.selectionEnd } : (d = (d.ownerDocument && d.ownerDocument.defaultView || window).getSelection(), d = { anchorNode: d.anchorNode, anchorOffset: d.anchorOffset, focusNode: d.focusNode, focusOffset: d.focusOffset }), Se && Ie(Se, d) || (Se = d, d = oe(Re, "onSelect"), 0 < d.length && (b = new td$1("onSelect", "select", null, b, c), a.push({ event: b, listeners: d }), b.target = Qe)));
}
function Ve(a, b) {
  var c = {};
  c[a.toLowerCase()] = b.toLowerCase();
  c["Webkit" + a] = "webkit" + b;
  c["Moz" + a] = "moz" + b;
  return c;
}
var We = { animationend: Ve("Animation", "AnimationEnd"), animationiteration: Ve("Animation", "AnimationIteration"), animationstart: Ve("Animation", "AnimationStart"), transitionend: Ve("Transition", "TransitionEnd") }, Xe = {}, Ye = {};
ia && (Ye = document.createElement("div").style, "AnimationEvent" in window || (delete We.animationend.animation, delete We.animationiteration.animation, delete We.animationstart.animation), "TransitionEvent" in window || delete We.transitionend.transition);
function Ze(a) {
  if (Xe[a]) return Xe[a];
  if (!We[a]) return a;
  var b = We[a], c;
  for (c in b) if (b.hasOwnProperty(c) && c in Ye) return Xe[a] = b[c];
  return a;
}
var $e = Ze("animationend"), af = Ze("animationiteration"), bf = Ze("animationstart"), cf = Ze("transitionend"), df = /* @__PURE__ */ new Map(), ef = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function ff(a, b) {
  df.set(a, b);
  fa(b, [a]);
}
for (var gf = 0; gf < ef.length; gf++) {
  var hf = ef[gf], jf = hf.toLowerCase(), kf = hf[0].toUpperCase() + hf.slice(1);
  ff(jf, "on" + kf);
}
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
var lf = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), mf = new Set("cancel close invalid load scroll toggle".split(" ").concat(lf));
function nf(a, b, c) {
  var d = a.type || "unknown-event";
  a.currentTarget = c;
  Ub(d, b, void 0, a);
  a.currentTarget = null;
}
function se(a, b) {
  b = 0 !== (b & 4);
  for (var c = 0; c < a.length; c++) {
    var d = a[c], e = d.event;
    d = d.listeners;
    a: {
      var f2 = void 0;
      if (b) for (var g = d.length - 1; 0 <= g; g--) {
        var h = d[g], k2 = h.instance, l2 = h.currentTarget;
        h = h.listener;
        if (k2 !== f2 && e.isPropagationStopped()) break a;
        nf(e, h, l2);
        f2 = k2;
      }
      else for (g = 0; g < d.length; g++) {
        h = d[g];
        k2 = h.instance;
        l2 = h.currentTarget;
        h = h.listener;
        if (k2 !== f2 && e.isPropagationStopped()) break a;
        nf(e, h, l2);
        f2 = k2;
      }
    }
  }
  if (Qb) throw a = Rb, Qb = false, Rb = null, a;
}
function D(a, b) {
  var c = b[of];
  void 0 === c && (c = b[of] = /* @__PURE__ */ new Set());
  var d = a + "__bubble";
  c.has(d) || (pf(b, a, 2, false), c.add(d));
}
function qf(a, b, c) {
  var d = 0;
  b && (d |= 4);
  pf(c, a, d, b);
}
var rf = "_reactListening" + Math.random().toString(36).slice(2);
function sf(a) {
  if (!a[rf]) {
    a[rf] = true;
    da.forEach(function(b3) {
      "selectionchange" !== b3 && (mf.has(b3) || qf(b3, false, a), qf(b3, true, a));
    });
    var b = 9 === a.nodeType ? a : a.ownerDocument;
    null === b || b[rf] || (b[rf] = true, qf("selectionchange", false, b));
  }
}
function pf(a, b, c, d) {
  switch (jd(b)) {
    case 1:
      var e = ed;
      break;
    case 4:
      e = gd;
      break;
    default:
      e = fd$1;
  }
  c = e.bind(null, b, c, a);
  e = void 0;
  !Lb || "touchstart" !== b && "touchmove" !== b && "wheel" !== b || (e = true);
  d ? void 0 !== e ? a.addEventListener(b, c, { capture: true, passive: e }) : a.addEventListener(b, c, true) : void 0 !== e ? a.addEventListener(b, c, { passive: e }) : a.addEventListener(b, c, false);
}
function hd(a, b, c, d, e) {
  var f2 = d;
  if (0 === (b & 1) && 0 === (b & 2) && null !== d) a: for (; ; ) {
    if (null === d) return;
    var g = d.tag;
    if (3 === g || 4 === g) {
      var h = d.stateNode.containerInfo;
      if (h === e || 8 === h.nodeType && h.parentNode === e) break;
      if (4 === g) for (g = d.return; null !== g; ) {
        var k2 = g.tag;
        if (3 === k2 || 4 === k2) {
          if (k2 = g.stateNode.containerInfo, k2 === e || 8 === k2.nodeType && k2.parentNode === e) return;
        }
        g = g.return;
      }
      for (; null !== h; ) {
        g = Wc(h);
        if (null === g) return;
        k2 = g.tag;
        if (5 === k2 || 6 === k2) {
          d = f2 = g;
          continue a;
        }
        h = h.parentNode;
      }
    }
    d = d.return;
  }
  Jb(function() {
    var d2 = f2, e2 = xb(c), g2 = [];
    a: {
      var h2 = df.get(a);
      if (void 0 !== h2) {
        var k3 = td$1, n2 = a;
        switch (a) {
          case "keypress":
            if (0 === od(c)) break a;
          case "keydown":
          case "keyup":
            k3 = Rd;
            break;
          case "focusin":
            n2 = "focus";
            k3 = Fd;
            break;
          case "focusout":
            n2 = "blur";
            k3 = Fd;
            break;
          case "beforeblur":
          case "afterblur":
            k3 = Fd;
            break;
          case "click":
            if (2 === c.button) break a;
          case "auxclick":
          case "dblclick":
          case "mousedown":
          case "mousemove":
          case "mouseup":
          case "mouseout":
          case "mouseover":
          case "contextmenu":
            k3 = Bd;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            k3 = Dd;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            k3 = Vd;
            break;
          case $e:
          case af:
          case bf:
            k3 = Hd;
            break;
          case cf:
            k3 = Xd;
            break;
          case "scroll":
            k3 = vd;
            break;
          case "wheel":
            k3 = Zd;
            break;
          case "copy":
          case "cut":
          case "paste":
            k3 = Jd;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            k3 = Td;
        }
        var t2 = 0 !== (b & 4), J2 = !t2 && "scroll" === a, x = t2 ? null !== h2 ? h2 + "Capture" : null : h2;
        t2 = [];
        for (var w2 = d2, u2; null !== w2; ) {
          u2 = w2;
          var F2 = u2.stateNode;
          5 === u2.tag && null !== F2 && (u2 = F2, null !== x && (F2 = Kb(w2, x), null != F2 && t2.push(tf(w2, F2, u2))));
          if (J2) break;
          w2 = w2.return;
        }
        0 < t2.length && (h2 = new k3(h2, n2, null, c, e2), g2.push({ event: h2, listeners: t2 }));
      }
    }
    if (0 === (b & 7)) {
      a: {
        h2 = "mouseover" === a || "pointerover" === a;
        k3 = "mouseout" === a || "pointerout" === a;
        if (h2 && c !== wb && (n2 = c.relatedTarget || c.fromElement) && (Wc(n2) || n2[uf])) break a;
        if (k3 || h2) {
          h2 = e2.window === e2 ? e2 : (h2 = e2.ownerDocument) ? h2.defaultView || h2.parentWindow : window;
          if (k3) {
            if (n2 = c.relatedTarget || c.toElement, k3 = d2, n2 = n2 ? Wc(n2) : null, null !== n2 && (J2 = Vb(n2), n2 !== J2 || 5 !== n2.tag && 6 !== n2.tag)) n2 = null;
          } else k3 = null, n2 = d2;
          if (k3 !== n2) {
            t2 = Bd;
            F2 = "onMouseLeave";
            x = "onMouseEnter";
            w2 = "mouse";
            if ("pointerout" === a || "pointerover" === a) t2 = Td, F2 = "onPointerLeave", x = "onPointerEnter", w2 = "pointer";
            J2 = null == k3 ? h2 : ue(k3);
            u2 = null == n2 ? h2 : ue(n2);
            h2 = new t2(F2, w2 + "leave", k3, c, e2);
            h2.target = J2;
            h2.relatedTarget = u2;
            F2 = null;
            Wc(e2) === d2 && (t2 = new t2(x, w2 + "enter", n2, c, e2), t2.target = u2, t2.relatedTarget = J2, F2 = t2);
            J2 = F2;
            if (k3 && n2) b: {
              t2 = k3;
              x = n2;
              w2 = 0;
              for (u2 = t2; u2; u2 = vf(u2)) w2++;
              u2 = 0;
              for (F2 = x; F2; F2 = vf(F2)) u2++;
              for (; 0 < w2 - u2; ) t2 = vf(t2), w2--;
              for (; 0 < u2 - w2; ) x = vf(x), u2--;
              for (; w2--; ) {
                if (t2 === x || null !== x && t2 === x.alternate) break b;
                t2 = vf(t2);
                x = vf(x);
              }
              t2 = null;
            }
            else t2 = null;
            null !== k3 && wf(g2, h2, k3, t2, false);
            null !== n2 && null !== J2 && wf(g2, J2, n2, t2, true);
          }
        }
      }
      a: {
        h2 = d2 ? ue(d2) : window;
        k3 = h2.nodeName && h2.nodeName.toLowerCase();
        if ("select" === k3 || "input" === k3 && "file" === h2.type) var na = ve;
        else if (me(h2)) if (we) na = Fe;
        else {
          na = De;
          var xa = Ce;
        }
        else (k3 = h2.nodeName) && "input" === k3.toLowerCase() && ("checkbox" === h2.type || "radio" === h2.type) && (na = Ee);
        if (na && (na = na(a, d2))) {
          ne(g2, na, c, e2);
          break a;
        }
        xa && xa(a, h2, d2);
        "focusout" === a && (xa = h2._wrapperState) && xa.controlled && "number" === h2.type && cb(h2, "number", h2.value);
      }
      xa = d2 ? ue(d2) : window;
      switch (a) {
        case "focusin":
          if (me(xa) || "true" === xa.contentEditable) Qe = xa, Re = d2, Se = null;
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
          Ue(g2, c, e2);
          break;
        case "selectionchange":
          if (Pe) break;
        case "keydown":
        case "keyup":
          Ue(g2, c, e2);
      }
      var $a;
      if (ae) b: {
        switch (a) {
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
      else ie ? ge(a, c) && (ba = "onCompositionEnd") : "keydown" === a && 229 === c.keyCode && (ba = "onCompositionStart");
      ba && (de && "ko" !== c.locale && (ie || "onCompositionStart" !== ba ? "onCompositionEnd" === ba && ie && ($a = nd()) : (kd = e2, ld = "value" in kd ? kd.value : kd.textContent, ie = true)), xa = oe(d2, ba), 0 < xa.length && (ba = new Ld(ba, a, null, c, e2), g2.push({ event: ba, listeners: xa }), $a ? ba.data = $a : ($a = he(c), null !== $a && (ba.data = $a))));
      if ($a = ce ? je(a, c) : ke(a, c)) d2 = oe(d2, "onBeforeInput"), 0 < d2.length && (e2 = new Ld("onBeforeInput", "beforeinput", null, c, e2), g2.push({ event: e2, listeners: d2 }), e2.data = $a);
    }
    se(g2, b);
  });
}
function tf(a, b, c) {
  return { instance: a, listener: b, currentTarget: c };
}
function oe(a, b) {
  for (var c = b + "Capture", d = []; null !== a; ) {
    var e = a, f2 = e.stateNode;
    5 === e.tag && null !== f2 && (e = f2, f2 = Kb(a, c), null != f2 && d.unshift(tf(a, f2, e)), f2 = Kb(a, b), null != f2 && d.push(tf(a, f2, e)));
    a = a.return;
  }
  return d;
}
function vf(a) {
  if (null === a) return null;
  do
    a = a.return;
  while (a && 5 !== a.tag);
  return a ? a : null;
}
function wf(a, b, c, d, e) {
  for (var f2 = b._reactName, g = []; null !== c && c !== d; ) {
    var h = c, k2 = h.alternate, l2 = h.stateNode;
    if (null !== k2 && k2 === d) break;
    5 === h.tag && null !== l2 && (h = l2, e ? (k2 = Kb(c, f2), null != k2 && g.unshift(tf(c, k2, h))) : e || (k2 = Kb(c, f2), null != k2 && g.push(tf(c, k2, h))));
    c = c.return;
  }
  0 !== g.length && a.push({ event: b, listeners: g });
}
var xf = /\r\n?/g, yf = /\u0000|\uFFFD/g;
function zf(a) {
  return ("string" === typeof a ? a : "" + a).replace(xf, "\n").replace(yf, "");
}
function Af(a, b, c) {
  b = zf(b);
  if (zf(a) !== b && c) throw Error(p(425));
}
function Bf() {
}
var Cf = null, Df = null;
function Ef(a, b) {
  return "textarea" === a || "noscript" === a || "string" === typeof b.children || "number" === typeof b.children || "object" === typeof b.dangerouslySetInnerHTML && null !== b.dangerouslySetInnerHTML && null != b.dangerouslySetInnerHTML.__html;
}
var Ff = "function" === typeof setTimeout ? setTimeout : void 0, Gf = "function" === typeof clearTimeout ? clearTimeout : void 0, Hf = "function" === typeof Promise ? Promise : void 0, Jf = "function" === typeof queueMicrotask ? queueMicrotask : "undefined" !== typeof Hf ? function(a) {
  return Hf.resolve(null).then(a).catch(If);
} : Ff;
function If(a) {
  setTimeout(function() {
    throw a;
  });
}
function Kf(a, b) {
  var c = b, d = 0;
  do {
    var e = c.nextSibling;
    a.removeChild(c);
    if (e && 8 === e.nodeType) if (c = e.data, "/$" === c) {
      if (0 === d) {
        a.removeChild(e);
        bd(b);
        return;
      }
      d--;
    } else "$" !== c && "$?" !== c && "$!" !== c || d++;
    c = e;
  } while (c);
  bd(b);
}
function Lf(a) {
  for (; null != a; a = a.nextSibling) {
    var b = a.nodeType;
    if (1 === b || 3 === b) break;
    if (8 === b) {
      b = a.data;
      if ("$" === b || "$!" === b || "$?" === b) break;
      if ("/$" === b) return null;
    }
  }
  return a;
}
function Mf(a) {
  a = a.previousSibling;
  for (var b = 0; a; ) {
    if (8 === a.nodeType) {
      var c = a.data;
      if ("$" === c || "$!" === c || "$?" === c) {
        if (0 === b) return a;
        b--;
      } else "/$" === c && b++;
    }
    a = a.previousSibling;
  }
  return null;
}
var Nf = Math.random().toString(36).slice(2), Of = "__reactFiber$" + Nf, Pf = "__reactProps$" + Nf, uf = "__reactContainer$" + Nf, of = "__reactEvents$" + Nf, Qf = "__reactListeners$" + Nf, Rf = "__reactHandles$" + Nf;
function Wc(a) {
  var b = a[Of];
  if (b) return b;
  for (var c = a.parentNode; c; ) {
    if (b = c[uf] || c[Of]) {
      c = b.alternate;
      if (null !== b.child || null !== c && null !== c.child) for (a = Mf(a); null !== a; ) {
        if (c = a[Of]) return c;
        a = Mf(a);
      }
      return b;
    }
    a = c;
    c = a.parentNode;
  }
  return null;
}
function Cb(a) {
  a = a[Of] || a[uf];
  return !a || 5 !== a.tag && 6 !== a.tag && 13 !== a.tag && 3 !== a.tag ? null : a;
}
function ue(a) {
  if (5 === a.tag || 6 === a.tag) return a.stateNode;
  throw Error(p(33));
}
function Db(a) {
  return a[Pf] || null;
}
var Sf = [], Tf = -1;
function Uf(a) {
  return { current: a };
}
function E(a) {
  0 > Tf || (a.current = Sf[Tf], Sf[Tf] = null, Tf--);
}
function G(a, b) {
  Tf++;
  Sf[Tf] = a.current;
  a.current = b;
}
var Vf = {}, H = Uf(Vf), Wf = Uf(false), Xf = Vf;
function Yf(a, b) {
  var c = a.type.contextTypes;
  if (!c) return Vf;
  var d = a.stateNode;
  if (d && d.__reactInternalMemoizedUnmaskedChildContext === b) return d.__reactInternalMemoizedMaskedChildContext;
  var e = {}, f2;
  for (f2 in c) e[f2] = b[f2];
  d && (a = a.stateNode, a.__reactInternalMemoizedUnmaskedChildContext = b, a.__reactInternalMemoizedMaskedChildContext = e);
  return e;
}
function Zf(a) {
  a = a.childContextTypes;
  return null !== a && void 0 !== a;
}
function $f() {
  E(Wf);
  E(H);
}
function ag(a, b, c) {
  if (H.current !== Vf) throw Error(p(168));
  G(H, b);
  G(Wf, c);
}
function bg(a, b, c) {
  var d = a.stateNode;
  b = b.childContextTypes;
  if ("function" !== typeof d.getChildContext) return c;
  d = d.getChildContext();
  for (var e in d) if (!(e in b)) throw Error(p(108, Ra(a) || "Unknown", e));
  return A({}, c, d);
}
function cg(a) {
  a = (a = a.stateNode) && a.__reactInternalMemoizedMergedChildContext || Vf;
  Xf = H.current;
  G(H, a);
  G(Wf, Wf.current);
  return true;
}
function dg(a, b, c) {
  var d = a.stateNode;
  if (!d) throw Error(p(169));
  c ? (a = bg(a, b, Xf), d.__reactInternalMemoizedMergedChildContext = a, E(Wf), E(H), G(H, a)) : E(Wf);
  G(Wf, c);
}
var eg = null, fg = false, gg = false;
function hg(a) {
  null === eg ? eg = [a] : eg.push(a);
}
function ig(a) {
  fg = true;
  hg(a);
}
function jg() {
  if (!gg && null !== eg) {
    gg = true;
    var a = 0, b = C;
    try {
      var c = eg;
      for (C = 1; a < c.length; a++) {
        var d = c[a];
        do
          d = d(true);
        while (null !== d);
      }
      eg = null;
      fg = false;
    } catch (e) {
      throw null !== eg && (eg = eg.slice(a + 1)), ac(fc, jg), e;
    } finally {
      C = b, gg = false;
    }
  }
  return null;
}
var kg = [], lg = 0, mg = null, ng = 0, og = [], pg = 0, qg = null, rg = 1, sg = "";
function tg(a, b) {
  kg[lg++] = ng;
  kg[lg++] = mg;
  mg = a;
  ng = b;
}
function ug(a, b, c) {
  og[pg++] = rg;
  og[pg++] = sg;
  og[pg++] = qg;
  qg = a;
  var d = rg;
  a = sg;
  var e = 32 - oc(d) - 1;
  d &= ~(1 << e);
  c += 1;
  var f2 = 32 - oc(b) + e;
  if (30 < f2) {
    var g = e - e % 5;
    f2 = (d & (1 << g) - 1).toString(32);
    d >>= g;
    e -= g;
    rg = 1 << 32 - oc(b) + e | c << e | d;
    sg = f2 + a;
  } else rg = 1 << f2 | c << e | d, sg = a;
}
function vg(a) {
  null !== a.return && (tg(a, 1), ug(a, 1, 0));
}
function wg(a) {
  for (; a === mg; ) mg = kg[--lg], kg[lg] = null, ng = kg[--lg], kg[lg] = null;
  for (; a === qg; ) qg = og[--pg], og[pg] = null, sg = og[--pg], og[pg] = null, rg = og[--pg], og[pg] = null;
}
var xg = null, yg = null, I = false, zg = null;
function Ag(a, b) {
  var c = Bg(5, null, null, 0);
  c.elementType = "DELETED";
  c.stateNode = b;
  c.return = a;
  b = a.deletions;
  null === b ? (a.deletions = [c], a.flags |= 16) : b.push(c);
}
function Cg(a, b) {
  switch (a.tag) {
    case 5:
      var c = a.type;
      b = 1 !== b.nodeType || c.toLowerCase() !== b.nodeName.toLowerCase() ? null : b;
      return null !== b ? (a.stateNode = b, xg = a, yg = Lf(b.firstChild), true) : false;
    case 6:
      return b = "" === a.pendingProps || 3 !== b.nodeType ? null : b, null !== b ? (a.stateNode = b, xg = a, yg = null, true) : false;
    case 13:
      return b = 8 !== b.nodeType ? null : b, null !== b ? (c = null !== qg ? { id: rg, overflow: sg } : null, a.memoizedState = { dehydrated: b, treeContext: c, retryLane: 1073741824 }, c = Bg(18, null, null, 0), c.stateNode = b, c.return = a, a.child = c, xg = a, yg = null, true) : false;
    default:
      return false;
  }
}
function Dg(a) {
  return 0 !== (a.mode & 1) && 0 === (a.flags & 128);
}
function Eg(a) {
  if (I) {
    var b = yg;
    if (b) {
      var c = b;
      if (!Cg(a, b)) {
        if (Dg(a)) throw Error(p(418));
        b = Lf(c.nextSibling);
        var d = xg;
        b && Cg(a, b) ? Ag(d, c) : (a.flags = a.flags & -4097 | 2, I = false, xg = a);
      }
    } else {
      if (Dg(a)) throw Error(p(418));
      a.flags = a.flags & -4097 | 2;
      I = false;
      xg = a;
    }
  }
}
function Fg(a) {
  for (a = a.return; null !== a && 5 !== a.tag && 3 !== a.tag && 13 !== a.tag; ) a = a.return;
  xg = a;
}
function Gg(a) {
  if (a !== xg) return false;
  if (!I) return Fg(a), I = true, false;
  var b;
  (b = 3 !== a.tag) && !(b = 5 !== a.tag) && (b = a.type, b = "head" !== b && "body" !== b && !Ef(a.type, a.memoizedProps));
  if (b && (b = yg)) {
    if (Dg(a)) throw Hg(), Error(p(418));
    for (; b; ) Ag(a, b), b = Lf(b.nextSibling);
  }
  Fg(a);
  if (13 === a.tag) {
    a = a.memoizedState;
    a = null !== a ? a.dehydrated : null;
    if (!a) throw Error(p(317));
    a: {
      a = a.nextSibling;
      for (b = 0; a; ) {
        if (8 === a.nodeType) {
          var c = a.data;
          if ("/$" === c) {
            if (0 === b) {
              yg = Lf(a.nextSibling);
              break a;
            }
            b--;
          } else "$" !== c && "$!" !== c && "$?" !== c || b++;
        }
        a = a.nextSibling;
      }
      yg = null;
    }
  } else yg = xg ? Lf(a.stateNode.nextSibling) : null;
  return true;
}
function Hg() {
  for (var a = yg; a; ) a = Lf(a.nextSibling);
}
function Ig() {
  yg = xg = null;
  I = false;
}
function Jg(a) {
  null === zg ? zg = [a] : zg.push(a);
}
var Kg = ua.ReactCurrentBatchConfig;
function Lg(a, b, c) {
  a = c.ref;
  if (null !== a && "function" !== typeof a && "object" !== typeof a) {
    if (c._owner) {
      c = c._owner;
      if (c) {
        if (1 !== c.tag) throw Error(p(309));
        var d = c.stateNode;
      }
      if (!d) throw Error(p(147, a));
      var e = d, f2 = "" + a;
      if (null !== b && null !== b.ref && "function" === typeof b.ref && b.ref._stringRef === f2) return b.ref;
      b = function(a2) {
        var b3 = e.refs;
        null === a2 ? delete b3[f2] : b3[f2] = a2;
      };
      b._stringRef = f2;
      return b;
    }
    if ("string" !== typeof a) throw Error(p(284));
    if (!c._owner) throw Error(p(290, a));
  }
  return a;
}
function Mg(a, b) {
  a = Object.prototype.toString.call(b);
  throw Error(p(31, "[object Object]" === a ? "object with keys {" + Object.keys(b).join(", ") + "}" : a));
}
function Ng(a) {
  var b = a._init;
  return b(a._payload);
}
function Og(a) {
  function b(b3, c2) {
    if (a) {
      var d2 = b3.deletions;
      null === d2 ? (b3.deletions = [c2], b3.flags |= 16) : d2.push(c2);
    }
  }
  function c(c2, d2) {
    if (!a) return null;
    for (; null !== d2; ) b(c2, d2), d2 = d2.sibling;
    return null;
  }
  function d(a2, b3) {
    for (a2 = /* @__PURE__ */ new Map(); null !== b3; ) null !== b3.key ? a2.set(b3.key, b3) : a2.set(b3.index, b3), b3 = b3.sibling;
    return a2;
  }
  function e(a2, b3) {
    a2 = Pg(a2, b3);
    a2.index = 0;
    a2.sibling = null;
    return a2;
  }
  function f2(b3, c2, d2) {
    b3.index = d2;
    if (!a) return b3.flags |= 1048576, c2;
    d2 = b3.alternate;
    if (null !== d2) return d2 = d2.index, d2 < c2 ? (b3.flags |= 2, c2) : d2;
    b3.flags |= 2;
    return c2;
  }
  function g(b3) {
    a && null === b3.alternate && (b3.flags |= 2);
    return b3;
  }
  function h(a2, b3, c2, d2) {
    if (null === b3 || 6 !== b3.tag) return b3 = Qg(c2, a2.mode, d2), b3.return = a2, b3;
    b3 = e(b3, c2);
    b3.return = a2;
    return b3;
  }
  function k2(a2, b3, c2, d2) {
    var f3 = c2.type;
    if (f3 === ya) return m2(a2, b3, c2.props.children, d2, c2.key);
    if (null !== b3 && (b3.elementType === f3 || "object" === typeof f3 && null !== f3 && f3.$$typeof === Ha && Ng(f3) === b3.type)) return d2 = e(b3, c2.props), d2.ref = Lg(a2, b3, c2), d2.return = a2, d2;
    d2 = Rg(c2.type, c2.key, c2.props, null, a2.mode, d2);
    d2.ref = Lg(a2, b3, c2);
    d2.return = a2;
    return d2;
  }
  function l2(a2, b3, c2, d2) {
    if (null === b3 || 4 !== b3.tag || b3.stateNode.containerInfo !== c2.containerInfo || b3.stateNode.implementation !== c2.implementation) return b3 = Sg(c2, a2.mode, d2), b3.return = a2, b3;
    b3 = e(b3, c2.children || []);
    b3.return = a2;
    return b3;
  }
  function m2(a2, b3, c2, d2, f3) {
    if (null === b3 || 7 !== b3.tag) return b3 = Tg(c2, a2.mode, d2, f3), b3.return = a2, b3;
    b3 = e(b3, c2);
    b3.return = a2;
    return b3;
  }
  function q2(a2, b3, c2) {
    if ("string" === typeof b3 && "" !== b3 || "number" === typeof b3) return b3 = Qg("" + b3, a2.mode, c2), b3.return = a2, b3;
    if ("object" === typeof b3 && null !== b3) {
      switch (b3.$$typeof) {
        case va:
          return c2 = Rg(b3.type, b3.key, b3.props, null, a2.mode, c2), c2.ref = Lg(a2, null, b3), c2.return = a2, c2;
        case wa:
          return b3 = Sg(b3, a2.mode, c2), b3.return = a2, b3;
        case Ha:
          var d2 = b3._init;
          return q2(a2, d2(b3._payload), c2);
      }
      if (eb(b3) || Ka(b3)) return b3 = Tg(b3, a2.mode, c2, null), b3.return = a2, b3;
      Mg(a2, b3);
    }
    return null;
  }
  function r2(a2, b3, c2, d2) {
    var e2 = null !== b3 ? b3.key : null;
    if ("string" === typeof c2 && "" !== c2 || "number" === typeof c2) return null !== e2 ? null : h(a2, b3, "" + c2, d2);
    if ("object" === typeof c2 && null !== c2) {
      switch (c2.$$typeof) {
        case va:
          return c2.key === e2 ? k2(a2, b3, c2, d2) : null;
        case wa:
          return c2.key === e2 ? l2(a2, b3, c2, d2) : null;
        case Ha:
          return e2 = c2._init, r2(
            a2,
            b3,
            e2(c2._payload),
            d2
          );
      }
      if (eb(c2) || Ka(c2)) return null !== e2 ? null : m2(a2, b3, c2, d2, null);
      Mg(a2, c2);
    }
    return null;
  }
  function y2(a2, b3, c2, d2, e2) {
    if ("string" === typeof d2 && "" !== d2 || "number" === typeof d2) return a2 = a2.get(c2) || null, h(b3, a2, "" + d2, e2);
    if ("object" === typeof d2 && null !== d2) {
      switch (d2.$$typeof) {
        case va:
          return a2 = a2.get(null === d2.key ? c2 : d2.key) || null, k2(b3, a2, d2, e2);
        case wa:
          return a2 = a2.get(null === d2.key ? c2 : d2.key) || null, l2(b3, a2, d2, e2);
        case Ha:
          var f3 = d2._init;
          return y2(a2, b3, c2, f3(d2._payload), e2);
      }
      if (eb(d2) || Ka(d2)) return a2 = a2.get(c2) || null, m2(b3, a2, d2, e2, null);
      Mg(b3, d2);
    }
    return null;
  }
  function n2(e2, g2, h2, k3) {
    for (var l3 = null, m3 = null, u2 = g2, w2 = g2 = 0, x = null; null !== u2 && w2 < h2.length; w2++) {
      u2.index > w2 ? (x = u2, u2 = null) : x = u2.sibling;
      var n3 = r2(e2, u2, h2[w2], k3);
      if (null === n3) {
        null === u2 && (u2 = x);
        break;
      }
      a && u2 && null === n3.alternate && b(e2, u2);
      g2 = f2(n3, g2, w2);
      null === m3 ? l3 = n3 : m3.sibling = n3;
      m3 = n3;
      u2 = x;
    }
    if (w2 === h2.length) return c(e2, u2), I && tg(e2, w2), l3;
    if (null === u2) {
      for (; w2 < h2.length; w2++) u2 = q2(e2, h2[w2], k3), null !== u2 && (g2 = f2(u2, g2, w2), null === m3 ? l3 = u2 : m3.sibling = u2, m3 = u2);
      I && tg(e2, w2);
      return l3;
    }
    for (u2 = d(e2, u2); w2 < h2.length; w2++) x = y2(u2, e2, w2, h2[w2], k3), null !== x && (a && null !== x.alternate && u2.delete(null === x.key ? w2 : x.key), g2 = f2(x, g2, w2), null === m3 ? l3 = x : m3.sibling = x, m3 = x);
    a && u2.forEach(function(a2) {
      return b(e2, a2);
    });
    I && tg(e2, w2);
    return l3;
  }
  function t2(e2, g2, h2, k3) {
    var l3 = Ka(h2);
    if ("function" !== typeof l3) throw Error(p(150));
    h2 = l3.call(h2);
    if (null == h2) throw Error(p(151));
    for (var u2 = l3 = null, m3 = g2, w2 = g2 = 0, x = null, n3 = h2.next(); null !== m3 && !n3.done; w2++, n3 = h2.next()) {
      m3.index > w2 ? (x = m3, m3 = null) : x = m3.sibling;
      var t3 = r2(e2, m3, n3.value, k3);
      if (null === t3) {
        null === m3 && (m3 = x);
        break;
      }
      a && m3 && null === t3.alternate && b(e2, m3);
      g2 = f2(t3, g2, w2);
      null === u2 ? l3 = t3 : u2.sibling = t3;
      u2 = t3;
      m3 = x;
    }
    if (n3.done) return c(
      e2,
      m3
    ), I && tg(e2, w2), l3;
    if (null === m3) {
      for (; !n3.done; w2++, n3 = h2.next()) n3 = q2(e2, n3.value, k3), null !== n3 && (g2 = f2(n3, g2, w2), null === u2 ? l3 = n3 : u2.sibling = n3, u2 = n3);
      I && tg(e2, w2);
      return l3;
    }
    for (m3 = d(e2, m3); !n3.done; w2++, n3 = h2.next()) n3 = y2(m3, e2, w2, n3.value, k3), null !== n3 && (a && null !== n3.alternate && m3.delete(null === n3.key ? w2 : n3.key), g2 = f2(n3, g2, w2), null === u2 ? l3 = n3 : u2.sibling = n3, u2 = n3);
    a && m3.forEach(function(a2) {
      return b(e2, a2);
    });
    I && tg(e2, w2);
    return l3;
  }
  function J2(a2, d2, f3, h2) {
    "object" === typeof f3 && null !== f3 && f3.type === ya && null === f3.key && (f3 = f3.props.children);
    if ("object" === typeof f3 && null !== f3) {
      switch (f3.$$typeof) {
        case va:
          a: {
            for (var k3 = f3.key, l3 = d2; null !== l3; ) {
              if (l3.key === k3) {
                k3 = f3.type;
                if (k3 === ya) {
                  if (7 === l3.tag) {
                    c(a2, l3.sibling);
                    d2 = e(l3, f3.props.children);
                    d2.return = a2;
                    a2 = d2;
                    break a;
                  }
                } else if (l3.elementType === k3 || "object" === typeof k3 && null !== k3 && k3.$$typeof === Ha && Ng(k3) === l3.type) {
                  c(a2, l3.sibling);
                  d2 = e(l3, f3.props);
                  d2.ref = Lg(a2, l3, f3);
                  d2.return = a2;
                  a2 = d2;
                  break a;
                }
                c(a2, l3);
                break;
              } else b(a2, l3);
              l3 = l3.sibling;
            }
            f3.type === ya ? (d2 = Tg(f3.props.children, a2.mode, h2, f3.key), d2.return = a2, a2 = d2) : (h2 = Rg(f3.type, f3.key, f3.props, null, a2.mode, h2), h2.ref = Lg(a2, d2, f3), h2.return = a2, a2 = h2);
          }
          return g(a2);
        case wa:
          a: {
            for (l3 = f3.key; null !== d2; ) {
              if (d2.key === l3) if (4 === d2.tag && d2.stateNode.containerInfo === f3.containerInfo && d2.stateNode.implementation === f3.implementation) {
                c(a2, d2.sibling);
                d2 = e(d2, f3.children || []);
                d2.return = a2;
                a2 = d2;
                break a;
              } else {
                c(a2, d2);
                break;
              }
              else b(a2, d2);
              d2 = d2.sibling;
            }
            d2 = Sg(f3, a2.mode, h2);
            d2.return = a2;
            a2 = d2;
          }
          return g(a2);
        case Ha:
          return l3 = f3._init, J2(a2, d2, l3(f3._payload), h2);
      }
      if (eb(f3)) return n2(a2, d2, f3, h2);
      if (Ka(f3)) return t2(a2, d2, f3, h2);
      Mg(a2, f3);
    }
    return "string" === typeof f3 && "" !== f3 || "number" === typeof f3 ? (f3 = "" + f3, null !== d2 && 6 === d2.tag ? (c(a2, d2.sibling), d2 = e(d2, f3), d2.return = a2, a2 = d2) : (c(a2, d2), d2 = Qg(f3, a2.mode, h2), d2.return = a2, a2 = d2), g(a2)) : c(a2, d2);
  }
  return J2;
}
var Ug = Og(true), Vg = Og(false), Wg = Uf(null), Xg = null, Yg = null, Zg = null;
function $g() {
  Zg = Yg = Xg = null;
}
function ah(a) {
  var b = Wg.current;
  E(Wg);
  a._currentValue = b;
}
function bh(a, b, c) {
  for (; null !== a; ) {
    var d = a.alternate;
    (a.childLanes & b) !== b ? (a.childLanes |= b, null !== d && (d.childLanes |= b)) : null !== d && (d.childLanes & b) !== b && (d.childLanes |= b);
    if (a === c) break;
    a = a.return;
  }
}
function ch(a, b) {
  Xg = a;
  Zg = Yg = null;
  a = a.dependencies;
  null !== a && null !== a.firstContext && (0 !== (a.lanes & b) && (dh = true), a.firstContext = null);
}
function eh(a) {
  var b = a._currentValue;
  if (Zg !== a) if (a = { context: a, memoizedValue: b, next: null }, null === Yg) {
    if (null === Xg) throw Error(p(308));
    Yg = a;
    Xg.dependencies = { lanes: 0, firstContext: a };
  } else Yg = Yg.next = a;
  return b;
}
var fh = null;
function gh(a) {
  null === fh ? fh = [a] : fh.push(a);
}
function hh(a, b, c, d) {
  var e = b.interleaved;
  null === e ? (c.next = c, gh(b)) : (c.next = e.next, e.next = c);
  b.interleaved = c;
  return ih(a, d);
}
function ih(a, b) {
  a.lanes |= b;
  var c = a.alternate;
  null !== c && (c.lanes |= b);
  c = a;
  for (a = a.return; null !== a; ) a.childLanes |= b, c = a.alternate, null !== c && (c.childLanes |= b), c = a, a = a.return;
  return 3 === c.tag ? c.stateNode : null;
}
var jh = false;
function kh(a) {
  a.updateQueue = { baseState: a.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
}
function lh(a, b) {
  a = a.updateQueue;
  b.updateQueue === a && (b.updateQueue = { baseState: a.baseState, firstBaseUpdate: a.firstBaseUpdate, lastBaseUpdate: a.lastBaseUpdate, shared: a.shared, effects: a.effects });
}
function mh(a, b) {
  return { eventTime: a, lane: b, tag: 0, payload: null, callback: null, next: null };
}
function nh(a, b, c) {
  var d = a.updateQueue;
  if (null === d) return null;
  d = d.shared;
  if (0 !== (K & 2)) {
    var e = d.pending;
    null === e ? b.next = b : (b.next = e.next, e.next = b);
    d.pending = b;
    return ih(a, c);
  }
  e = d.interleaved;
  null === e ? (b.next = b, gh(d)) : (b.next = e.next, e.next = b);
  d.interleaved = b;
  return ih(a, c);
}
function oh(a, b, c) {
  b = b.updateQueue;
  if (null !== b && (b = b.shared, 0 !== (c & 4194240))) {
    var d = b.lanes;
    d &= a.pendingLanes;
    c |= d;
    b.lanes = c;
    Cc(a, c);
  }
}
function ph(a, b) {
  var c = a.updateQueue, d = a.alternate;
  if (null !== d && (d = d.updateQueue, c === d)) {
    var e = null, f2 = null;
    c = c.firstBaseUpdate;
    if (null !== c) {
      do {
        var g = { eventTime: c.eventTime, lane: c.lane, tag: c.tag, payload: c.payload, callback: c.callback, next: null };
        null === f2 ? e = f2 = g : f2 = f2.next = g;
        c = c.next;
      } while (null !== c);
      null === f2 ? e = f2 = b : f2 = f2.next = b;
    } else e = f2 = b;
    c = { baseState: d.baseState, firstBaseUpdate: e, lastBaseUpdate: f2, shared: d.shared, effects: d.effects };
    a.updateQueue = c;
    return;
  }
  a = c.lastBaseUpdate;
  null === a ? c.firstBaseUpdate = b : a.next = b;
  c.lastBaseUpdate = b;
}
function qh(a, b, c, d) {
  var e = a.updateQueue;
  jh = false;
  var f2 = e.firstBaseUpdate, g = e.lastBaseUpdate, h = e.shared.pending;
  if (null !== h) {
    e.shared.pending = null;
    var k2 = h, l2 = k2.next;
    k2.next = null;
    null === g ? f2 = l2 : g.next = l2;
    g = k2;
    var m2 = a.alternate;
    null !== m2 && (m2 = m2.updateQueue, h = m2.lastBaseUpdate, h !== g && (null === h ? m2.firstBaseUpdate = l2 : h.next = l2, m2.lastBaseUpdate = k2));
  }
  if (null !== f2) {
    var q2 = e.baseState;
    g = 0;
    m2 = l2 = k2 = null;
    h = f2;
    do {
      var r2 = h.lane, y2 = h.eventTime;
      if ((d & r2) === r2) {
        null !== m2 && (m2 = m2.next = {
          eventTime: y2,
          lane: 0,
          tag: h.tag,
          payload: h.payload,
          callback: h.callback,
          next: null
        });
        a: {
          var n2 = a, t2 = h;
          r2 = b;
          y2 = c;
          switch (t2.tag) {
            case 1:
              n2 = t2.payload;
              if ("function" === typeof n2) {
                q2 = n2.call(y2, q2, r2);
                break a;
              }
              q2 = n2;
              break a;
            case 3:
              n2.flags = n2.flags & -65537 | 128;
            case 0:
              n2 = t2.payload;
              r2 = "function" === typeof n2 ? n2.call(y2, q2, r2) : n2;
              if (null === r2 || void 0 === r2) break a;
              q2 = A({}, q2, r2);
              break a;
            case 2:
              jh = true;
          }
        }
        null !== h.callback && 0 !== h.lane && (a.flags |= 64, r2 = e.effects, null === r2 ? e.effects = [h] : r2.push(h));
      } else y2 = { eventTime: y2, lane: r2, tag: h.tag, payload: h.payload, callback: h.callback, next: null }, null === m2 ? (l2 = m2 = y2, k2 = q2) : m2 = m2.next = y2, g |= r2;
      h = h.next;
      if (null === h) if (h = e.shared.pending, null === h) break;
      else r2 = h, h = r2.next, r2.next = null, e.lastBaseUpdate = r2, e.shared.pending = null;
    } while (1);
    null === m2 && (k2 = q2);
    e.baseState = k2;
    e.firstBaseUpdate = l2;
    e.lastBaseUpdate = m2;
    b = e.shared.interleaved;
    if (null !== b) {
      e = b;
      do
        g |= e.lane, e = e.next;
      while (e !== b);
    } else null === f2 && (e.shared.lanes = 0);
    rh |= g;
    a.lanes = g;
    a.memoizedState = q2;
  }
}
function sh(a, b, c) {
  a = b.effects;
  b.effects = null;
  if (null !== a) for (b = 0; b < a.length; b++) {
    var d = a[b], e = d.callback;
    if (null !== e) {
      d.callback = null;
      d = c;
      if ("function" !== typeof e) throw Error(p(191, e));
      e.call(d);
    }
  }
}
var th = {}, uh = Uf(th), vh = Uf(th), wh = Uf(th);
function xh(a) {
  if (a === th) throw Error(p(174));
  return a;
}
function yh(a, b) {
  G(wh, b);
  G(vh, a);
  G(uh, th);
  a = b.nodeType;
  switch (a) {
    case 9:
    case 11:
      b = (b = b.documentElement) ? b.namespaceURI : lb(null, "");
      break;
    default:
      a = 8 === a ? b.parentNode : b, b = a.namespaceURI || null, a = a.tagName, b = lb(b, a);
  }
  E(uh);
  G(uh, b);
}
function zh$1() {
  E(uh);
  E(vh);
  E(wh);
}
function Ah(a) {
  xh(wh.current);
  var b = xh(uh.current);
  var c = lb(b, a.type);
  b !== c && (G(vh, a), G(uh, c));
}
function Bh(a) {
  vh.current === a && (E(uh), E(vh));
}
var L = Uf(0);
function Ch(a) {
  for (var b = a; null !== b; ) {
    if (13 === b.tag) {
      var c = b.memoizedState;
      if (null !== c && (c = c.dehydrated, null === c || "$?" === c.data || "$!" === c.data)) return b;
    } else if (19 === b.tag && void 0 !== b.memoizedProps.revealOrder) {
      if (0 !== (b.flags & 128)) return b;
    } else if (null !== b.child) {
      b.child.return = b;
      b = b.child;
      continue;
    }
    if (b === a) break;
    for (; null === b.sibling; ) {
      if (null === b.return || b.return === a) return null;
      b = b.return;
    }
    b.sibling.return = b.return;
    b = b.sibling;
  }
  return null;
}
var Dh = [];
function Eh() {
  for (var a = 0; a < Dh.length; a++) Dh[a]._workInProgressVersionPrimary = null;
  Dh.length = 0;
}
var Fh = ua.ReactCurrentDispatcher, Gh = ua.ReactCurrentBatchConfig, Hh = 0, M = null, N = null, O = null, Ih = false, Jh = false, Kh = 0, Lh = 0;
function P() {
  throw Error(p(321));
}
function Mh(a, b) {
  if (null === b) return false;
  for (var c = 0; c < b.length && c < a.length; c++) if (!He(a[c], b[c])) return false;
  return true;
}
function Nh(a, b, c, d, e, f2) {
  Hh = f2;
  M = b;
  b.memoizedState = null;
  b.updateQueue = null;
  b.lanes = 0;
  Fh.current = null === a || null === a.memoizedState ? Oh : Ph;
  a = c(d, e);
  if (Jh) {
    f2 = 0;
    do {
      Jh = false;
      Kh = 0;
      if (25 <= f2) throw Error(p(301));
      f2 += 1;
      O = N = null;
      b.updateQueue = null;
      Fh.current = Qh;
      a = c(d, e);
    } while (Jh);
  }
  Fh.current = Rh;
  b = null !== N && null !== N.next;
  Hh = 0;
  O = N = M = null;
  Ih = false;
  if (b) throw Error(p(300));
  return a;
}
function Sh() {
  var a = 0 !== Kh;
  Kh = 0;
  return a;
}
function Th() {
  var a = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
  null === O ? M.memoizedState = O = a : O = O.next = a;
  return O;
}
function Uh() {
  if (null === N) {
    var a = M.alternate;
    a = null !== a ? a.memoizedState : null;
  } else a = N.next;
  var b = null === O ? M.memoizedState : O.next;
  if (null !== b) O = b, N = a;
  else {
    if (null === a) throw Error(p(310));
    N = a;
    a = { memoizedState: N.memoizedState, baseState: N.baseState, baseQueue: N.baseQueue, queue: N.queue, next: null };
    null === O ? M.memoizedState = O = a : O = O.next = a;
  }
  return O;
}
function Vh(a, b) {
  return "function" === typeof b ? b(a) : b;
}
function Wh(a) {
  var b = Uh(), c = b.queue;
  if (null === c) throw Error(p(311));
  c.lastRenderedReducer = a;
  var d = N, e = d.baseQueue, f2 = c.pending;
  if (null !== f2) {
    if (null !== e) {
      var g = e.next;
      e.next = f2.next;
      f2.next = g;
    }
    d.baseQueue = e = f2;
    c.pending = null;
  }
  if (null !== e) {
    f2 = e.next;
    d = d.baseState;
    var h = g = null, k2 = null, l2 = f2;
    do {
      var m2 = l2.lane;
      if ((Hh & m2) === m2) null !== k2 && (k2 = k2.next = { lane: 0, action: l2.action, hasEagerState: l2.hasEagerState, eagerState: l2.eagerState, next: null }), d = l2.hasEagerState ? l2.eagerState : a(d, l2.action);
      else {
        var q2 = {
          lane: m2,
          action: l2.action,
          hasEagerState: l2.hasEagerState,
          eagerState: l2.eagerState,
          next: null
        };
        null === k2 ? (h = k2 = q2, g = d) : k2 = k2.next = q2;
        M.lanes |= m2;
        rh |= m2;
      }
      l2 = l2.next;
    } while (null !== l2 && l2 !== f2);
    null === k2 ? g = d : k2.next = h;
    He(d, b.memoizedState) || (dh = true);
    b.memoizedState = d;
    b.baseState = g;
    b.baseQueue = k2;
    c.lastRenderedState = d;
  }
  a = c.interleaved;
  if (null !== a) {
    e = a;
    do
      f2 = e.lane, M.lanes |= f2, rh |= f2, e = e.next;
    while (e !== a);
  } else null === e && (c.lanes = 0);
  return [b.memoizedState, c.dispatch];
}
function Xh(a) {
  var b = Uh(), c = b.queue;
  if (null === c) throw Error(p(311));
  c.lastRenderedReducer = a;
  var d = c.dispatch, e = c.pending, f2 = b.memoizedState;
  if (null !== e) {
    c.pending = null;
    var g = e = e.next;
    do
      f2 = a(f2, g.action), g = g.next;
    while (g !== e);
    He(f2, b.memoizedState) || (dh = true);
    b.memoizedState = f2;
    null === b.baseQueue && (b.baseState = f2);
    c.lastRenderedState = f2;
  }
  return [f2, d];
}
function Yh() {
}
function Zh(a, b) {
  var c = M, d = Uh(), e = b(), f2 = !He(d.memoizedState, e);
  f2 && (d.memoizedState = e, dh = true);
  d = d.queue;
  $h(ai.bind(null, c, d, a), [a]);
  if (d.getSnapshot !== b || f2 || null !== O && O.memoizedState.tag & 1) {
    c.flags |= 2048;
    bi(9, ci.bind(null, c, d, e, b), void 0, null);
    if (null === Q) throw Error(p(349));
    0 !== (Hh & 30) || di(c, b, e);
  }
  return e;
}
function di(a, b, c) {
  a.flags |= 16384;
  a = { getSnapshot: b, value: c };
  b = M.updateQueue;
  null === b ? (b = { lastEffect: null, stores: null }, M.updateQueue = b, b.stores = [a]) : (c = b.stores, null === c ? b.stores = [a] : c.push(a));
}
function ci(a, b, c, d) {
  b.value = c;
  b.getSnapshot = d;
  ei(b) && fi(a);
}
function ai(a, b, c) {
  return c(function() {
    ei(b) && fi(a);
  });
}
function ei(a) {
  var b = a.getSnapshot;
  a = a.value;
  try {
    var c = b();
    return !He(a, c);
  } catch (d) {
    return true;
  }
}
function fi(a) {
  var b = ih(a, 1);
  null !== b && gi(b, a, 1, -1);
}
function hi(a) {
  var b = Th();
  "function" === typeof a && (a = a());
  b.memoizedState = b.baseState = a;
  a = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Vh, lastRenderedState: a };
  b.queue = a;
  a = a.dispatch = ii.bind(null, M, a);
  return [b.memoizedState, a];
}
function bi(a, b, c, d) {
  a = { tag: a, create: b, destroy: c, deps: d, next: null };
  b = M.updateQueue;
  null === b ? (b = { lastEffect: null, stores: null }, M.updateQueue = b, b.lastEffect = a.next = a) : (c = b.lastEffect, null === c ? b.lastEffect = a.next = a : (d = c.next, c.next = a, a.next = d, b.lastEffect = a));
  return a;
}
function ji() {
  return Uh().memoizedState;
}
function ki(a, b, c, d) {
  var e = Th();
  M.flags |= a;
  e.memoizedState = bi(1 | b, c, void 0, void 0 === d ? null : d);
}
function li(a, b, c, d) {
  var e = Uh();
  d = void 0 === d ? null : d;
  var f2 = void 0;
  if (null !== N) {
    var g = N.memoizedState;
    f2 = g.destroy;
    if (null !== d && Mh(d, g.deps)) {
      e.memoizedState = bi(b, c, f2, d);
      return;
    }
  }
  M.flags |= a;
  e.memoizedState = bi(1 | b, c, f2, d);
}
function mi(a, b) {
  return ki(8390656, 8, a, b);
}
function $h(a, b) {
  return li(2048, 8, a, b);
}
function ni(a, b) {
  return li(4, 2, a, b);
}
function oi(a, b) {
  return li(4, 4, a, b);
}
function pi(a, b) {
  if ("function" === typeof b) return a = a(), b(a), function() {
    b(null);
  };
  if (null !== b && void 0 !== b) return a = a(), b.current = a, function() {
    b.current = null;
  };
}
function qi(a, b, c) {
  c = null !== c && void 0 !== c ? c.concat([a]) : null;
  return li(4, 4, pi.bind(null, b, a), c);
}
function ri() {
}
function si(a, b) {
  var c = Uh();
  b = void 0 === b ? null : b;
  var d = c.memoizedState;
  if (null !== d && null !== b && Mh(b, d[1])) return d[0];
  c.memoizedState = [a, b];
  return a;
}
function ti(a, b) {
  var c = Uh();
  b = void 0 === b ? null : b;
  var d = c.memoizedState;
  if (null !== d && null !== b && Mh(b, d[1])) return d[0];
  a = a();
  c.memoizedState = [a, b];
  return a;
}
function ui(a, b, c) {
  if (0 === (Hh & 21)) return a.baseState && (a.baseState = false, dh = true), a.memoizedState = c;
  He(c, b) || (c = yc(), M.lanes |= c, rh |= c, a.baseState = true);
  return b;
}
function vi(a, b) {
  var c = C;
  C = 0 !== c && 4 > c ? c : 4;
  a(true);
  var d = Gh.transition;
  Gh.transition = {};
  try {
    a(false), b();
  } finally {
    C = c, Gh.transition = d;
  }
}
function wi() {
  return Uh().memoizedState;
}
function xi(a, b, c) {
  var d = yi(a);
  c = { lane: d, action: c, hasEagerState: false, eagerState: null, next: null };
  if (zi(a)) Ai(b, c);
  else if (c = hh(a, b, c, d), null !== c) {
    var e = R();
    gi(c, a, d, e);
    Bi(c, b, d);
  }
}
function ii(a, b, c) {
  var d = yi(a), e = { lane: d, action: c, hasEagerState: false, eagerState: null, next: null };
  if (zi(a)) Ai(b, e);
  else {
    var f2 = a.alternate;
    if (0 === a.lanes && (null === f2 || 0 === f2.lanes) && (f2 = b.lastRenderedReducer, null !== f2)) try {
      var g = b.lastRenderedState, h = f2(g, c);
      e.hasEagerState = true;
      e.eagerState = h;
      if (He(h, g)) {
        var k2 = b.interleaved;
        null === k2 ? (e.next = e, gh(b)) : (e.next = k2.next, k2.next = e);
        b.interleaved = e;
        return;
      }
    } catch (l2) {
    } finally {
    }
    c = hh(a, b, e, d);
    null !== c && (e = R(), gi(c, a, d, e), Bi(c, b, d));
  }
}
function zi(a) {
  var b = a.alternate;
  return a === M || null !== b && b === M;
}
function Ai(a, b) {
  Jh = Ih = true;
  var c = a.pending;
  null === c ? b.next = b : (b.next = c.next, c.next = b);
  a.pending = b;
}
function Bi(a, b, c) {
  if (0 !== (c & 4194240)) {
    var d = b.lanes;
    d &= a.pendingLanes;
    c |= d;
    b.lanes = c;
    Cc(a, c);
  }
}
var Rh = { readContext: eh, useCallback: P, useContext: P, useEffect: P, useImperativeHandle: P, useInsertionEffect: P, useLayoutEffect: P, useMemo: P, useReducer: P, useRef: P, useState: P, useDebugValue: P, useDeferredValue: P, useTransition: P, useMutableSource: P, useSyncExternalStore: P, useId: P, unstable_isNewReconciler: false }, Oh = { readContext: eh, useCallback: function(a, b) {
  Th().memoizedState = [a, void 0 === b ? null : b];
  return a;
}, useContext: eh, useEffect: mi, useImperativeHandle: function(a, b, c) {
  c = null !== c && void 0 !== c ? c.concat([a]) : null;
  return ki(
    4194308,
    4,
    pi.bind(null, b, a),
    c
  );
}, useLayoutEffect: function(a, b) {
  return ki(4194308, 4, a, b);
}, useInsertionEffect: function(a, b) {
  return ki(4, 2, a, b);
}, useMemo: function(a, b) {
  var c = Th();
  b = void 0 === b ? null : b;
  a = a();
  c.memoizedState = [a, b];
  return a;
}, useReducer: function(a, b, c) {
  var d = Th();
  b = void 0 !== c ? c(b) : b;
  d.memoizedState = d.baseState = b;
  a = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: a, lastRenderedState: b };
  d.queue = a;
  a = a.dispatch = xi.bind(null, M, a);
  return [d.memoizedState, a];
}, useRef: function(a) {
  var b = Th();
  a = { current: a };
  return b.memoizedState = a;
}, useState: hi, useDebugValue: ri, useDeferredValue: function(a) {
  return Th().memoizedState = a;
}, useTransition: function() {
  var a = hi(false), b = a[0];
  a = vi.bind(null, a[1]);
  Th().memoizedState = a;
  return [b, a];
}, useMutableSource: function() {
}, useSyncExternalStore: function(a, b, c) {
  var d = M, e = Th();
  if (I) {
    if (void 0 === c) throw Error(p(407));
    c = c();
  } else {
    c = b();
    if (null === Q) throw Error(p(349));
    0 !== (Hh & 30) || di(d, b, c);
  }
  e.memoizedState = c;
  var f2 = { value: c, getSnapshot: b };
  e.queue = f2;
  mi(ai.bind(
    null,
    d,
    f2,
    a
  ), [a]);
  d.flags |= 2048;
  bi(9, ci.bind(null, d, f2, c, b), void 0, null);
  return c;
}, useId: function() {
  var a = Th(), b = Q.identifierPrefix;
  if (I) {
    var c = sg;
    var d = rg;
    c = (d & ~(1 << 32 - oc(d) - 1)).toString(32) + c;
    b = ":" + b + "R" + c;
    c = Kh++;
    0 < c && (b += "H" + c.toString(32));
    b += ":";
  } else c = Lh++, b = ":" + b + "r" + c.toString(32) + ":";
  return a.memoizedState = b;
}, unstable_isNewReconciler: false }, Ph = {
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
  useDeferredValue: function(a) {
    var b = Uh();
    return ui(b, N.memoizedState, a);
  },
  useTransition: function() {
    var a = Wh(Vh)[0], b = Uh().memoizedState;
    return [a, b];
  },
  useMutableSource: Yh,
  useSyncExternalStore: Zh,
  useId: wi,
  unstable_isNewReconciler: false
}, Qh = { readContext: eh, useCallback: si, useContext: eh, useEffect: $h, useImperativeHandle: qi, useInsertionEffect: ni, useLayoutEffect: oi, useMemo: ti, useReducer: Xh, useRef: ji, useState: function() {
  return Xh(Vh);
}, useDebugValue: ri, useDeferredValue: function(a) {
  var b = Uh();
  return null === N ? b.memoizedState = a : ui(b, N.memoizedState, a);
}, useTransition: function() {
  var a = Xh(Vh)[0], b = Uh().memoizedState;
  return [a, b];
}, useMutableSource: Yh, useSyncExternalStore: Zh, useId: wi, unstable_isNewReconciler: false };
function Ci(a, b) {
  if (a && a.defaultProps) {
    b = A({}, b);
    a = a.defaultProps;
    for (var c in a) void 0 === b[c] && (b[c] = a[c]);
    return b;
  }
  return b;
}
function Di(a, b, c, d) {
  b = a.memoizedState;
  c = c(d, b);
  c = null === c || void 0 === c ? b : A({}, b, c);
  a.memoizedState = c;
  0 === a.lanes && (a.updateQueue.baseState = c);
}
var Ei = { isMounted: function(a) {
  return (a = a._reactInternals) ? Vb(a) === a : false;
}, enqueueSetState: function(a, b, c) {
  a = a._reactInternals;
  var d = R(), e = yi(a), f2 = mh(d, e);
  f2.payload = b;
  void 0 !== c && null !== c && (f2.callback = c);
  b = nh(a, f2, e);
  null !== b && (gi(b, a, e, d), oh(b, a, e));
}, enqueueReplaceState: function(a, b, c) {
  a = a._reactInternals;
  var d = R(), e = yi(a), f2 = mh(d, e);
  f2.tag = 1;
  f2.payload = b;
  void 0 !== c && null !== c && (f2.callback = c);
  b = nh(a, f2, e);
  null !== b && (gi(b, a, e, d), oh(b, a, e));
}, enqueueForceUpdate: function(a, b) {
  a = a._reactInternals;
  var c = R(), d = yi(a), e = mh(c, d);
  e.tag = 2;
  void 0 !== b && null !== b && (e.callback = b);
  b = nh(a, e, d);
  null !== b && (gi(b, a, d, c), oh(b, a, d));
} };
function Fi(a, b, c, d, e, f2, g) {
  a = a.stateNode;
  return "function" === typeof a.shouldComponentUpdate ? a.shouldComponentUpdate(d, f2, g) : b.prototype && b.prototype.isPureReactComponent ? !Ie(c, d) || !Ie(e, f2) : true;
}
function Gi(a, b, c) {
  var d = false, e = Vf;
  var f2 = b.contextType;
  "object" === typeof f2 && null !== f2 ? f2 = eh(f2) : (e = Zf(b) ? Xf : H.current, d = b.contextTypes, f2 = (d = null !== d && void 0 !== d) ? Yf(a, e) : Vf);
  b = new b(c, f2);
  a.memoizedState = null !== b.state && void 0 !== b.state ? b.state : null;
  b.updater = Ei;
  a.stateNode = b;
  b._reactInternals = a;
  d && (a = a.stateNode, a.__reactInternalMemoizedUnmaskedChildContext = e, a.__reactInternalMemoizedMaskedChildContext = f2);
  return b;
}
function Hi(a, b, c, d) {
  a = b.state;
  "function" === typeof b.componentWillReceiveProps && b.componentWillReceiveProps(c, d);
  "function" === typeof b.UNSAFE_componentWillReceiveProps && b.UNSAFE_componentWillReceiveProps(c, d);
  b.state !== a && Ei.enqueueReplaceState(b, b.state, null);
}
function Ii(a, b, c, d) {
  var e = a.stateNode;
  e.props = c;
  e.state = a.memoizedState;
  e.refs = {};
  kh(a);
  var f2 = b.contextType;
  "object" === typeof f2 && null !== f2 ? e.context = eh(f2) : (f2 = Zf(b) ? Xf : H.current, e.context = Yf(a, f2));
  e.state = a.memoizedState;
  f2 = b.getDerivedStateFromProps;
  "function" === typeof f2 && (Di(a, b, f2, c), e.state = a.memoizedState);
  "function" === typeof b.getDerivedStateFromProps || "function" === typeof e.getSnapshotBeforeUpdate || "function" !== typeof e.UNSAFE_componentWillMount && "function" !== typeof e.componentWillMount || (b = e.state, "function" === typeof e.componentWillMount && e.componentWillMount(), "function" === typeof e.UNSAFE_componentWillMount && e.UNSAFE_componentWillMount(), b !== e.state && Ei.enqueueReplaceState(e, e.state, null), qh(a, c, e, d), e.state = a.memoizedState);
  "function" === typeof e.componentDidMount && (a.flags |= 4194308);
}
function Ji(a, b) {
  try {
    var c = "", d = b;
    do
      c += Pa(d), d = d.return;
    while (d);
    var e = c;
  } catch (f2) {
    e = "\nError generating stack: " + f2.message + "\n" + f2.stack;
  }
  return { value: a, source: b, stack: e, digest: null };
}
function Ki(a, b, c) {
  return { value: a, source: null, stack: null != c ? c : null, digest: null != b ? b : null };
}
function Li(a, b) {
  try {
    console.error(b.value);
  } catch (c) {
    setTimeout(function() {
      throw c;
    });
  }
}
var Mi = "function" === typeof WeakMap ? WeakMap : Map;
function Ni(a, b, c) {
  c = mh(-1, c);
  c.tag = 3;
  c.payload = { element: null };
  var d = b.value;
  c.callback = function() {
    Oi || (Oi = true, Pi = d);
    Li(a, b);
  };
  return c;
}
function Qi(a, b, c) {
  c = mh(-1, c);
  c.tag = 3;
  var d = a.type.getDerivedStateFromError;
  if ("function" === typeof d) {
    var e = b.value;
    c.payload = function() {
      return d(e);
    };
    c.callback = function() {
      Li(a, b);
    };
  }
  var f2 = a.stateNode;
  null !== f2 && "function" === typeof f2.componentDidCatch && (c.callback = function() {
    Li(a, b);
    "function" !== typeof d && (null === Ri ? Ri = /* @__PURE__ */ new Set([this]) : Ri.add(this));
    var c2 = b.stack;
    this.componentDidCatch(b.value, { componentStack: null !== c2 ? c2 : "" });
  });
  return c;
}
function Si(a, b, c) {
  var d = a.pingCache;
  if (null === d) {
    d = a.pingCache = new Mi();
    var e = /* @__PURE__ */ new Set();
    d.set(b, e);
  } else e = d.get(b), void 0 === e && (e = /* @__PURE__ */ new Set(), d.set(b, e));
  e.has(c) || (e.add(c), a = Ti.bind(null, a, b, c), b.then(a, a));
}
function Ui(a) {
  do {
    var b;
    if (b = 13 === a.tag) b = a.memoizedState, b = null !== b ? null !== b.dehydrated ? true : false : true;
    if (b) return a;
    a = a.return;
  } while (null !== a);
  return null;
}
function Vi(a, b, c, d, e) {
  if (0 === (a.mode & 1)) return a === b ? a.flags |= 65536 : (a.flags |= 128, c.flags |= 131072, c.flags &= -52805, 1 === c.tag && (null === c.alternate ? c.tag = 17 : (b = mh(-1, 1), b.tag = 2, nh(c, b, 1))), c.lanes |= 1), a;
  a.flags |= 65536;
  a.lanes = e;
  return a;
}
var Wi = ua.ReactCurrentOwner, dh = false;
function Xi(a, b, c, d) {
  b.child = null === a ? Vg(b, null, c, d) : Ug(b, a.child, c, d);
}
function Yi(a, b, c, d, e) {
  c = c.render;
  var f2 = b.ref;
  ch(b, e);
  d = Nh(a, b, c, d, f2, e);
  c = Sh();
  if (null !== a && !dh) return b.updateQueue = a.updateQueue, b.flags &= -2053, a.lanes &= ~e, Zi(a, b, e);
  I && c && vg(b);
  b.flags |= 1;
  Xi(a, b, d, e);
  return b.child;
}
function $i(a, b, c, d, e) {
  if (null === a) {
    var f2 = c.type;
    if ("function" === typeof f2 && !aj(f2) && void 0 === f2.defaultProps && null === c.compare && void 0 === c.defaultProps) return b.tag = 15, b.type = f2, bj(a, b, f2, d, e);
    a = Rg(c.type, null, d, b, b.mode, e);
    a.ref = b.ref;
    a.return = b;
    return b.child = a;
  }
  f2 = a.child;
  if (0 === (a.lanes & e)) {
    var g = f2.memoizedProps;
    c = c.compare;
    c = null !== c ? c : Ie;
    if (c(g, d) && a.ref === b.ref) return Zi(a, b, e);
  }
  b.flags |= 1;
  a = Pg(f2, d);
  a.ref = b.ref;
  a.return = b;
  return b.child = a;
}
function bj(a, b, c, d, e) {
  if (null !== a) {
    var f2 = a.memoizedProps;
    if (Ie(f2, d) && a.ref === b.ref) if (dh = false, b.pendingProps = d = f2, 0 !== (a.lanes & e)) 0 !== (a.flags & 131072) && (dh = true);
    else return b.lanes = a.lanes, Zi(a, b, e);
  }
  return cj(a, b, c, d, e);
}
function dj(a, b, c) {
  var d = b.pendingProps, e = d.children, f2 = null !== a ? a.memoizedState : null;
  if ("hidden" === d.mode) if (0 === (b.mode & 1)) b.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, G(ej, fj), fj |= c;
  else {
    if (0 === (c & 1073741824)) return a = null !== f2 ? f2.baseLanes | c : c, b.lanes = b.childLanes = 1073741824, b.memoizedState = { baseLanes: a, cachePool: null, transitions: null }, b.updateQueue = null, G(ej, fj), fj |= a, null;
    b.memoizedState = { baseLanes: 0, cachePool: null, transitions: null };
    d = null !== f2 ? f2.baseLanes : c;
    G(ej, fj);
    fj |= d;
  }
  else null !== f2 ? (d = f2.baseLanes | c, b.memoizedState = null) : d = c, G(ej, fj), fj |= d;
  Xi(a, b, e, c);
  return b.child;
}
function gj(a, b) {
  var c = b.ref;
  if (null === a && null !== c || null !== a && a.ref !== c) b.flags |= 512, b.flags |= 2097152;
}
function cj(a, b, c, d, e) {
  var f2 = Zf(c) ? Xf : H.current;
  f2 = Yf(b, f2);
  ch(b, e);
  c = Nh(a, b, c, d, f2, e);
  d = Sh();
  if (null !== a && !dh) return b.updateQueue = a.updateQueue, b.flags &= -2053, a.lanes &= ~e, Zi(a, b, e);
  I && d && vg(b);
  b.flags |= 1;
  Xi(a, b, c, e);
  return b.child;
}
function hj(a, b, c, d, e) {
  if (Zf(c)) {
    var f2 = true;
    cg(b);
  } else f2 = false;
  ch(b, e);
  if (null === b.stateNode) ij(a, b), Gi(b, c, d), Ii(b, c, d, e), d = true;
  else if (null === a) {
    var g = b.stateNode, h = b.memoizedProps;
    g.props = h;
    var k2 = g.context, l2 = c.contextType;
    "object" === typeof l2 && null !== l2 ? l2 = eh(l2) : (l2 = Zf(c) ? Xf : H.current, l2 = Yf(b, l2));
    var m2 = c.getDerivedStateFromProps, q2 = "function" === typeof m2 || "function" === typeof g.getSnapshotBeforeUpdate;
    q2 || "function" !== typeof g.UNSAFE_componentWillReceiveProps && "function" !== typeof g.componentWillReceiveProps || (h !== d || k2 !== l2) && Hi(b, g, d, l2);
    jh = false;
    var r2 = b.memoizedState;
    g.state = r2;
    qh(b, d, g, e);
    k2 = b.memoizedState;
    h !== d || r2 !== k2 || Wf.current || jh ? ("function" === typeof m2 && (Di(b, c, m2, d), k2 = b.memoizedState), (h = jh || Fi(b, c, h, d, r2, k2, l2)) ? (q2 || "function" !== typeof g.UNSAFE_componentWillMount && "function" !== typeof g.componentWillMount || ("function" === typeof g.componentWillMount && g.componentWillMount(), "function" === typeof g.UNSAFE_componentWillMount && g.UNSAFE_componentWillMount()), "function" === typeof g.componentDidMount && (b.flags |= 4194308)) : ("function" === typeof g.componentDidMount && (b.flags |= 4194308), b.memoizedProps = d, b.memoizedState = k2), g.props = d, g.state = k2, g.context = l2, d = h) : ("function" === typeof g.componentDidMount && (b.flags |= 4194308), d = false);
  } else {
    g = b.stateNode;
    lh(a, b);
    h = b.memoizedProps;
    l2 = b.type === b.elementType ? h : Ci(b.type, h);
    g.props = l2;
    q2 = b.pendingProps;
    r2 = g.context;
    k2 = c.contextType;
    "object" === typeof k2 && null !== k2 ? k2 = eh(k2) : (k2 = Zf(c) ? Xf : H.current, k2 = Yf(b, k2));
    var y2 = c.getDerivedStateFromProps;
    (m2 = "function" === typeof y2 || "function" === typeof g.getSnapshotBeforeUpdate) || "function" !== typeof g.UNSAFE_componentWillReceiveProps && "function" !== typeof g.componentWillReceiveProps || (h !== q2 || r2 !== k2) && Hi(b, g, d, k2);
    jh = false;
    r2 = b.memoizedState;
    g.state = r2;
    qh(b, d, g, e);
    var n2 = b.memoizedState;
    h !== q2 || r2 !== n2 || Wf.current || jh ? ("function" === typeof y2 && (Di(b, c, y2, d), n2 = b.memoizedState), (l2 = jh || Fi(b, c, l2, d, r2, n2, k2) || false) ? (m2 || "function" !== typeof g.UNSAFE_componentWillUpdate && "function" !== typeof g.componentWillUpdate || ("function" === typeof g.componentWillUpdate && g.componentWillUpdate(d, n2, k2), "function" === typeof g.UNSAFE_componentWillUpdate && g.UNSAFE_componentWillUpdate(d, n2, k2)), "function" === typeof g.componentDidUpdate && (b.flags |= 4), "function" === typeof g.getSnapshotBeforeUpdate && (b.flags |= 1024)) : ("function" !== typeof g.componentDidUpdate || h === a.memoizedProps && r2 === a.memoizedState || (b.flags |= 4), "function" !== typeof g.getSnapshotBeforeUpdate || h === a.memoizedProps && r2 === a.memoizedState || (b.flags |= 1024), b.memoizedProps = d, b.memoizedState = n2), g.props = d, g.state = n2, g.context = k2, d = l2) : ("function" !== typeof g.componentDidUpdate || h === a.memoizedProps && r2 === a.memoizedState || (b.flags |= 4), "function" !== typeof g.getSnapshotBeforeUpdate || h === a.memoizedProps && r2 === a.memoizedState || (b.flags |= 1024), d = false);
  }
  return jj(a, b, c, d, f2, e);
}
function jj(a, b, c, d, e, f2) {
  gj(a, b);
  var g = 0 !== (b.flags & 128);
  if (!d && !g) return e && dg(b, c, false), Zi(a, b, f2);
  d = b.stateNode;
  Wi.current = b;
  var h = g && "function" !== typeof c.getDerivedStateFromError ? null : d.render();
  b.flags |= 1;
  null !== a && g ? (b.child = Ug(b, a.child, null, f2), b.child = Ug(b, null, h, f2)) : Xi(a, b, h, f2);
  b.memoizedState = d.state;
  e && dg(b, c, true);
  return b.child;
}
function kj(a) {
  var b = a.stateNode;
  b.pendingContext ? ag(a, b.pendingContext, b.pendingContext !== b.context) : b.context && ag(a, b.context, false);
  yh(a, b.containerInfo);
}
function lj(a, b, c, d, e) {
  Ig();
  Jg(e);
  b.flags |= 256;
  Xi(a, b, c, d);
  return b.child;
}
var mj = { dehydrated: null, treeContext: null, retryLane: 0 };
function nj(a) {
  return { baseLanes: a, cachePool: null, transitions: null };
}
function oj(a, b, c) {
  var d = b.pendingProps, e = L.current, f2 = false, g = 0 !== (b.flags & 128), h;
  (h = g) || (h = null !== a && null === a.memoizedState ? false : 0 !== (e & 2));
  if (h) f2 = true, b.flags &= -129;
  else if (null === a || null !== a.memoizedState) e |= 1;
  G(L, e & 1);
  if (null === a) {
    Eg(b);
    a = b.memoizedState;
    if (null !== a && (a = a.dehydrated, null !== a)) return 0 === (b.mode & 1) ? b.lanes = 1 : "$!" === a.data ? b.lanes = 8 : b.lanes = 1073741824, null;
    g = d.children;
    a = d.fallback;
    return f2 ? (d = b.mode, f2 = b.child, g = { mode: "hidden", children: g }, 0 === (d & 1) && null !== f2 ? (f2.childLanes = 0, f2.pendingProps = g) : f2 = pj(g, d, 0, null), a = Tg(a, d, c, null), f2.return = b, a.return = b, f2.sibling = a, b.child = f2, b.child.memoizedState = nj(c), b.memoizedState = mj, a) : qj(b, g);
  }
  e = a.memoizedState;
  if (null !== e && (h = e.dehydrated, null !== h)) return rj(a, b, g, d, h, e, c);
  if (f2) {
    f2 = d.fallback;
    g = b.mode;
    e = a.child;
    h = e.sibling;
    var k2 = { mode: "hidden", children: d.children };
    0 === (g & 1) && b.child !== e ? (d = b.child, d.childLanes = 0, d.pendingProps = k2, b.deletions = null) : (d = Pg(e, k2), d.subtreeFlags = e.subtreeFlags & 14680064);
    null !== h ? f2 = Pg(h, f2) : (f2 = Tg(f2, g, c, null), f2.flags |= 2);
    f2.return = b;
    d.return = b;
    d.sibling = f2;
    b.child = d;
    d = f2;
    f2 = b.child;
    g = a.child.memoizedState;
    g = null === g ? nj(c) : { baseLanes: g.baseLanes | c, cachePool: null, transitions: g.transitions };
    f2.memoizedState = g;
    f2.childLanes = a.childLanes & ~c;
    b.memoizedState = mj;
    return d;
  }
  f2 = a.child;
  a = f2.sibling;
  d = Pg(f2, { mode: "visible", children: d.children });
  0 === (b.mode & 1) && (d.lanes = c);
  d.return = b;
  d.sibling = null;
  null !== a && (c = b.deletions, null === c ? (b.deletions = [a], b.flags |= 16) : c.push(a));
  b.child = d;
  b.memoizedState = null;
  return d;
}
function qj(a, b) {
  b = pj({ mode: "visible", children: b }, a.mode, 0, null);
  b.return = a;
  return a.child = b;
}
function sj(a, b, c, d) {
  null !== d && Jg(d);
  Ug(b, a.child, null, c);
  a = qj(b, b.pendingProps.children);
  a.flags |= 2;
  b.memoizedState = null;
  return a;
}
function rj(a, b, c, d, e, f2, g) {
  if (c) {
    if (b.flags & 256) return b.flags &= -257, d = Ki(Error(p(422))), sj(a, b, g, d);
    if (null !== b.memoizedState) return b.child = a.child, b.flags |= 128, null;
    f2 = d.fallback;
    e = b.mode;
    d = pj({ mode: "visible", children: d.children }, e, 0, null);
    f2 = Tg(f2, e, g, null);
    f2.flags |= 2;
    d.return = b;
    f2.return = b;
    d.sibling = f2;
    b.child = d;
    0 !== (b.mode & 1) && Ug(b, a.child, null, g);
    b.child.memoizedState = nj(g);
    b.memoizedState = mj;
    return f2;
  }
  if (0 === (b.mode & 1)) return sj(a, b, g, null);
  if ("$!" === e.data) {
    d = e.nextSibling && e.nextSibling.dataset;
    if (d) var h = d.dgst;
    d = h;
    f2 = Error(p(419));
    d = Ki(f2, d, void 0);
    return sj(a, b, g, d);
  }
  h = 0 !== (g & a.childLanes);
  if (dh || h) {
    d = Q;
    if (null !== d) {
      switch (g & -g) {
        case 4:
          e = 2;
          break;
        case 16:
          e = 8;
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
          e = 32;
          break;
        case 536870912:
          e = 268435456;
          break;
        default:
          e = 0;
      }
      e = 0 !== (e & (d.suspendedLanes | g)) ? 0 : e;
      0 !== e && e !== f2.retryLane && (f2.retryLane = e, ih(a, e), gi(d, a, e, -1));
    }
    tj();
    d = Ki(Error(p(421)));
    return sj(a, b, g, d);
  }
  if ("$?" === e.data) return b.flags |= 128, b.child = a.child, b = uj.bind(null, a), e._reactRetry = b, null;
  a = f2.treeContext;
  yg = Lf(e.nextSibling);
  xg = b;
  I = true;
  zg = null;
  null !== a && (og[pg++] = rg, og[pg++] = sg, og[pg++] = qg, rg = a.id, sg = a.overflow, qg = b);
  b = qj(b, d.children);
  b.flags |= 4096;
  return b;
}
function vj(a, b, c) {
  a.lanes |= b;
  var d = a.alternate;
  null !== d && (d.lanes |= b);
  bh(a.return, b, c);
}
function wj(a, b, c, d, e) {
  var f2 = a.memoizedState;
  null === f2 ? a.memoizedState = { isBackwards: b, rendering: null, renderingStartTime: 0, last: d, tail: c, tailMode: e } : (f2.isBackwards = b, f2.rendering = null, f2.renderingStartTime = 0, f2.last = d, f2.tail = c, f2.tailMode = e);
}
function xj(a, b, c) {
  var d = b.pendingProps, e = d.revealOrder, f2 = d.tail;
  Xi(a, b, d.children, c);
  d = L.current;
  if (0 !== (d & 2)) d = d & 1 | 2, b.flags |= 128;
  else {
    if (null !== a && 0 !== (a.flags & 128)) a: for (a = b.child; null !== a; ) {
      if (13 === a.tag) null !== a.memoizedState && vj(a, c, b);
      else if (19 === a.tag) vj(a, c, b);
      else if (null !== a.child) {
        a.child.return = a;
        a = a.child;
        continue;
      }
      if (a === b) break a;
      for (; null === a.sibling; ) {
        if (null === a.return || a.return === b) break a;
        a = a.return;
      }
      a.sibling.return = a.return;
      a = a.sibling;
    }
    d &= 1;
  }
  G(L, d);
  if (0 === (b.mode & 1)) b.memoizedState = null;
  else switch (e) {
    case "forwards":
      c = b.child;
      for (e = null; null !== c; ) a = c.alternate, null !== a && null === Ch(a) && (e = c), c = c.sibling;
      c = e;
      null === c ? (e = b.child, b.child = null) : (e = c.sibling, c.sibling = null);
      wj(b, false, e, c, f2);
      break;
    case "backwards":
      c = null;
      e = b.child;
      for (b.child = null; null !== e; ) {
        a = e.alternate;
        if (null !== a && null === Ch(a)) {
          b.child = e;
          break;
        }
        a = e.sibling;
        e.sibling = c;
        c = e;
        e = a;
      }
      wj(b, true, c, null, f2);
      break;
    case "together":
      wj(b, false, null, null, void 0);
      break;
    default:
      b.memoizedState = null;
  }
  return b.child;
}
function ij(a, b) {
  0 === (b.mode & 1) && null !== a && (a.alternate = null, b.alternate = null, b.flags |= 2);
}
function Zi(a, b, c) {
  null !== a && (b.dependencies = a.dependencies);
  rh |= b.lanes;
  if (0 === (c & b.childLanes)) return null;
  if (null !== a && b.child !== a.child) throw Error(p(153));
  if (null !== b.child) {
    a = b.child;
    c = Pg(a, a.pendingProps);
    b.child = c;
    for (c.return = b; null !== a.sibling; ) a = a.sibling, c = c.sibling = Pg(a, a.pendingProps), c.return = b;
    c.sibling = null;
  }
  return b.child;
}
function yj(a, b, c) {
  switch (b.tag) {
    case 3:
      kj(b);
      Ig();
      break;
    case 5:
      Ah(b);
      break;
    case 1:
      Zf(b.type) && cg(b);
      break;
    case 4:
      yh(b, b.stateNode.containerInfo);
      break;
    case 10:
      var d = b.type._context, e = b.memoizedProps.value;
      G(Wg, d._currentValue);
      d._currentValue = e;
      break;
    case 13:
      d = b.memoizedState;
      if (null !== d) {
        if (null !== d.dehydrated) return G(L, L.current & 1), b.flags |= 128, null;
        if (0 !== (c & b.child.childLanes)) return oj(a, b, c);
        G(L, L.current & 1);
        a = Zi(a, b, c);
        return null !== a ? a.sibling : null;
      }
      G(L, L.current & 1);
      break;
    case 19:
      d = 0 !== (c & b.childLanes);
      if (0 !== (a.flags & 128)) {
        if (d) return xj(a, b, c);
        b.flags |= 128;
      }
      e = b.memoizedState;
      null !== e && (e.rendering = null, e.tail = null, e.lastEffect = null);
      G(L, L.current);
      if (d) break;
      else return null;
    case 22:
    case 23:
      return b.lanes = 0, dj(a, b, c);
  }
  return Zi(a, b, c);
}
var zj, Aj, Bj, Cj;
zj = function(a, b) {
  for (var c = b.child; null !== c; ) {
    if (5 === c.tag || 6 === c.tag) a.appendChild(c.stateNode);
    else if (4 !== c.tag && null !== c.child) {
      c.child.return = c;
      c = c.child;
      continue;
    }
    if (c === b) break;
    for (; null === c.sibling; ) {
      if (null === c.return || c.return === b) return;
      c = c.return;
    }
    c.sibling.return = c.return;
    c = c.sibling;
  }
};
Aj = function() {
};
Bj = function(a, b, c, d) {
  var e = a.memoizedProps;
  if (e !== d) {
    a = b.stateNode;
    xh(uh.current);
    var f2 = null;
    switch (c) {
      case "input":
        e = Ya(a, e);
        d = Ya(a, d);
        f2 = [];
        break;
      case "select":
        e = A({}, e, { value: void 0 });
        d = A({}, d, { value: void 0 });
        f2 = [];
        break;
      case "textarea":
        e = gb(a, e);
        d = gb(a, d);
        f2 = [];
        break;
      default:
        "function" !== typeof e.onClick && "function" === typeof d.onClick && (a.onclick = Bf);
    }
    ub(c, d);
    var g;
    c = null;
    for (l2 in e) if (!d.hasOwnProperty(l2) && e.hasOwnProperty(l2) && null != e[l2]) if ("style" === l2) {
      var h = e[l2];
      for (g in h) h.hasOwnProperty(g) && (c || (c = {}), c[g] = "");
    } else "dangerouslySetInnerHTML" !== l2 && "children" !== l2 && "suppressContentEditableWarning" !== l2 && "suppressHydrationWarning" !== l2 && "autoFocus" !== l2 && (ea.hasOwnProperty(l2) ? f2 || (f2 = []) : (f2 = f2 || []).push(l2, null));
    for (l2 in d) {
      var k2 = d[l2];
      h = null != e ? e[l2] : void 0;
      if (d.hasOwnProperty(l2) && k2 !== h && (null != k2 || null != h)) if ("style" === l2) if (h) {
        for (g in h) !h.hasOwnProperty(g) || k2 && k2.hasOwnProperty(g) || (c || (c = {}), c[g] = "");
        for (g in k2) k2.hasOwnProperty(g) && h[g] !== k2[g] && (c || (c = {}), c[g] = k2[g]);
      } else c || (f2 || (f2 = []), f2.push(
        l2,
        c
      )), c = k2;
      else "dangerouslySetInnerHTML" === l2 ? (k2 = k2 ? k2.__html : void 0, h = h ? h.__html : void 0, null != k2 && h !== k2 && (f2 = f2 || []).push(l2, k2)) : "children" === l2 ? "string" !== typeof k2 && "number" !== typeof k2 || (f2 = f2 || []).push(l2, "" + k2) : "suppressContentEditableWarning" !== l2 && "suppressHydrationWarning" !== l2 && (ea.hasOwnProperty(l2) ? (null != k2 && "onScroll" === l2 && D("scroll", a), f2 || h === k2 || (f2 = [])) : (f2 = f2 || []).push(l2, k2));
    }
    c && (f2 = f2 || []).push("style", c);
    var l2 = f2;
    if (b.updateQueue = l2) b.flags |= 4;
  }
};
Cj = function(a, b, c, d) {
  c !== d && (b.flags |= 4);
};
function Dj(a, b) {
  if (!I) switch (a.tailMode) {
    case "hidden":
      b = a.tail;
      for (var c = null; null !== b; ) null !== b.alternate && (c = b), b = b.sibling;
      null === c ? a.tail = null : c.sibling = null;
      break;
    case "collapsed":
      c = a.tail;
      for (var d = null; null !== c; ) null !== c.alternate && (d = c), c = c.sibling;
      null === d ? b || null === a.tail ? a.tail = null : a.tail.sibling = null : d.sibling = null;
  }
}
function S(a) {
  var b = null !== a.alternate && a.alternate.child === a.child, c = 0, d = 0;
  if (b) for (var e = a.child; null !== e; ) c |= e.lanes | e.childLanes, d |= e.subtreeFlags & 14680064, d |= e.flags & 14680064, e.return = a, e = e.sibling;
  else for (e = a.child; null !== e; ) c |= e.lanes | e.childLanes, d |= e.subtreeFlags, d |= e.flags, e.return = a, e = e.sibling;
  a.subtreeFlags |= d;
  a.childLanes = c;
  return b;
}
function Ej(a, b, c) {
  var d = b.pendingProps;
  wg(b);
  switch (b.tag) {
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
      return S(b), null;
    case 1:
      return Zf(b.type) && $f(), S(b), null;
    case 3:
      d = b.stateNode;
      zh$1();
      E(Wf);
      E(H);
      Eh();
      d.pendingContext && (d.context = d.pendingContext, d.pendingContext = null);
      if (null === a || null === a.child) Gg(b) ? b.flags |= 4 : null === a || a.memoizedState.isDehydrated && 0 === (b.flags & 256) || (b.flags |= 1024, null !== zg && (Fj(zg), zg = null));
      Aj(a, b);
      S(b);
      return null;
    case 5:
      Bh(b);
      var e = xh(wh.current);
      c = b.type;
      if (null !== a && null != b.stateNode) Bj(a, b, c, d, e), a.ref !== b.ref && (b.flags |= 512, b.flags |= 2097152);
      else {
        if (!d) {
          if (null === b.stateNode) throw Error(p(166));
          S(b);
          return null;
        }
        a = xh(uh.current);
        if (Gg(b)) {
          d = b.stateNode;
          c = b.type;
          var f2 = b.memoizedProps;
          d[Of] = b;
          d[Pf] = f2;
          a = 0 !== (b.mode & 1);
          switch (c) {
            case "dialog":
              D("cancel", d);
              D("close", d);
              break;
            case "iframe":
            case "object":
            case "embed":
              D("load", d);
              break;
            case "video":
            case "audio":
              for (e = 0; e < lf.length; e++) D(lf[e], d);
              break;
            case "source":
              D("error", d);
              break;
            case "img":
            case "image":
            case "link":
              D(
                "error",
                d
              );
              D("load", d);
              break;
            case "details":
              D("toggle", d);
              break;
            case "input":
              Za(d, f2);
              D("invalid", d);
              break;
            case "select":
              d._wrapperState = { wasMultiple: !!f2.multiple };
              D("invalid", d);
              break;
            case "textarea":
              hb(d, f2), D("invalid", d);
          }
          ub(c, f2);
          e = null;
          for (var g in f2) if (f2.hasOwnProperty(g)) {
            var h = f2[g];
            "children" === g ? "string" === typeof h ? d.textContent !== h && (true !== f2.suppressHydrationWarning && Af(d.textContent, h, a), e = ["children", h]) : "number" === typeof h && d.textContent !== "" + h && (true !== f2.suppressHydrationWarning && Af(
              d.textContent,
              h,
              a
            ), e = ["children", "" + h]) : ea.hasOwnProperty(g) && null != h && "onScroll" === g && D("scroll", d);
          }
          switch (c) {
            case "input":
              Va(d);
              db(d, f2, true);
              break;
            case "textarea":
              Va(d);
              jb(d);
              break;
            case "select":
            case "option":
              break;
            default:
              "function" === typeof f2.onClick && (d.onclick = Bf);
          }
          d = e;
          b.updateQueue = d;
          null !== d && (b.flags |= 4);
        } else {
          g = 9 === e.nodeType ? e : e.ownerDocument;
          "http://www.w3.org/1999/xhtml" === a && (a = kb(c));
          "http://www.w3.org/1999/xhtml" === a ? "script" === c ? (a = g.createElement("div"), a.innerHTML = "<script><\/script>", a = a.removeChild(a.firstChild)) : "string" === typeof d.is ? a = g.createElement(c, { is: d.is }) : (a = g.createElement(c), "select" === c && (g = a, d.multiple ? g.multiple = true : d.size && (g.size = d.size))) : a = g.createElementNS(a, c);
          a[Of] = b;
          a[Pf] = d;
          zj(a, b, false, false);
          b.stateNode = a;
          a: {
            g = vb(c, d);
            switch (c) {
              case "dialog":
                D("cancel", a);
                D("close", a);
                e = d;
                break;
              case "iframe":
              case "object":
              case "embed":
                D("load", a);
                e = d;
                break;
              case "video":
              case "audio":
                for (e = 0; e < lf.length; e++) D(lf[e], a);
                e = d;
                break;
              case "source":
                D("error", a);
                e = d;
                break;
              case "img":
              case "image":
              case "link":
                D(
                  "error",
                  a
                );
                D("load", a);
                e = d;
                break;
              case "details":
                D("toggle", a);
                e = d;
                break;
              case "input":
                Za(a, d);
                e = Ya(a, d);
                D("invalid", a);
                break;
              case "option":
                e = d;
                break;
              case "select":
                a._wrapperState = { wasMultiple: !!d.multiple };
                e = A({}, d, { value: void 0 });
                D("invalid", a);
                break;
              case "textarea":
                hb(a, d);
                e = gb(a, d);
                D("invalid", a);
                break;
              default:
                e = d;
            }
            ub(c, e);
            h = e;
            for (f2 in h) if (h.hasOwnProperty(f2)) {
              var k2 = h[f2];
              "style" === f2 ? sb(a, k2) : "dangerouslySetInnerHTML" === f2 ? (k2 = k2 ? k2.__html : void 0, null != k2 && nb(a, k2)) : "children" === f2 ? "string" === typeof k2 ? ("textarea" !== c || "" !== k2) && ob(a, k2) : "number" === typeof k2 && ob(a, "" + k2) : "suppressContentEditableWarning" !== f2 && "suppressHydrationWarning" !== f2 && "autoFocus" !== f2 && (ea.hasOwnProperty(f2) ? null != k2 && "onScroll" === f2 && D("scroll", a) : null != k2 && ta(a, f2, k2, g));
            }
            switch (c) {
              case "input":
                Va(a);
                db(a, d, false);
                break;
              case "textarea":
                Va(a);
                jb(a);
                break;
              case "option":
                null != d.value && a.setAttribute("value", "" + Sa(d.value));
                break;
              case "select":
                a.multiple = !!d.multiple;
                f2 = d.value;
                null != f2 ? fb(a, !!d.multiple, f2, false) : null != d.defaultValue && fb(
                  a,
                  !!d.multiple,
                  d.defaultValue,
                  true
                );
                break;
              default:
                "function" === typeof e.onClick && (a.onclick = Bf);
            }
            switch (c) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                d = !!d.autoFocus;
                break a;
              case "img":
                d = true;
                break a;
              default:
                d = false;
            }
          }
          d && (b.flags |= 4);
        }
        null !== b.ref && (b.flags |= 512, b.flags |= 2097152);
      }
      S(b);
      return null;
    case 6:
      if (a && null != b.stateNode) Cj(a, b, a.memoizedProps, d);
      else {
        if ("string" !== typeof d && null === b.stateNode) throw Error(p(166));
        c = xh(wh.current);
        xh(uh.current);
        if (Gg(b)) {
          d = b.stateNode;
          c = b.memoizedProps;
          d[Of] = b;
          if (f2 = d.nodeValue !== c) {
            if (a = xg, null !== a) switch (a.tag) {
              case 3:
                Af(d.nodeValue, c, 0 !== (a.mode & 1));
                break;
              case 5:
                true !== a.memoizedProps.suppressHydrationWarning && Af(d.nodeValue, c, 0 !== (a.mode & 1));
            }
          }
          f2 && (b.flags |= 4);
        } else d = (9 === c.nodeType ? c : c.ownerDocument).createTextNode(d), d[Of] = b, b.stateNode = d;
      }
      S(b);
      return null;
    case 13:
      E(L);
      d = b.memoizedState;
      if (null === a || null !== a.memoizedState && null !== a.memoizedState.dehydrated) {
        if (I && null !== yg && 0 !== (b.mode & 1) && 0 === (b.flags & 128)) Hg(), Ig(), b.flags |= 98560, f2 = false;
        else if (f2 = Gg(b), null !== d && null !== d.dehydrated) {
          if (null === a) {
            if (!f2) throw Error(p(318));
            f2 = b.memoizedState;
            f2 = null !== f2 ? f2.dehydrated : null;
            if (!f2) throw Error(p(317));
            f2[Of] = b;
          } else Ig(), 0 === (b.flags & 128) && (b.memoizedState = null), b.flags |= 4;
          S(b);
          f2 = false;
        } else null !== zg && (Fj(zg), zg = null), f2 = true;
        if (!f2) return b.flags & 65536 ? b : null;
      }
      if (0 !== (b.flags & 128)) return b.lanes = c, b;
      d = null !== d;
      d !== (null !== a && null !== a.memoizedState) && d && (b.child.flags |= 8192, 0 !== (b.mode & 1) && (null === a || 0 !== (L.current & 1) ? 0 === T && (T = 3) : tj()));
      null !== b.updateQueue && (b.flags |= 4);
      S(b);
      return null;
    case 4:
      return zh$1(), Aj(a, b), null === a && sf(b.stateNode.containerInfo), S(b), null;
    case 10:
      return ah(b.type._context), S(b), null;
    case 17:
      return Zf(b.type) && $f(), S(b), null;
    case 19:
      E(L);
      f2 = b.memoizedState;
      if (null === f2) return S(b), null;
      d = 0 !== (b.flags & 128);
      g = f2.rendering;
      if (null === g) if (d) Dj(f2, false);
      else {
        if (0 !== T || null !== a && 0 !== (a.flags & 128)) for (a = b.child; null !== a; ) {
          g = Ch(a);
          if (null !== g) {
            b.flags |= 128;
            Dj(f2, false);
            d = g.updateQueue;
            null !== d && (b.updateQueue = d, b.flags |= 4);
            b.subtreeFlags = 0;
            d = c;
            for (c = b.child; null !== c; ) f2 = c, a = d, f2.flags &= 14680066, g = f2.alternate, null === g ? (f2.childLanes = 0, f2.lanes = a, f2.child = null, f2.subtreeFlags = 0, f2.memoizedProps = null, f2.memoizedState = null, f2.updateQueue = null, f2.dependencies = null, f2.stateNode = null) : (f2.childLanes = g.childLanes, f2.lanes = g.lanes, f2.child = g.child, f2.subtreeFlags = 0, f2.deletions = null, f2.memoizedProps = g.memoizedProps, f2.memoizedState = g.memoizedState, f2.updateQueue = g.updateQueue, f2.type = g.type, a = g.dependencies, f2.dependencies = null === a ? null : { lanes: a.lanes, firstContext: a.firstContext }), c = c.sibling;
            G(L, L.current & 1 | 2);
            return b.child;
          }
          a = a.sibling;
        }
        null !== f2.tail && B() > Gj && (b.flags |= 128, d = true, Dj(f2, false), b.lanes = 4194304);
      }
      else {
        if (!d) if (a = Ch(g), null !== a) {
          if (b.flags |= 128, d = true, c = a.updateQueue, null !== c && (b.updateQueue = c, b.flags |= 4), Dj(f2, true), null === f2.tail && "hidden" === f2.tailMode && !g.alternate && !I) return S(b), null;
        } else 2 * B() - f2.renderingStartTime > Gj && 1073741824 !== c && (b.flags |= 128, d = true, Dj(f2, false), b.lanes = 4194304);
        f2.isBackwards ? (g.sibling = b.child, b.child = g) : (c = f2.last, null !== c ? c.sibling = g : b.child = g, f2.last = g);
      }
      if (null !== f2.tail) return b = f2.tail, f2.rendering = b, f2.tail = b.sibling, f2.renderingStartTime = B(), b.sibling = null, c = L.current, G(L, d ? c & 1 | 2 : c & 1), b;
      S(b);
      return null;
    case 22:
    case 23:
      return Hj(), d = null !== b.memoizedState, null !== a && null !== a.memoizedState !== d && (b.flags |= 8192), d && 0 !== (b.mode & 1) ? 0 !== (fj & 1073741824) && (S(b), b.subtreeFlags & 6 && (b.flags |= 8192)) : S(b), null;
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(p(156, b.tag));
}
function Ij(a, b) {
  wg(b);
  switch (b.tag) {
    case 1:
      return Zf(b.type) && $f(), a = b.flags, a & 65536 ? (b.flags = a & -65537 | 128, b) : null;
    case 3:
      return zh$1(), E(Wf), E(H), Eh(), a = b.flags, 0 !== (a & 65536) && 0 === (a & 128) ? (b.flags = a & -65537 | 128, b) : null;
    case 5:
      return Bh(b), null;
    case 13:
      E(L);
      a = b.memoizedState;
      if (null !== a && null !== a.dehydrated) {
        if (null === b.alternate) throw Error(p(340));
        Ig();
      }
      a = b.flags;
      return a & 65536 ? (b.flags = a & -65537 | 128, b) : null;
    case 19:
      return E(L), null;
    case 4:
      return zh$1(), null;
    case 10:
      return ah(b.type._context), null;
    case 22:
    case 23:
      return Hj(), null;
    case 24:
      return null;
    default:
      return null;
  }
}
var Jj = false, U = false, Kj = "function" === typeof WeakSet ? WeakSet : Set, V = null;
function Lj(a, b) {
  var c = a.ref;
  if (null !== c) if ("function" === typeof c) try {
    c(null);
  } catch (d) {
    W(a, b, d);
  }
  else c.current = null;
}
function Mj(a, b, c) {
  try {
    c();
  } catch (d) {
    W(a, b, d);
  }
}
var Nj = false;
function Oj(a, b) {
  Cf = dd;
  a = Me();
  if (Ne(a)) {
    if ("selectionStart" in a) var c = { start: a.selectionStart, end: a.selectionEnd };
    else a: {
      c = (c = a.ownerDocument) && c.defaultView || window;
      var d = c.getSelection && c.getSelection();
      if (d && 0 !== d.rangeCount) {
        c = d.anchorNode;
        var e = d.anchorOffset, f2 = d.focusNode;
        d = d.focusOffset;
        try {
          c.nodeType, f2.nodeType;
        } catch (F2) {
          c = null;
          break a;
        }
        var g = 0, h = -1, k2 = -1, l2 = 0, m2 = 0, q2 = a, r2 = null;
        b: for (; ; ) {
          for (var y2; ; ) {
            q2 !== c || 0 !== e && 3 !== q2.nodeType || (h = g + e);
            q2 !== f2 || 0 !== d && 3 !== q2.nodeType || (k2 = g + d);
            3 === q2.nodeType && (g += q2.nodeValue.length);
            if (null === (y2 = q2.firstChild)) break;
            r2 = q2;
            q2 = y2;
          }
          for (; ; ) {
            if (q2 === a) break b;
            r2 === c && ++l2 === e && (h = g);
            r2 === f2 && ++m2 === d && (k2 = g);
            if (null !== (y2 = q2.nextSibling)) break;
            q2 = r2;
            r2 = q2.parentNode;
          }
          q2 = y2;
        }
        c = -1 === h || -1 === k2 ? null : { start: h, end: k2 };
      } else c = null;
    }
    c = c || { start: 0, end: 0 };
  } else c = null;
  Df = { focusedElem: a, selectionRange: c };
  dd = false;
  for (V = b; null !== V; ) if (b = V, a = b.child, 0 !== (b.subtreeFlags & 1028) && null !== a) a.return = b, V = a;
  else for (; null !== V; ) {
    b = V;
    try {
      var n2 = b.alternate;
      if (0 !== (b.flags & 1024)) switch (b.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if (null !== n2) {
            var t2 = n2.memoizedProps, J2 = n2.memoizedState, x = b.stateNode, w2 = x.getSnapshotBeforeUpdate(b.elementType === b.type ? t2 : Ci(b.type, t2), J2);
            x.__reactInternalSnapshotBeforeUpdate = w2;
          }
          break;
        case 3:
          var u2 = b.stateNode.containerInfo;
          1 === u2.nodeType ? u2.textContent = "" : 9 === u2.nodeType && u2.documentElement && u2.removeChild(u2.documentElement);
          break;
        case 5:
        case 6:
        case 4:
        case 17:
          break;
        default:
          throw Error(p(163));
      }
    } catch (F2) {
      W(b, b.return, F2);
    }
    a = b.sibling;
    if (null !== a) {
      a.return = b.return;
      V = a;
      break;
    }
    V = b.return;
  }
  n2 = Nj;
  Nj = false;
  return n2;
}
function Pj(a, b, c) {
  var d = b.updateQueue;
  d = null !== d ? d.lastEffect : null;
  if (null !== d) {
    var e = d = d.next;
    do {
      if ((e.tag & a) === a) {
        var f2 = e.destroy;
        e.destroy = void 0;
        void 0 !== f2 && Mj(b, c, f2);
      }
      e = e.next;
    } while (e !== d);
  }
}
function Qj(a, b) {
  b = b.updateQueue;
  b = null !== b ? b.lastEffect : null;
  if (null !== b) {
    var c = b = b.next;
    do {
      if ((c.tag & a) === a) {
        var d = c.create;
        c.destroy = d();
      }
      c = c.next;
    } while (c !== b);
  }
}
function Rj(a) {
  var b = a.ref;
  if (null !== b) {
    var c = a.stateNode;
    switch (a.tag) {
      case 5:
        a = c;
        break;
      default:
        a = c;
    }
    "function" === typeof b ? b(a) : b.current = a;
  }
}
function Sj(a) {
  var b = a.alternate;
  null !== b && (a.alternate = null, Sj(b));
  a.child = null;
  a.deletions = null;
  a.sibling = null;
  5 === a.tag && (b = a.stateNode, null !== b && (delete b[Of], delete b[Pf], delete b[of], delete b[Qf], delete b[Rf]));
  a.stateNode = null;
  a.return = null;
  a.dependencies = null;
  a.memoizedProps = null;
  a.memoizedState = null;
  a.pendingProps = null;
  a.stateNode = null;
  a.updateQueue = null;
}
function Tj(a) {
  return 5 === a.tag || 3 === a.tag || 4 === a.tag;
}
function Uj(a) {
  a: for (; ; ) {
    for (; null === a.sibling; ) {
      if (null === a.return || Tj(a.return)) return null;
      a = a.return;
    }
    a.sibling.return = a.return;
    for (a = a.sibling; 5 !== a.tag && 6 !== a.tag && 18 !== a.tag; ) {
      if (a.flags & 2) continue a;
      if (null === a.child || 4 === a.tag) continue a;
      else a.child.return = a, a = a.child;
    }
    if (!(a.flags & 2)) return a.stateNode;
  }
}
function Vj(a, b, c) {
  var d = a.tag;
  if (5 === d || 6 === d) a = a.stateNode, b ? 8 === c.nodeType ? c.parentNode.insertBefore(a, b) : c.insertBefore(a, b) : (8 === c.nodeType ? (b = c.parentNode, b.insertBefore(a, c)) : (b = c, b.appendChild(a)), c = c._reactRootContainer, null !== c && void 0 !== c || null !== b.onclick || (b.onclick = Bf));
  else if (4 !== d && (a = a.child, null !== a)) for (Vj(a, b, c), a = a.sibling; null !== a; ) Vj(a, b, c), a = a.sibling;
}
function Wj(a, b, c) {
  var d = a.tag;
  if (5 === d || 6 === d) a = a.stateNode, b ? c.insertBefore(a, b) : c.appendChild(a);
  else if (4 !== d && (a = a.child, null !== a)) for (Wj(a, b, c), a = a.sibling; null !== a; ) Wj(a, b, c), a = a.sibling;
}
var X = null, Xj = false;
function Yj(a, b, c) {
  for (c = c.child; null !== c; ) Zj(a, b, c), c = c.sibling;
}
function Zj(a, b, c) {
  if (lc$1 && "function" === typeof lc$1.onCommitFiberUnmount) try {
    lc$1.onCommitFiberUnmount(kc, c);
  } catch (h) {
  }
  switch (c.tag) {
    case 5:
      U || Lj(c, b);
    case 6:
      var d = X, e = Xj;
      X = null;
      Yj(a, b, c);
      X = d;
      Xj = e;
      null !== X && (Xj ? (a = X, c = c.stateNode, 8 === a.nodeType ? a.parentNode.removeChild(c) : a.removeChild(c)) : X.removeChild(c.stateNode));
      break;
    case 18:
      null !== X && (Xj ? (a = X, c = c.stateNode, 8 === a.nodeType ? Kf(a.parentNode, c) : 1 === a.nodeType && Kf(a, c), bd(a)) : Kf(X, c.stateNode));
      break;
    case 4:
      d = X;
      e = Xj;
      X = c.stateNode.containerInfo;
      Xj = true;
      Yj(a, b, c);
      X = d;
      Xj = e;
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (!U && (d = c.updateQueue, null !== d && (d = d.lastEffect, null !== d))) {
        e = d = d.next;
        do {
          var f2 = e, g = f2.destroy;
          f2 = f2.tag;
          void 0 !== g && (0 !== (f2 & 2) ? Mj(c, b, g) : 0 !== (f2 & 4) && Mj(c, b, g));
          e = e.next;
        } while (e !== d);
      }
      Yj(a, b, c);
      break;
    case 1:
      if (!U && (Lj(c, b), d = c.stateNode, "function" === typeof d.componentWillUnmount)) try {
        d.props = c.memoizedProps, d.state = c.memoizedState, d.componentWillUnmount();
      } catch (h) {
        W(c, b, h);
      }
      Yj(a, b, c);
      break;
    case 21:
      Yj(a, b, c);
      break;
    case 22:
      c.mode & 1 ? (U = (d = U) || null !== c.memoizedState, Yj(a, b, c), U = d) : Yj(a, b, c);
      break;
    default:
      Yj(a, b, c);
  }
}
function ak(a) {
  var b = a.updateQueue;
  if (null !== b) {
    a.updateQueue = null;
    var c = a.stateNode;
    null === c && (c = a.stateNode = new Kj());
    b.forEach(function(b3) {
      var d = bk.bind(null, a, b3);
      c.has(b3) || (c.add(b3), b3.then(d, d));
    });
  }
}
function ck(a, b) {
  var c = b.deletions;
  if (null !== c) for (var d = 0; d < c.length; d++) {
    var e = c[d];
    try {
      var f2 = a, g = b, h = g;
      a: for (; null !== h; ) {
        switch (h.tag) {
          case 5:
            X = h.stateNode;
            Xj = false;
            break a;
          case 3:
            X = h.stateNode.containerInfo;
            Xj = true;
            break a;
          case 4:
            X = h.stateNode.containerInfo;
            Xj = true;
            break a;
        }
        h = h.return;
      }
      if (null === X) throw Error(p(160));
      Zj(f2, g, e);
      X = null;
      Xj = false;
      var k2 = e.alternate;
      null !== k2 && (k2.return = null);
      e.return = null;
    } catch (l2) {
      W(e, b, l2);
    }
  }
  if (b.subtreeFlags & 12854) for (b = b.child; null !== b; ) dk(b, a), b = b.sibling;
}
function dk(a, b) {
  var c = a.alternate, d = a.flags;
  switch (a.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      ck(b, a);
      ek(a);
      if (d & 4) {
        try {
          Pj(3, a, a.return), Qj(3, a);
        } catch (t2) {
          W(a, a.return, t2);
        }
        try {
          Pj(5, a, a.return);
        } catch (t2) {
          W(a, a.return, t2);
        }
      }
      break;
    case 1:
      ck(b, a);
      ek(a);
      d & 512 && null !== c && Lj(c, c.return);
      break;
    case 5:
      ck(b, a);
      ek(a);
      d & 512 && null !== c && Lj(c, c.return);
      if (a.flags & 32) {
        var e = a.stateNode;
        try {
          ob(e, "");
        } catch (t2) {
          W(a, a.return, t2);
        }
      }
      if (d & 4 && (e = a.stateNode, null != e)) {
        var f2 = a.memoizedProps, g = null !== c ? c.memoizedProps : f2, h = a.type, k2 = a.updateQueue;
        a.updateQueue = null;
        if (null !== k2) try {
          "input" === h && "radio" === f2.type && null != f2.name && ab(e, f2);
          vb(h, g);
          var l2 = vb(h, f2);
          for (g = 0; g < k2.length; g += 2) {
            var m2 = k2[g], q2 = k2[g + 1];
            "style" === m2 ? sb(e, q2) : "dangerouslySetInnerHTML" === m2 ? nb(e, q2) : "children" === m2 ? ob(e, q2) : ta(e, m2, q2, l2);
          }
          switch (h) {
            case "input":
              bb(e, f2);
              break;
            case "textarea":
              ib(e, f2);
              break;
            case "select":
              var r2 = e._wrapperState.wasMultiple;
              e._wrapperState.wasMultiple = !!f2.multiple;
              var y2 = f2.value;
              null != y2 ? fb(e, !!f2.multiple, y2, false) : r2 !== !!f2.multiple && (null != f2.defaultValue ? fb(
                e,
                !!f2.multiple,
                f2.defaultValue,
                true
              ) : fb(e, !!f2.multiple, f2.multiple ? [] : "", false));
          }
          e[Pf] = f2;
        } catch (t2) {
          W(a, a.return, t2);
        }
      }
      break;
    case 6:
      ck(b, a);
      ek(a);
      if (d & 4) {
        if (null === a.stateNode) throw Error(p(162));
        e = a.stateNode;
        f2 = a.memoizedProps;
        try {
          e.nodeValue = f2;
        } catch (t2) {
          W(a, a.return, t2);
        }
      }
      break;
    case 3:
      ck(b, a);
      ek(a);
      if (d & 4 && null !== c && c.memoizedState.isDehydrated) try {
        bd(b.containerInfo);
      } catch (t2) {
        W(a, a.return, t2);
      }
      break;
    case 4:
      ck(b, a);
      ek(a);
      break;
    case 13:
      ck(b, a);
      ek(a);
      e = a.child;
      e.flags & 8192 && (f2 = null !== e.memoizedState, e.stateNode.isHidden = f2, !f2 || null !== e.alternate && null !== e.alternate.memoizedState || (fk = B()));
      d & 4 && ak(a);
      break;
    case 22:
      m2 = null !== c && null !== c.memoizedState;
      a.mode & 1 ? (U = (l2 = U) || m2, ck(b, a), U = l2) : ck(b, a);
      ek(a);
      if (d & 8192) {
        l2 = null !== a.memoizedState;
        if ((a.stateNode.isHidden = l2) && !m2 && 0 !== (a.mode & 1)) for (V = a, m2 = a.child; null !== m2; ) {
          for (q2 = V = m2; null !== V; ) {
            r2 = V;
            y2 = r2.child;
            switch (r2.tag) {
              case 0:
              case 11:
              case 14:
              case 15:
                Pj(4, r2, r2.return);
                break;
              case 1:
                Lj(r2, r2.return);
                var n2 = r2.stateNode;
                if ("function" === typeof n2.componentWillUnmount) {
                  d = r2;
                  c = r2.return;
                  try {
                    b = d, n2.props = b.memoizedProps, n2.state = b.memoizedState, n2.componentWillUnmount();
                  } catch (t2) {
                    W(d, c, t2);
                  }
                }
                break;
              case 5:
                Lj(r2, r2.return);
                break;
              case 22:
                if (null !== r2.memoizedState) {
                  gk(q2);
                  continue;
                }
            }
            null !== y2 ? (y2.return = r2, V = y2) : gk(q2);
          }
          m2 = m2.sibling;
        }
        a: for (m2 = null, q2 = a; ; ) {
          if (5 === q2.tag) {
            if (null === m2) {
              m2 = q2;
              try {
                e = q2.stateNode, l2 ? (f2 = e.style, "function" === typeof f2.setProperty ? f2.setProperty("display", "none", "important") : f2.display = "none") : (h = q2.stateNode, k2 = q2.memoizedProps.style, g = void 0 !== k2 && null !== k2 && k2.hasOwnProperty("display") ? k2.display : null, h.style.display = rb("display", g));
              } catch (t2) {
                W(a, a.return, t2);
              }
            }
          } else if (6 === q2.tag) {
            if (null === m2) try {
              q2.stateNode.nodeValue = l2 ? "" : q2.memoizedProps;
            } catch (t2) {
              W(a, a.return, t2);
            }
          } else if ((22 !== q2.tag && 23 !== q2.tag || null === q2.memoizedState || q2 === a) && null !== q2.child) {
            q2.child.return = q2;
            q2 = q2.child;
            continue;
          }
          if (q2 === a) break a;
          for (; null === q2.sibling; ) {
            if (null === q2.return || q2.return === a) break a;
            m2 === q2 && (m2 = null);
            q2 = q2.return;
          }
          m2 === q2 && (m2 = null);
          q2.sibling.return = q2.return;
          q2 = q2.sibling;
        }
      }
      break;
    case 19:
      ck(b, a);
      ek(a);
      d & 4 && ak(a);
      break;
    case 21:
      break;
    default:
      ck(
        b,
        a
      ), ek(a);
  }
}
function ek(a) {
  var b = a.flags;
  if (b & 2) {
    try {
      a: {
        for (var c = a.return; null !== c; ) {
          if (Tj(c)) {
            var d = c;
            break a;
          }
          c = c.return;
        }
        throw Error(p(160));
      }
      switch (d.tag) {
        case 5:
          var e = d.stateNode;
          d.flags & 32 && (ob(e, ""), d.flags &= -33);
          var f2 = Uj(a);
          Wj(a, f2, e);
          break;
        case 3:
        case 4:
          var g = d.stateNode.containerInfo, h = Uj(a);
          Vj(a, h, g);
          break;
        default:
          throw Error(p(161));
      }
    } catch (k2) {
      W(a, a.return, k2);
    }
    a.flags &= -3;
  }
  b & 4096 && (a.flags &= -4097);
}
function hk(a, b, c) {
  V = a;
  ik(a);
}
function ik(a, b, c) {
  for (var d = 0 !== (a.mode & 1); null !== V; ) {
    var e = V, f2 = e.child;
    if (22 === e.tag && d) {
      var g = null !== e.memoizedState || Jj;
      if (!g) {
        var h = e.alternate, k2 = null !== h && null !== h.memoizedState || U;
        h = Jj;
        var l2 = U;
        Jj = g;
        if ((U = k2) && !l2) for (V = e; null !== V; ) g = V, k2 = g.child, 22 === g.tag && null !== g.memoizedState ? jk(e) : null !== k2 ? (k2.return = g, V = k2) : jk(e);
        for (; null !== f2; ) V = f2, ik(f2), f2 = f2.sibling;
        V = e;
        Jj = h;
        U = l2;
      }
      kk(a);
    } else 0 !== (e.subtreeFlags & 8772) && null !== f2 ? (f2.return = e, V = f2) : kk(a);
  }
}
function kk(a) {
  for (; null !== V; ) {
    var b = V;
    if (0 !== (b.flags & 8772)) {
      var c = b.alternate;
      try {
        if (0 !== (b.flags & 8772)) switch (b.tag) {
          case 0:
          case 11:
          case 15:
            U || Qj(5, b);
            break;
          case 1:
            var d = b.stateNode;
            if (b.flags & 4 && !U) if (null === c) d.componentDidMount();
            else {
              var e = b.elementType === b.type ? c.memoizedProps : Ci(b.type, c.memoizedProps);
              d.componentDidUpdate(e, c.memoizedState, d.__reactInternalSnapshotBeforeUpdate);
            }
            var f2 = b.updateQueue;
            null !== f2 && sh(b, f2, d);
            break;
          case 3:
            var g = b.updateQueue;
            if (null !== g) {
              c = null;
              if (null !== b.child) switch (b.child.tag) {
                case 5:
                  c = b.child.stateNode;
                  break;
                case 1:
                  c = b.child.stateNode;
              }
              sh(b, g, c);
            }
            break;
          case 5:
            var h = b.stateNode;
            if (null === c && b.flags & 4) {
              c = h;
              var k2 = b.memoizedProps;
              switch (b.type) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  k2.autoFocus && c.focus();
                  break;
                case "img":
                  k2.src && (c.src = k2.src);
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
            if (null === b.memoizedState) {
              var l2 = b.alternate;
              if (null !== l2) {
                var m2 = l2.memoizedState;
                if (null !== m2) {
                  var q2 = m2.dehydrated;
                  null !== q2 && bd(q2);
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
            throw Error(p(163));
        }
        U || b.flags & 512 && Rj(b);
      } catch (r2) {
        W(b, b.return, r2);
      }
    }
    if (b === a) {
      V = null;
      break;
    }
    c = b.sibling;
    if (null !== c) {
      c.return = b.return;
      V = c;
      break;
    }
    V = b.return;
  }
}
function gk(a) {
  for (; null !== V; ) {
    var b = V;
    if (b === a) {
      V = null;
      break;
    }
    var c = b.sibling;
    if (null !== c) {
      c.return = b.return;
      V = c;
      break;
    }
    V = b.return;
  }
}
function jk(a) {
  for (; null !== V; ) {
    var b = V;
    try {
      switch (b.tag) {
        case 0:
        case 11:
        case 15:
          var c = b.return;
          try {
            Qj(4, b);
          } catch (k2) {
            W(b, c, k2);
          }
          break;
        case 1:
          var d = b.stateNode;
          if ("function" === typeof d.componentDidMount) {
            var e = b.return;
            try {
              d.componentDidMount();
            } catch (k2) {
              W(b, e, k2);
            }
          }
          var f2 = b.return;
          try {
            Rj(b);
          } catch (k2) {
            W(b, f2, k2);
          }
          break;
        case 5:
          var g = b.return;
          try {
            Rj(b);
          } catch (k2) {
            W(b, g, k2);
          }
      }
    } catch (k2) {
      W(b, b.return, k2);
    }
    if (b === a) {
      V = null;
      break;
    }
    var h = b.sibling;
    if (null !== h) {
      h.return = b.return;
      V = h;
      break;
    }
    V = b.return;
  }
}
var lk = Math.ceil, mk = ua.ReactCurrentDispatcher, nk = ua.ReactCurrentOwner, ok = ua.ReactCurrentBatchConfig, K = 0, Q = null, Y = null, Z = 0, fj = 0, ej = Uf(0), T = 0, pk = null, rh = 0, qk = 0, rk = 0, sk = null, tk = null, fk = 0, Gj = Infinity, uk = null, Oi = false, Pi = null, Ri = null, vk = false, wk = null, xk = 0, yk = 0, zk = null, Ak = -1, Bk = 0;
function R() {
  return 0 !== (K & 6) ? B() : -1 !== Ak ? Ak : Ak = B();
}
function yi(a) {
  if (0 === (a.mode & 1)) return 1;
  if (0 !== (K & 2) && 0 !== Z) return Z & -Z;
  if (null !== Kg.transition) return 0 === Bk && (Bk = yc()), Bk;
  a = C;
  if (0 !== a) return a;
  a = window.event;
  a = void 0 === a ? 16 : jd(a.type);
  return a;
}
function gi(a, b, c, d) {
  if (50 < yk) throw yk = 0, zk = null, Error(p(185));
  Ac(a, c, d);
  if (0 === (K & 2) || a !== Q) a === Q && (0 === (K & 2) && (qk |= c), 4 === T && Ck(a, Z)), Dk(a, d), 1 === c && 0 === K && 0 === (b.mode & 1) && (Gj = B() + 500, fg && jg());
}
function Dk(a, b) {
  var c = a.callbackNode;
  wc(a, b);
  var d = uc(a, a === Q ? Z : 0);
  if (0 === d) null !== c && bc(c), a.callbackNode = null, a.callbackPriority = 0;
  else if (b = d & -d, a.callbackPriority !== b) {
    null != c && bc(c);
    if (1 === b) 0 === a.tag ? ig(Ek.bind(null, a)) : hg(Ek.bind(null, a)), Jf(function() {
      0 === (K & 6) && jg();
    }), c = null;
    else {
      switch (Dc(d)) {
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
      c = Fk(c, Gk.bind(null, a));
    }
    a.callbackPriority = b;
    a.callbackNode = c;
  }
}
function Gk(a, b) {
  Ak = -1;
  Bk = 0;
  if (0 !== (K & 6)) throw Error(p(327));
  var c = a.callbackNode;
  if (Hk() && a.callbackNode !== c) return null;
  var d = uc(a, a === Q ? Z : 0);
  if (0 === d) return null;
  if (0 !== (d & 30) || 0 !== (d & a.expiredLanes) || b) b = Ik(a, d);
  else {
    b = d;
    var e = K;
    K |= 2;
    var f2 = Jk();
    if (Q !== a || Z !== b) uk = null, Gj = B() + 500, Kk(a, b);
    do
      try {
        Lk();
        break;
      } catch (h) {
        Mk(a, h);
      }
    while (1);
    $g();
    mk.current = f2;
    K = e;
    null !== Y ? b = 0 : (Q = null, Z = 0, b = T);
  }
  if (0 !== b) {
    2 === b && (e = xc(a), 0 !== e && (d = e, b = Nk(a, e)));
    if (1 === b) throw c = pk, Kk(a, 0), Ck(a, d), Dk(a, B()), c;
    if (6 === b) Ck(a, d);
    else {
      e = a.current.alternate;
      if (0 === (d & 30) && !Ok(e) && (b = Ik(a, d), 2 === b && (f2 = xc(a), 0 !== f2 && (d = f2, b = Nk(a, f2))), 1 === b)) throw c = pk, Kk(a, 0), Ck(a, d), Dk(a, B()), c;
      a.finishedWork = e;
      a.finishedLanes = d;
      switch (b) {
        case 0:
        case 1:
          throw Error(p(345));
        case 2:
          Pk(a, tk, uk);
          break;
        case 3:
          Ck(a, d);
          if ((d & 130023424) === d && (b = fk + 500 - B(), 10 < b)) {
            if (0 !== uc(a, 0)) break;
            e = a.suspendedLanes;
            if ((e & d) !== d) {
              R();
              a.pingedLanes |= a.suspendedLanes & e;
              break;
            }
            a.timeoutHandle = Ff(Pk.bind(null, a, tk, uk), b);
            break;
          }
          Pk(a, tk, uk);
          break;
        case 4:
          Ck(a, d);
          if ((d & 4194240) === d) break;
          b = a.eventTimes;
          for (e = -1; 0 < d; ) {
            var g = 31 - oc(d);
            f2 = 1 << g;
            g = b[g];
            g > e && (e = g);
            d &= ~f2;
          }
          d = e;
          d = B() - d;
          d = (120 > d ? 120 : 480 > d ? 480 : 1080 > d ? 1080 : 1920 > d ? 1920 : 3e3 > d ? 3e3 : 4320 > d ? 4320 : 1960 * lk(d / 1960)) - d;
          if (10 < d) {
            a.timeoutHandle = Ff(Pk.bind(null, a, tk, uk), d);
            break;
          }
          Pk(a, tk, uk);
          break;
        case 5:
          Pk(a, tk, uk);
          break;
        default:
          throw Error(p(329));
      }
    }
  }
  Dk(a, B());
  return a.callbackNode === c ? Gk.bind(null, a) : null;
}
function Nk(a, b) {
  var c = sk;
  a.current.memoizedState.isDehydrated && (Kk(a, b).flags |= 256);
  a = Ik(a, b);
  2 !== a && (b = tk, tk = c, null !== b && Fj(b));
  return a;
}
function Fj(a) {
  null === tk ? tk = a : tk.push.apply(tk, a);
}
function Ok(a) {
  for (var b = a; ; ) {
    if (b.flags & 16384) {
      var c = b.updateQueue;
      if (null !== c && (c = c.stores, null !== c)) for (var d = 0; d < c.length; d++) {
        var e = c[d], f2 = e.getSnapshot;
        e = e.value;
        try {
          if (!He(f2(), e)) return false;
        } catch (g) {
          return false;
        }
      }
    }
    c = b.child;
    if (b.subtreeFlags & 16384 && null !== c) c.return = b, b = c;
    else {
      if (b === a) break;
      for (; null === b.sibling; ) {
        if (null === b.return || b.return === a) return true;
        b = b.return;
      }
      b.sibling.return = b.return;
      b = b.sibling;
    }
  }
  return true;
}
function Ck(a, b) {
  b &= ~rk;
  b &= ~qk;
  a.suspendedLanes |= b;
  a.pingedLanes &= ~b;
  for (a = a.expirationTimes; 0 < b; ) {
    var c = 31 - oc(b), d = 1 << c;
    a[c] = -1;
    b &= ~d;
  }
}
function Ek(a) {
  if (0 !== (K & 6)) throw Error(p(327));
  Hk();
  var b = uc(a, 0);
  if (0 === (b & 1)) return Dk(a, B()), null;
  var c = Ik(a, b);
  if (0 !== a.tag && 2 === c) {
    var d = xc(a);
    0 !== d && (b = d, c = Nk(a, d));
  }
  if (1 === c) throw c = pk, Kk(a, 0), Ck(a, b), Dk(a, B()), c;
  if (6 === c) throw Error(p(345));
  a.finishedWork = a.current.alternate;
  a.finishedLanes = b;
  Pk(a, tk, uk);
  Dk(a, B());
  return null;
}
function Qk(a, b) {
  var c = K;
  K |= 1;
  try {
    return a(b);
  } finally {
    K = c, 0 === K && (Gj = B() + 500, fg && jg());
  }
}
function Rk(a) {
  null !== wk && 0 === wk.tag && 0 === (K & 6) && Hk();
  var b = K;
  K |= 1;
  var c = ok.transition, d = C;
  try {
    if (ok.transition = null, C = 1, a) return a();
  } finally {
    C = d, ok.transition = c, K = b, 0 === (K & 6) && jg();
  }
}
function Hj() {
  fj = ej.current;
  E(ej);
}
function Kk(a, b) {
  a.finishedWork = null;
  a.finishedLanes = 0;
  var c = a.timeoutHandle;
  -1 !== c && (a.timeoutHandle = -1, Gf(c));
  if (null !== Y) for (c = Y.return; null !== c; ) {
    var d = c;
    wg(d);
    switch (d.tag) {
      case 1:
        d = d.type.childContextTypes;
        null !== d && void 0 !== d && $f();
        break;
      case 3:
        zh$1();
        E(Wf);
        E(H);
        Eh();
        break;
      case 5:
        Bh(d);
        break;
      case 4:
        zh$1();
        break;
      case 13:
        E(L);
        break;
      case 19:
        E(L);
        break;
      case 10:
        ah(d.type._context);
        break;
      case 22:
      case 23:
        Hj();
    }
    c = c.return;
  }
  Q = a;
  Y = a = Pg(a.current, null);
  Z = fj = b;
  T = 0;
  pk = null;
  rk = qk = rh = 0;
  tk = sk = null;
  if (null !== fh) {
    for (b = 0; b < fh.length; b++) if (c = fh[b], d = c.interleaved, null !== d) {
      c.interleaved = null;
      var e = d.next, f2 = c.pending;
      if (null !== f2) {
        var g = f2.next;
        f2.next = e;
        d.next = g;
      }
      c.pending = d;
    }
    fh = null;
  }
  return a;
}
function Mk(a, b) {
  do {
    var c = Y;
    try {
      $g();
      Fh.current = Rh;
      if (Ih) {
        for (var d = M.memoizedState; null !== d; ) {
          var e = d.queue;
          null !== e && (e.pending = null);
          d = d.next;
        }
        Ih = false;
      }
      Hh = 0;
      O = N = M = null;
      Jh = false;
      Kh = 0;
      nk.current = null;
      if (null === c || null === c.return) {
        T = 1;
        pk = b;
        Y = null;
        break;
      }
      a: {
        var f2 = a, g = c.return, h = c, k2 = b;
        b = Z;
        h.flags |= 32768;
        if (null !== k2 && "object" === typeof k2 && "function" === typeof k2.then) {
          var l2 = k2, m2 = h, q2 = m2.tag;
          if (0 === (m2.mode & 1) && (0 === q2 || 11 === q2 || 15 === q2)) {
            var r2 = m2.alternate;
            r2 ? (m2.updateQueue = r2.updateQueue, m2.memoizedState = r2.memoizedState, m2.lanes = r2.lanes) : (m2.updateQueue = null, m2.memoizedState = null);
          }
          var y2 = Ui(g);
          if (null !== y2) {
            y2.flags &= -257;
            Vi(y2, g, h, f2, b);
            y2.mode & 1 && Si(f2, l2, b);
            b = y2;
            k2 = l2;
            var n2 = b.updateQueue;
            if (null === n2) {
              var t2 = /* @__PURE__ */ new Set();
              t2.add(k2);
              b.updateQueue = t2;
            } else n2.add(k2);
            break a;
          } else {
            if (0 === (b & 1)) {
              Si(f2, l2, b);
              tj();
              break a;
            }
            k2 = Error(p(426));
          }
        } else if (I && h.mode & 1) {
          var J2 = Ui(g);
          if (null !== J2) {
            0 === (J2.flags & 65536) && (J2.flags |= 256);
            Vi(J2, g, h, f2, b);
            Jg(Ji(k2, h));
            break a;
          }
        }
        f2 = k2 = Ji(k2, h);
        4 !== T && (T = 2);
        null === sk ? sk = [f2] : sk.push(f2);
        f2 = g;
        do {
          switch (f2.tag) {
            case 3:
              f2.flags |= 65536;
              b &= -b;
              f2.lanes |= b;
              var x = Ni(f2, k2, b);
              ph(f2, x);
              break a;
            case 1:
              h = k2;
              var w2 = f2.type, u2 = f2.stateNode;
              if (0 === (f2.flags & 128) && ("function" === typeof w2.getDerivedStateFromError || null !== u2 && "function" === typeof u2.componentDidCatch && (null === Ri || !Ri.has(u2)))) {
                f2.flags |= 65536;
                b &= -b;
                f2.lanes |= b;
                var F2 = Qi(f2, h, b);
                ph(f2, F2);
                break a;
              }
          }
          f2 = f2.return;
        } while (null !== f2);
      }
      Sk(c);
    } catch (na) {
      b = na;
      Y === c && null !== c && (Y = c = c.return);
      continue;
    }
    break;
  } while (1);
}
function Jk() {
  var a = mk.current;
  mk.current = Rh;
  return null === a ? Rh : a;
}
function tj() {
  if (0 === T || 3 === T || 2 === T) T = 4;
  null === Q || 0 === (rh & 268435455) && 0 === (qk & 268435455) || Ck(Q, Z);
}
function Ik(a, b) {
  var c = K;
  K |= 2;
  var d = Jk();
  if (Q !== a || Z !== b) uk = null, Kk(a, b);
  do
    try {
      Tk();
      break;
    } catch (e) {
      Mk(a, e);
    }
  while (1);
  $g();
  K = c;
  mk.current = d;
  if (null !== Y) throw Error(p(261));
  Q = null;
  Z = 0;
  return T;
}
function Tk() {
  for (; null !== Y; ) Uk(Y);
}
function Lk() {
  for (; null !== Y && !cc(); ) Uk(Y);
}
function Uk(a) {
  var b = Vk(a.alternate, a, fj);
  a.memoizedProps = a.pendingProps;
  null === b ? Sk(a) : Y = b;
  nk.current = null;
}
function Sk(a) {
  var b = a;
  do {
    var c = b.alternate;
    a = b.return;
    if (0 === (b.flags & 32768)) {
      if (c = Ej(c, b, fj), null !== c) {
        Y = c;
        return;
      }
    } else {
      c = Ij(c, b);
      if (null !== c) {
        c.flags &= 32767;
        Y = c;
        return;
      }
      if (null !== a) a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null;
      else {
        T = 6;
        Y = null;
        return;
      }
    }
    b = b.sibling;
    if (null !== b) {
      Y = b;
      return;
    }
    Y = b = a;
  } while (null !== b);
  0 === T && (T = 5);
}
function Pk(a, b, c) {
  var d = C, e = ok.transition;
  try {
    ok.transition = null, C = 1, Wk(a, b, c, d);
  } finally {
    ok.transition = e, C = d;
  }
  return null;
}
function Wk(a, b, c, d) {
  do
    Hk();
  while (null !== wk);
  if (0 !== (K & 6)) throw Error(p(327));
  c = a.finishedWork;
  var e = a.finishedLanes;
  if (null === c) return null;
  a.finishedWork = null;
  a.finishedLanes = 0;
  if (c === a.current) throw Error(p(177));
  a.callbackNode = null;
  a.callbackPriority = 0;
  var f2 = c.lanes | c.childLanes;
  Bc(a, f2);
  a === Q && (Y = Q = null, Z = 0);
  0 === (c.subtreeFlags & 2064) && 0 === (c.flags & 2064) || vk || (vk = true, Fk(hc, function() {
    Hk();
    return null;
  }));
  f2 = 0 !== (c.flags & 15990);
  if (0 !== (c.subtreeFlags & 15990) || f2) {
    f2 = ok.transition;
    ok.transition = null;
    var g = C;
    C = 1;
    var h = K;
    K |= 4;
    nk.current = null;
    Oj(a, c);
    dk(c, a);
    Oe(Df);
    dd = !!Cf;
    Df = Cf = null;
    a.current = c;
    hk(c);
    dc();
    K = h;
    C = g;
    ok.transition = f2;
  } else a.current = c;
  vk && (vk = false, wk = a, xk = e);
  f2 = a.pendingLanes;
  0 === f2 && (Ri = null);
  mc(c.stateNode);
  Dk(a, B());
  if (null !== b) for (d = a.onRecoverableError, c = 0; c < b.length; c++) e = b[c], d(e.value, { componentStack: e.stack, digest: e.digest });
  if (Oi) throw Oi = false, a = Pi, Pi = null, a;
  0 !== (xk & 1) && 0 !== a.tag && Hk();
  f2 = a.pendingLanes;
  0 !== (f2 & 1) ? a === zk ? yk++ : (yk = 0, zk = a) : yk = 0;
  jg();
  return null;
}
function Hk() {
  if (null !== wk) {
    var a = Dc(xk), b = ok.transition, c = C;
    try {
      ok.transition = null;
      C = 16 > a ? 16 : a;
      if (null === wk) var d = false;
      else {
        a = wk;
        wk = null;
        xk = 0;
        if (0 !== (K & 6)) throw Error(p(331));
        var e = K;
        K |= 4;
        for (V = a.current; null !== V; ) {
          var f2 = V, g = f2.child;
          if (0 !== (V.flags & 16)) {
            var h = f2.deletions;
            if (null !== h) {
              for (var k2 = 0; k2 < h.length; k2++) {
                var l2 = h[k2];
                for (V = l2; null !== V; ) {
                  var m2 = V;
                  switch (m2.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Pj(8, m2, f2);
                  }
                  var q2 = m2.child;
                  if (null !== q2) q2.return = m2, V = q2;
                  else for (; null !== V; ) {
                    m2 = V;
                    var r2 = m2.sibling, y2 = m2.return;
                    Sj(m2);
                    if (m2 === l2) {
                      V = null;
                      break;
                    }
                    if (null !== r2) {
                      r2.return = y2;
                      V = r2;
                      break;
                    }
                    V = y2;
                  }
                }
              }
              var n2 = f2.alternate;
              if (null !== n2) {
                var t2 = n2.child;
                if (null !== t2) {
                  n2.child = null;
                  do {
                    var J2 = t2.sibling;
                    t2.sibling = null;
                    t2 = J2;
                  } while (null !== t2);
                }
              }
              V = f2;
            }
          }
          if (0 !== (f2.subtreeFlags & 2064) && null !== g) g.return = f2, V = g;
          else b: for (; null !== V; ) {
            f2 = V;
            if (0 !== (f2.flags & 2048)) switch (f2.tag) {
              case 0:
              case 11:
              case 15:
                Pj(9, f2, f2.return);
            }
            var x = f2.sibling;
            if (null !== x) {
              x.return = f2.return;
              V = x;
              break b;
            }
            V = f2.return;
          }
        }
        var w2 = a.current;
        for (V = w2; null !== V; ) {
          g = V;
          var u2 = g.child;
          if (0 !== (g.subtreeFlags & 2064) && null !== u2) u2.return = g, V = u2;
          else b: for (g = w2; null !== V; ) {
            h = V;
            if (0 !== (h.flags & 2048)) try {
              switch (h.tag) {
                case 0:
                case 11:
                case 15:
                  Qj(9, h);
              }
            } catch (na) {
              W(h, h.return, na);
            }
            if (h === g) {
              V = null;
              break b;
            }
            var F2 = h.sibling;
            if (null !== F2) {
              F2.return = h.return;
              V = F2;
              break b;
            }
            V = h.return;
          }
        }
        K = e;
        jg();
        if (lc$1 && "function" === typeof lc$1.onPostCommitFiberRoot) try {
          lc$1.onPostCommitFiberRoot(kc, a);
        } catch (na) {
        }
        d = true;
      }
      return d;
    } finally {
      C = c, ok.transition = b;
    }
  }
  return false;
}
function Xk(a, b, c) {
  b = Ji(c, b);
  b = Ni(a, b, 1);
  a = nh(a, b, 1);
  b = R();
  null !== a && (Ac(a, 1, b), Dk(a, b));
}
function W(a, b, c) {
  if (3 === a.tag) Xk(a, a, c);
  else for (; null !== b; ) {
    if (3 === b.tag) {
      Xk(b, a, c);
      break;
    } else if (1 === b.tag) {
      var d = b.stateNode;
      if ("function" === typeof b.type.getDerivedStateFromError || "function" === typeof d.componentDidCatch && (null === Ri || !Ri.has(d))) {
        a = Ji(c, a);
        a = Qi(b, a, 1);
        b = nh(b, a, 1);
        a = R();
        null !== b && (Ac(b, 1, a), Dk(b, a));
        break;
      }
    }
    b = b.return;
  }
}
function Ti(a, b, c) {
  var d = a.pingCache;
  null !== d && d.delete(b);
  b = R();
  a.pingedLanes |= a.suspendedLanes & c;
  Q === a && (Z & c) === c && (4 === T || 3 === T && (Z & 130023424) === Z && 500 > B() - fk ? Kk(a, 0) : rk |= c);
  Dk(a, b);
}
function Yk(a, b) {
  0 === b && (0 === (a.mode & 1) ? b = 1 : (b = sc, sc <<= 1, 0 === (sc & 130023424) && (sc = 4194304)));
  var c = R();
  a = ih(a, b);
  null !== a && (Ac(a, b, c), Dk(a, c));
}
function uj(a) {
  var b = a.memoizedState, c = 0;
  null !== b && (c = b.retryLane);
  Yk(a, c);
}
function bk(a, b) {
  var c = 0;
  switch (a.tag) {
    case 13:
      var d = a.stateNode;
      var e = a.memoizedState;
      null !== e && (c = e.retryLane);
      break;
    case 19:
      d = a.stateNode;
      break;
    default:
      throw Error(p(314));
  }
  null !== d && d.delete(b);
  Yk(a, c);
}
var Vk;
Vk = function(a, b, c) {
  if (null !== a) if (a.memoizedProps !== b.pendingProps || Wf.current) dh = true;
  else {
    if (0 === (a.lanes & c) && 0 === (b.flags & 128)) return dh = false, yj(a, b, c);
    dh = 0 !== (a.flags & 131072) ? true : false;
  }
  else dh = false, I && 0 !== (b.flags & 1048576) && ug(b, ng, b.index);
  b.lanes = 0;
  switch (b.tag) {
    case 2:
      var d = b.type;
      ij(a, b);
      a = b.pendingProps;
      var e = Yf(b, H.current);
      ch(b, c);
      e = Nh(null, b, d, a, e, c);
      var f2 = Sh();
      b.flags |= 1;
      "object" === typeof e && null !== e && "function" === typeof e.render && void 0 === e.$$typeof ? (b.tag = 1, b.memoizedState = null, b.updateQueue = null, Zf(d) ? (f2 = true, cg(b)) : f2 = false, b.memoizedState = null !== e.state && void 0 !== e.state ? e.state : null, kh(b), e.updater = Ei, b.stateNode = e, e._reactInternals = b, Ii(b, d, a, c), b = jj(null, b, d, true, f2, c)) : (b.tag = 0, I && f2 && vg(b), Xi(null, b, e, c), b = b.child);
      return b;
    case 16:
      d = b.elementType;
      a: {
        ij(a, b);
        a = b.pendingProps;
        e = d._init;
        d = e(d._payload);
        b.type = d;
        e = b.tag = Zk(d);
        a = Ci(d, a);
        switch (e) {
          case 0:
            b = cj(null, b, d, a, c);
            break a;
          case 1:
            b = hj(null, b, d, a, c);
            break a;
          case 11:
            b = Yi(null, b, d, a, c);
            break a;
          case 14:
            b = $i(null, b, d, Ci(d.type, a), c);
            break a;
        }
        throw Error(p(
          306,
          d,
          ""
        ));
      }
      return b;
    case 0:
      return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), cj(a, b, d, e, c);
    case 1:
      return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), hj(a, b, d, e, c);
    case 3:
      a: {
        kj(b);
        if (null === a) throw Error(p(387));
        d = b.pendingProps;
        f2 = b.memoizedState;
        e = f2.element;
        lh(a, b);
        qh(b, d, null, c);
        var g = b.memoizedState;
        d = g.element;
        if (f2.isDehydrated) if (f2 = { element: d, isDehydrated: false, cache: g.cache, pendingSuspenseBoundaries: g.pendingSuspenseBoundaries, transitions: g.transitions }, b.updateQueue.baseState = f2, b.memoizedState = f2, b.flags & 256) {
          e = Ji(Error(p(423)), b);
          b = lj(a, b, d, c, e);
          break a;
        } else if (d !== e) {
          e = Ji(Error(p(424)), b);
          b = lj(a, b, d, c, e);
          break a;
        } else for (yg = Lf(b.stateNode.containerInfo.firstChild), xg = b, I = true, zg = null, c = Vg(b, null, d, c), b.child = c; c; ) c.flags = c.flags & -3 | 4096, c = c.sibling;
        else {
          Ig();
          if (d === e) {
            b = Zi(a, b, c);
            break a;
          }
          Xi(a, b, d, c);
        }
        b = b.child;
      }
      return b;
    case 5:
      return Ah(b), null === a && Eg(b), d = b.type, e = b.pendingProps, f2 = null !== a ? a.memoizedProps : null, g = e.children, Ef(d, e) ? g = null : null !== f2 && Ef(d, f2) && (b.flags |= 32), gj(a, b), Xi(a, b, g, c), b.child;
    case 6:
      return null === a && Eg(b), null;
    case 13:
      return oj(a, b, c);
    case 4:
      return yh(b, b.stateNode.containerInfo), d = b.pendingProps, null === a ? b.child = Ug(b, null, d, c) : Xi(a, b, d, c), b.child;
    case 11:
      return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), Yi(a, b, d, e, c);
    case 7:
      return Xi(a, b, b.pendingProps, c), b.child;
    case 8:
      return Xi(a, b, b.pendingProps.children, c), b.child;
    case 12:
      return Xi(a, b, b.pendingProps.children, c), b.child;
    case 10:
      a: {
        d = b.type._context;
        e = b.pendingProps;
        f2 = b.memoizedProps;
        g = e.value;
        G(Wg, d._currentValue);
        d._currentValue = g;
        if (null !== f2) if (He(f2.value, g)) {
          if (f2.children === e.children && !Wf.current) {
            b = Zi(a, b, c);
            break a;
          }
        } else for (f2 = b.child, null !== f2 && (f2.return = b); null !== f2; ) {
          var h = f2.dependencies;
          if (null !== h) {
            g = f2.child;
            for (var k2 = h.firstContext; null !== k2; ) {
              if (k2.context === d) {
                if (1 === f2.tag) {
                  k2 = mh(-1, c & -c);
                  k2.tag = 2;
                  var l2 = f2.updateQueue;
                  if (null !== l2) {
                    l2 = l2.shared;
                    var m2 = l2.pending;
                    null === m2 ? k2.next = k2 : (k2.next = m2.next, m2.next = k2);
                    l2.pending = k2;
                  }
                }
                f2.lanes |= c;
                k2 = f2.alternate;
                null !== k2 && (k2.lanes |= c);
                bh(
                  f2.return,
                  c,
                  b
                );
                h.lanes |= c;
                break;
              }
              k2 = k2.next;
            }
          } else if (10 === f2.tag) g = f2.type === b.type ? null : f2.child;
          else if (18 === f2.tag) {
            g = f2.return;
            if (null === g) throw Error(p(341));
            g.lanes |= c;
            h = g.alternate;
            null !== h && (h.lanes |= c);
            bh(g, c, b);
            g = f2.sibling;
          } else g = f2.child;
          if (null !== g) g.return = f2;
          else for (g = f2; null !== g; ) {
            if (g === b) {
              g = null;
              break;
            }
            f2 = g.sibling;
            if (null !== f2) {
              f2.return = g.return;
              g = f2;
              break;
            }
            g = g.return;
          }
          f2 = g;
        }
        Xi(a, b, e.children, c);
        b = b.child;
      }
      return b;
    case 9:
      return e = b.type, d = b.pendingProps.children, ch(b, c), e = eh(e), d = d(e), b.flags |= 1, Xi(a, b, d, c), b.child;
    case 14:
      return d = b.type, e = Ci(d, b.pendingProps), e = Ci(d.type, e), $i(a, b, d, e, c);
    case 15:
      return bj(a, b, b.type, b.pendingProps, c);
    case 17:
      return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), ij(a, b), b.tag = 1, Zf(d) ? (a = true, cg(b)) : a = false, ch(b, c), Gi(b, d, e), Ii(b, d, e, c), jj(null, b, d, true, a, c);
    case 19:
      return xj(a, b, c);
    case 22:
      return dj(a, b, c);
  }
  throw Error(p(156, b.tag));
};
function Fk(a, b) {
  return ac(a, b);
}
function $k(a, b, c, d) {
  this.tag = a;
  this.key = c;
  this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null;
  this.index = 0;
  this.ref = null;
  this.pendingProps = b;
  this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null;
  this.mode = d;
  this.subtreeFlags = this.flags = 0;
  this.deletions = null;
  this.childLanes = this.lanes = 0;
  this.alternate = null;
}
function Bg(a, b, c, d) {
  return new $k(a, b, c, d);
}
function aj(a) {
  a = a.prototype;
  return !(!a || !a.isReactComponent);
}
function Zk(a) {
  if ("function" === typeof a) return aj(a) ? 1 : 0;
  if (void 0 !== a && null !== a) {
    a = a.$$typeof;
    if (a === Da) return 11;
    if (a === Ga) return 14;
  }
  return 2;
}
function Pg(a, b) {
  var c = a.alternate;
  null === c ? (c = Bg(a.tag, b, a.key, a.mode), c.elementType = a.elementType, c.type = a.type, c.stateNode = a.stateNode, c.alternate = a, a.alternate = c) : (c.pendingProps = b, c.type = a.type, c.flags = 0, c.subtreeFlags = 0, c.deletions = null);
  c.flags = a.flags & 14680064;
  c.childLanes = a.childLanes;
  c.lanes = a.lanes;
  c.child = a.child;
  c.memoizedProps = a.memoizedProps;
  c.memoizedState = a.memoizedState;
  c.updateQueue = a.updateQueue;
  b = a.dependencies;
  c.dependencies = null === b ? null : { lanes: b.lanes, firstContext: b.firstContext };
  c.sibling = a.sibling;
  c.index = a.index;
  c.ref = a.ref;
  return c;
}
function Rg(a, b, c, d, e, f2) {
  var g = 2;
  d = a;
  if ("function" === typeof a) aj(a) && (g = 1);
  else if ("string" === typeof a) g = 5;
  else a: switch (a) {
    case ya:
      return Tg(c.children, e, f2, b);
    case za:
      g = 8;
      e |= 8;
      break;
    case Aa:
      return a = Bg(12, c, b, e | 2), a.elementType = Aa, a.lanes = f2, a;
    case Ea:
      return a = Bg(13, c, b, e), a.elementType = Ea, a.lanes = f2, a;
    case Fa:
      return a = Bg(19, c, b, e), a.elementType = Fa, a.lanes = f2, a;
    case Ia:
      return pj(c, e, f2, b);
    default:
      if ("object" === typeof a && null !== a) switch (a.$$typeof) {
        case Ba:
          g = 10;
          break a;
        case Ca:
          g = 9;
          break a;
        case Da:
          g = 11;
          break a;
        case Ga:
          g = 14;
          break a;
        case Ha:
          g = 16;
          d = null;
          break a;
      }
      throw Error(p(130, null == a ? a : typeof a, ""));
  }
  b = Bg(g, c, b, e);
  b.elementType = a;
  b.type = d;
  b.lanes = f2;
  return b;
}
function Tg(a, b, c, d) {
  a = Bg(7, a, d, b);
  a.lanes = c;
  return a;
}
function pj(a, b, c, d) {
  a = Bg(22, a, d, b);
  a.elementType = Ia;
  a.lanes = c;
  a.stateNode = { isHidden: false };
  return a;
}
function Qg(a, b, c) {
  a = Bg(6, a, null, b);
  a.lanes = c;
  return a;
}
function Sg(a, b, c) {
  b = Bg(4, null !== a.children ? a.children : [], a.key, b);
  b.lanes = c;
  b.stateNode = { containerInfo: a.containerInfo, pendingChildren: null, implementation: a.implementation };
  return b;
}
function al(a, b, c, d, e) {
  this.tag = b;
  this.containerInfo = a;
  this.finishedWork = this.pingCache = this.current = this.pendingChildren = null;
  this.timeoutHandle = -1;
  this.callbackNode = this.pendingContext = this.context = null;
  this.callbackPriority = 0;
  this.eventTimes = zc(0);
  this.expirationTimes = zc(-1);
  this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0;
  this.entanglements = zc(0);
  this.identifierPrefix = d;
  this.onRecoverableError = e;
  this.mutableSourceEagerHydrationData = null;
}
function bl(a, b, c, d, e, f2, g, h, k2) {
  a = new al(a, b, c, h, k2);
  1 === b ? (b = 1, true === f2 && (b |= 8)) : b = 0;
  f2 = Bg(3, null, null, b);
  a.current = f2;
  f2.stateNode = a;
  f2.memoizedState = { element: d, isDehydrated: c, cache: null, transitions: null, pendingSuspenseBoundaries: null };
  kh(f2);
  return a;
}
function cl(a, b, c) {
  var d = 3 < arguments.length && void 0 !== arguments[3] ? arguments[3] : null;
  return { $$typeof: wa, key: null == d ? null : "" + d, children: a, containerInfo: b, implementation: c };
}
function dl(a) {
  if (!a) return Vf;
  a = a._reactInternals;
  a: {
    if (Vb(a) !== a || 1 !== a.tag) throw Error(p(170));
    var b = a;
    do {
      switch (b.tag) {
        case 3:
          b = b.stateNode.context;
          break a;
        case 1:
          if (Zf(b.type)) {
            b = b.stateNode.__reactInternalMemoizedMergedChildContext;
            break a;
          }
      }
      b = b.return;
    } while (null !== b);
    throw Error(p(171));
  }
  if (1 === a.tag) {
    var c = a.type;
    if (Zf(c)) return bg(a, c, b);
  }
  return b;
}
function el(a, b, c, d, e, f2, g, h, k2) {
  a = bl(c, d, true, a, e, f2, g, h, k2);
  a.context = dl(null);
  c = a.current;
  d = R();
  e = yi(c);
  f2 = mh(d, e);
  f2.callback = void 0 !== b && null !== b ? b : null;
  nh(c, f2, e);
  a.current.lanes = e;
  Ac(a, e, d);
  Dk(a, d);
  return a;
}
function fl$1(a, b, c, d) {
  var e = b.current, f2 = R(), g = yi(e);
  c = dl(c);
  null === b.context ? b.context = c : b.pendingContext = c;
  b = mh(f2, g);
  b.payload = { element: a };
  d = void 0 === d ? null : d;
  null !== d && (b.callback = d);
  a = nh(e, b, g);
  null !== a && (gi(a, e, g, f2), oh(a, e, g));
  return g;
}
function gl(a) {
  a = a.current;
  if (!a.child) return null;
  switch (a.child.tag) {
    case 5:
      return a.child.stateNode;
    default:
      return a.child.stateNode;
  }
}
function hl(a, b) {
  a = a.memoizedState;
  if (null !== a && null !== a.dehydrated) {
    var c = a.retryLane;
    a.retryLane = 0 !== c && c < b ? c : b;
  }
}
function il(a, b) {
  hl(a, b);
  (a = a.alternate) && hl(a, b);
}
function jl() {
  return null;
}
var kl = "function" === typeof reportError ? reportError : function(a) {
  console.error(a);
};
function ll(a) {
  this._internalRoot = a;
}
ml.prototype.render = ll.prototype.render = function(a) {
  var b = this._internalRoot;
  if (null === b) throw Error(p(409));
  fl$1(a, b, null, null);
};
ml.prototype.unmount = ll.prototype.unmount = function() {
  var a = this._internalRoot;
  if (null !== a) {
    this._internalRoot = null;
    var b = a.containerInfo;
    Rk(function() {
      fl$1(null, a, null, null);
    });
    b[uf] = null;
  }
};
function ml(a) {
  this._internalRoot = a;
}
ml.prototype.unstable_scheduleHydration = function(a) {
  if (a) {
    var b = Hc();
    a = { blockedOn: null, target: a, priority: b };
    for (var c = 0; c < Qc.length && 0 !== b && b < Qc[c].priority; c++) ;
    Qc.splice(c, 0, a);
    0 === c && Vc(a);
  }
};
function nl(a) {
  return !(!a || 1 !== a.nodeType && 9 !== a.nodeType && 11 !== a.nodeType);
}
function ol(a) {
  return !(!a || 1 !== a.nodeType && 9 !== a.nodeType && 11 !== a.nodeType && (8 !== a.nodeType || " react-mount-point-unstable " !== a.nodeValue));
}
function pl() {
}
function ql(a, b, c, d, e) {
  if (e) {
    if ("function" === typeof d) {
      var f2 = d;
      d = function() {
        var a2 = gl(g);
        f2.call(a2);
      };
    }
    var g = el(b, d, a, 0, null, false, false, "", pl);
    a._reactRootContainer = g;
    a[uf] = g.current;
    sf(8 === a.nodeType ? a.parentNode : a);
    Rk();
    return g;
  }
  for (; e = a.lastChild; ) a.removeChild(e);
  if ("function" === typeof d) {
    var h = d;
    d = function() {
      var a2 = gl(k2);
      h.call(a2);
    };
  }
  var k2 = bl(a, 0, false, null, null, false, false, "", pl);
  a._reactRootContainer = k2;
  a[uf] = k2.current;
  sf(8 === a.nodeType ? a.parentNode : a);
  Rk(function() {
    fl$1(b, k2, c, d);
  });
  return k2;
}
function rl(a, b, c, d, e) {
  var f2 = c._reactRootContainer;
  if (f2) {
    var g = f2;
    if ("function" === typeof e) {
      var h = e;
      e = function() {
        var a2 = gl(g);
        h.call(a2);
      };
    }
    fl$1(b, g, a, e);
  } else g = ql(c, b, a, e, d);
  return gl(g);
}
Ec = function(a) {
  switch (a.tag) {
    case 3:
      var b = a.stateNode;
      if (b.current.memoizedState.isDehydrated) {
        var c = tc(b.pendingLanes);
        0 !== c && (Cc(b, c | 1), Dk(b, B()), 0 === (K & 6) && (Gj = B() + 500, jg()));
      }
      break;
    case 13:
      Rk(function() {
        var b3 = ih(a, 1);
        if (null !== b3) {
          var c2 = R();
          gi(b3, a, 1, c2);
        }
      }), il(a, 1);
  }
};
Fc = function(a) {
  if (13 === a.tag) {
    var b = ih(a, 134217728);
    if (null !== b) {
      var c = R();
      gi(b, a, 134217728, c);
    }
    il(a, 134217728);
  }
};
Gc = function(a) {
  if (13 === a.tag) {
    var b = yi(a), c = ih(a, b);
    if (null !== c) {
      var d = R();
      gi(c, a, b, d);
    }
    il(a, b);
  }
};
Hc = function() {
  return C;
};
Ic = function(a, b) {
  var c = C;
  try {
    return C = a, b();
  } finally {
    C = c;
  }
};
yb = function(a, b, c) {
  switch (b) {
    case "input":
      bb(a, c);
      b = c.name;
      if ("radio" === c.type && null != b) {
        for (c = a; c.parentNode; ) c = c.parentNode;
        c = c.querySelectorAll("input[name=" + JSON.stringify("" + b) + '][type="radio"]');
        for (b = 0; b < c.length; b++) {
          var d = c[b];
          if (d !== a && d.form === a.form) {
            var e = Db(d);
            if (!e) throw Error(p(90));
            Wa(d);
            bb(d, e);
          }
        }
      }
      break;
    case "textarea":
      ib(a, c);
      break;
    case "select":
      b = c.value, null != b && fb(a, !!c.multiple, b, false);
  }
};
Gb = Qk;
Hb = Rk;
var sl = { usingClientEntryPoint: false, Events: [Cb, ue, Db, Eb, Fb, Qk] }, tl = { findFiberByHostInstance: Wc, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" };
var ul = { bundleType: tl.bundleType, version: tl.version, rendererPackageName: tl.rendererPackageName, rendererConfig: tl.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: ua.ReactCurrentDispatcher, findHostInstanceByFiber: function(a) {
  a = Zb(a);
  return null === a ? null : a.stateNode;
}, findFiberByHostInstance: tl.findFiberByHostInstance || jl, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
if ("undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__) {
  var vl = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!vl.isDisabled && vl.supportsFiber) try {
    kc = vl.inject(ul), lc$1 = vl;
  } catch (a) {
  }
}
reactDom_production_min.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = sl;
reactDom_production_min.createPortal = function(a, b) {
  var c = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : null;
  if (!nl(b)) throw Error(p(200));
  return cl(a, b, null, c);
};
reactDom_production_min.createRoot = function(a, b) {
  if (!nl(a)) throw Error(p(299));
  var c = false, d = "", e = kl;
  null !== b && void 0 !== b && (true === b.unstable_strictMode && (c = true), void 0 !== b.identifierPrefix && (d = b.identifierPrefix), void 0 !== b.onRecoverableError && (e = b.onRecoverableError));
  b = bl(a, 1, false, null, null, c, false, d, e);
  a[uf] = b.current;
  sf(8 === a.nodeType ? a.parentNode : a);
  return new ll(b);
};
reactDom_production_min.findDOMNode = function(a) {
  if (null == a) return null;
  if (1 === a.nodeType) return a;
  var b = a._reactInternals;
  if (void 0 === b) {
    if ("function" === typeof a.render) throw Error(p(188));
    a = Object.keys(a).join(",");
    throw Error(p(268, a));
  }
  a = Zb(b);
  a = null === a ? null : a.stateNode;
  return a;
};
reactDom_production_min.flushSync = function(a) {
  return Rk(a);
};
reactDom_production_min.hydrate = function(a, b, c) {
  if (!ol(b)) throw Error(p(200));
  return rl(null, a, b, true, c);
};
reactDom_production_min.hydrateRoot = function(a, b, c) {
  if (!nl(a)) throw Error(p(405));
  var d = null != c && c.hydratedSources || null, e = false, f2 = "", g = kl;
  null !== c && void 0 !== c && (true === c.unstable_strictMode && (e = true), void 0 !== c.identifierPrefix && (f2 = c.identifierPrefix), void 0 !== c.onRecoverableError && (g = c.onRecoverableError));
  b = el(b, null, a, 1, null != c ? c : null, e, false, f2, g);
  a[uf] = b.current;
  sf(a);
  if (d) for (a = 0; a < d.length; a++) c = d[a], e = c._getVersion, e = e(c._source), null == b.mutableSourceEagerHydrationData ? b.mutableSourceEagerHydrationData = [c, e] : b.mutableSourceEagerHydrationData.push(
    c,
    e
  );
  return new ml(b);
};
reactDom_production_min.render = function(a, b, c) {
  if (!ol(b)) throw Error(p(200));
  return rl(null, a, b, false, c);
};
reactDom_production_min.unmountComponentAtNode = function(a) {
  if (!ol(a)) throw Error(p(40));
  return a._reactRootContainer ? (Rk(function() {
    rl(null, null, a, false, function() {
      a._reactRootContainer = null;
      a[uf] = null;
    });
  }), true) : false;
};
reactDom_production_min.unstable_batchedUpdates = Qk;
reactDom_production_min.unstable_renderSubtreeIntoContainer = function(a, b, c, d) {
  if (!ol(c)) throw Error(p(200));
  if (null == a || void 0 === a._reactInternals) throw Error(p(38));
  return rl(a, b, c, false, d);
};
reactDom_production_min.version = "18.3.1-next-f1338f8080-20240426";
function checkDCE() {
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ === "undefined" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function") {
    return;
  }
  try {
    __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(checkDCE);
  } catch (err2) {
    console.error(err2);
  }
}
{
  checkDCE();
  reactDom.exports = reactDom_production_min;
}
var reactDomExports = reactDom.exports;
const index = /* @__PURE__ */ getDefaultExportFromCjs(reactDomExports);
const ReactDOM = /* @__PURE__ */ _mergeNamespaces({
  __proto__: null,
  default: index
}, [reactDomExports]);
var hydrateRoot;
var createRoot;
var m = reactDomExports;
{
  createRoot = client.createRoot = m.createRoot;
  hydrateRoot = client.hydrateRoot = m.hydrateRoot;
}
const scriptRel = function detectScriptRel() {
  const relList = typeof document !== "undefined" && document.createElement("link").relList;
  return relList && relList.supports && relList.supports("modulepreload") ? "modulepreload" : "preload";
}();
const assetsURL = function(dep, importerUrl) {
  return new URL(dep, importerUrl).href;
};
const seen = {};
const __vitePreload = function preload(baseModule, deps, importerUrl) {
  let promise = Promise.resolve();
  if (deps && deps.length > 0) {
    const links = document.getElementsByTagName("link");
    const cspNonceMeta = document.querySelector(
      "meta[property=csp-nonce]"
    );
    const cspNonce = cspNonceMeta?.nonce || cspNonceMeta?.getAttribute("nonce");
    promise = Promise.allSettled(
      deps.map((dep) => {
        dep = assetsURL(dep, importerUrl);
        if (dep in seen) return;
        seen[dep] = true;
        const isCss = dep.endsWith(".css");
        const cssSelector = isCss ? '[rel="stylesheet"]' : "";
        const isBaseRelative = !!importerUrl;
        if (isBaseRelative) {
          for (let i = links.length - 1; i >= 0; i--) {
            const link2 = links[i];
            if (link2.href === dep && (!isCss || link2.rel === "stylesheet")) {
              return;
            }
          }
        } else if (document.querySelector(`link[href="${dep}"]${cssSelector}`)) {
          return;
        }
        const link = document.createElement("link");
        link.rel = isCss ? "stylesheet" : scriptRel;
        if (!isCss) {
          link.as = "script";
        }
        link.crossOrigin = "";
        link.href = dep;
        if (cspNonce) {
          link.setAttribute("nonce", cspNonce);
        }
        document.head.appendChild(link);
        if (isCss) {
          return new Promise((res, rej) => {
            link.addEventListener("load", res);
            link.addEventListener(
              "error",
              () => rej(new Error(`Unable to preload CSS for ${dep}`))
            );
          });
        }
      })
    );
  }
  function handlePreloadError(err2) {
    const e = new Event("vite:preloadError", {
      cancelable: true
    });
    e.payload = err2;
    window.dispatchEvent(e);
    if (!e.defaultPrevented) {
      throw err2;
    }
  }
  return promise.then((res) => {
    for (const item of res || []) {
      if (item.status !== "rejected") continue;
      handlePreloadError(item.reason);
    }
    return baseModule().catch(handlePreloadError);
  });
};
const __vite_import_meta_env__$2 = {};
const createStoreImpl = (createState) => {
  let state;
  const listeners2 = /* @__PURE__ */ new Set();
  const setState = (partial, replace) => {
    const nextState = typeof partial === "function" ? partial(state) : partial;
    if (!Object.is(nextState, state)) {
      const previousState = state;
      state = (replace != null ? replace : typeof nextState !== "object" || nextState === null) ? nextState : Object.assign({}, state, nextState);
      listeners2.forEach((listener) => listener(state, previousState));
    }
  };
  const getState = () => state;
  const getInitialState = () => initialState;
  const subscribe2 = (listener) => {
    listeners2.add(listener);
    return () => listeners2.delete(listener);
  };
  const destroy = () => {
    if ((__vite_import_meta_env__$2 ? "production" : void 0) !== "production") {
      console.warn(
        "[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected."
      );
    }
    listeners2.clear();
  };
  const api = { setState, getState, getInitialState, subscribe: subscribe2, destroy };
  const initialState = state = createState(setState, getState, api);
  return api;
};
const createStore = (createState) => createState ? createStoreImpl(createState) : createStoreImpl;
var withSelector = { exports: {} };
var withSelector_production = {};
var shim$2 = { exports: {} };
var useSyncExternalStoreShim_production = {};
/**
 * @license React
 * use-sync-external-store-shim.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var React$1 = reactExports;
function is$1(x, y2) {
  return x === y2 && (0 !== x || 1 / x === 1 / y2) || x !== x && y2 !== y2;
}
var objectIs$1 = "function" === typeof Object.is ? Object.is : is$1, useState = React$1.useState, useEffect$1 = React$1.useEffect, useLayoutEffect = React$1.useLayoutEffect, useDebugValue$2 = React$1.useDebugValue;
function useSyncExternalStore$2(subscribe2, getSnapshot) {
  var value2 = getSnapshot(), _useState = useState({ inst: { value: value2, getSnapshot } }), inst = _useState[0].inst, forceUpdate = _useState[1];
  useLayoutEffect(
    function() {
      inst.value = value2;
      inst.getSnapshot = getSnapshot;
      checkIfSnapshotChanged(inst) && forceUpdate({ inst });
    },
    [subscribe2, value2, getSnapshot]
  );
  useEffect$1(
    function() {
      checkIfSnapshotChanged(inst) && forceUpdate({ inst });
      return subscribe2(function() {
        checkIfSnapshotChanged(inst) && forceUpdate({ inst });
      });
    },
    [subscribe2]
  );
  useDebugValue$2(value2);
  return value2;
}
function checkIfSnapshotChanged(inst) {
  var latestGetSnapshot = inst.getSnapshot;
  inst = inst.value;
  try {
    var nextValue = latestGetSnapshot();
    return !objectIs$1(inst, nextValue);
  } catch (error) {
    return true;
  }
}
function useSyncExternalStore$1(subscribe2, getSnapshot) {
  return getSnapshot();
}
var shim$1 = "undefined" === typeof window || "undefined" === typeof window.document || "undefined" === typeof window.document.createElement ? useSyncExternalStore$1 : useSyncExternalStore$2;
useSyncExternalStoreShim_production.useSyncExternalStore = void 0 !== React$1.useSyncExternalStore ? React$1.useSyncExternalStore : shim$1;
{
  shim$2.exports = useSyncExternalStoreShim_production;
}
var shimExports = shim$2.exports;
/**
 * @license React
 * use-sync-external-store-shim/with-selector.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var React = reactExports, shim = shimExports;
function is(x, y2) {
  return x === y2 && (0 !== x || 1 / x === 1 / y2) || x !== x && y2 !== y2;
}
var objectIs = "function" === typeof Object.is ? Object.is : is, useSyncExternalStore = shim.useSyncExternalStore, useRef = React.useRef, useEffect = React.useEffect, useMemo = React.useMemo, useDebugValue$1 = React.useDebugValue;
withSelector_production.useSyncExternalStoreWithSelector = function(subscribe2, getSnapshot, getServerSnapshot, selector, isEqual) {
  var instRef = useRef(null);
  if (null === instRef.current) {
    var inst = { hasValue: false, value: null };
    instRef.current = inst;
  } else inst = instRef.current;
  instRef = useMemo(
    function() {
      function memoizedSelector(nextSnapshot) {
        if (!hasMemo) {
          hasMemo = true;
          memoizedSnapshot = nextSnapshot;
          nextSnapshot = selector(nextSnapshot);
          if (void 0 !== isEqual && inst.hasValue) {
            var currentSelection = inst.value;
            if (isEqual(currentSelection, nextSnapshot))
              return memoizedSelection = currentSelection;
          }
          return memoizedSelection = nextSnapshot;
        }
        currentSelection = memoizedSelection;
        if (objectIs(memoizedSnapshot, nextSnapshot)) return currentSelection;
        var nextSelection = selector(nextSnapshot);
        if (void 0 !== isEqual && isEqual(currentSelection, nextSelection))
          return memoizedSnapshot = nextSnapshot, currentSelection;
        memoizedSnapshot = nextSnapshot;
        return memoizedSelection = nextSelection;
      }
      var hasMemo = false, memoizedSnapshot, memoizedSelection, maybeGetServerSnapshot = void 0 === getServerSnapshot ? null : getServerSnapshot;
      return [
        function() {
          return memoizedSelector(getSnapshot());
        },
        null === maybeGetServerSnapshot ? void 0 : function() {
          return memoizedSelector(maybeGetServerSnapshot());
        }
      ];
    },
    [getSnapshot, getServerSnapshot, selector, isEqual]
  );
  var value2 = useSyncExternalStore(subscribe2, instRef[0], instRef[1]);
  useEffect(
    function() {
      inst.hasValue = true;
      inst.value = value2;
    },
    [value2]
  );
  useDebugValue$1(value2);
  return value2;
};
{
  withSelector.exports = withSelector_production;
}
var withSelectorExports = withSelector.exports;
const useSyncExternalStoreExports = /* @__PURE__ */ getDefaultExportFromCjs(withSelectorExports);
const __vite_import_meta_env__$1 = {};
const { useDebugValue } = React$2;
const { useSyncExternalStoreWithSelector } = useSyncExternalStoreExports;
let didWarnAboutEqualityFn = false;
const identity = (arg) => arg;
function useStore(api, selector = identity, equalityFn) {
  if ((__vite_import_meta_env__$1 ? "production" : void 0) !== "production" && equalityFn && !didWarnAboutEqualityFn) {
    console.warn(
      "[DEPRECATED] Use `createWithEqualityFn` instead of `create` or use `useStoreWithEqualityFn` instead of `useStore`. They can be imported from 'zustand/traditional'. https://github.com/pmndrs/zustand/discussions/1937"
    );
    didWarnAboutEqualityFn = true;
  }
  const slice = useSyncExternalStoreWithSelector(
    api.subscribe,
    api.getState,
    api.getServerState || api.getInitialState,
    selector,
    equalityFn
  );
  useDebugValue(slice);
  return slice;
}
const createImpl = (createState) => {
  if ((__vite_import_meta_env__$1 ? "production" : void 0) !== "production" && typeof createState !== "function") {
    console.warn(
      "[DEPRECATED] Passing a vanilla store will be unsupported in a future version. Instead use `import { useStore } from 'zustand'`."
    );
  }
  const api = typeof createState === "function" ? createStore(createState) : createState;
  const useBoundStore = (selector, equalityFn) => useStore(api, selector, equalityFn);
  Object.assign(useBoundStore, api);
  return useBoundStore;
};
const create = (createState) => createState ? createImpl(createState) : createImpl;
const __vite_import_meta_env__ = {};
function createJSONStorage(getStorage, options) {
  let storage;
  try {
    storage = getStorage();
  } catch (_e) {
    return;
  }
  const persistStorage = {
    getItem: (name) => {
      var _a2;
      const parse2 = (str2) => {
        if (str2 === null) {
          return null;
        }
        return JSON.parse(str2, void 0);
      };
      const str = (_a2 = storage.getItem(name)) != null ? _a2 : null;
      if (str instanceof Promise) {
        return str.then(parse2);
      }
      return parse2(str);
    },
    setItem: (name, newValue) => storage.setItem(
      name,
      JSON.stringify(newValue, void 0)
    ),
    removeItem: (name) => storage.removeItem(name)
  };
  return persistStorage;
}
const toThenable = (fn) => (input) => {
  try {
    const result = fn(input);
    if (result instanceof Promise) {
      return result;
    }
    return {
      then(onFulfilled) {
        return toThenable(onFulfilled)(result);
      },
      catch(_onRejected) {
        return this;
      }
    };
  } catch (e) {
    return {
      then(_onFulfilled) {
        return this;
      },
      catch(onRejected) {
        return toThenable(onRejected)(e);
      }
    };
  }
};
const oldImpl = (config, baseOptions) => (set, get, api) => {
  let options = {
    getStorage: () => localStorage,
    serialize: JSON.stringify,
    deserialize: JSON.parse,
    partialize: (state) => state,
    version: 0,
    merge: (persistedState, currentState) => ({
      ...currentState,
      ...persistedState
    }),
    ...baseOptions
  };
  let hasHydrated = false;
  const hydrationListeners = /* @__PURE__ */ new Set();
  const finishHydrationListeners = /* @__PURE__ */ new Set();
  let storage;
  try {
    storage = options.getStorage();
  } catch (_e) {
  }
  if (!storage) {
    return config(
      (...args) => {
        console.warn(
          `[zustand persist middleware] Unable to update item '${options.name}', the given storage is currently unavailable.`
        );
        set(...args);
      },
      get,
      api
    );
  }
  const thenableSerialize = toThenable(options.serialize);
  const setItem = () => {
    const state = options.partialize({ ...get() });
    let errorInSync;
    const thenable = thenableSerialize({ state, version: options.version }).then(
      (serializedValue) => storage.setItem(options.name, serializedValue)
    ).catch((e) => {
      errorInSync = e;
    });
    if (errorInSync) {
      throw errorInSync;
    }
    return thenable;
  };
  const savedSetState = api.setState;
  api.setState = (state, replace) => {
    savedSetState(state, replace);
    void setItem();
  };
  const configResult = config(
    (...args) => {
      set(...args);
      void setItem();
    },
    get,
    api
  );
  let stateFromStorage;
  const hydrate = () => {
    var _a2;
    if (!storage) return;
    hasHydrated = false;
    hydrationListeners.forEach((cb2) => cb2(get()));
    const postRehydrationCallback = ((_a2 = options.onRehydrateStorage) == null ? void 0 : _a2.call(options, get())) || void 0;
    return toThenable(storage.getItem.bind(storage))(options.name).then((storageValue) => {
      if (storageValue) {
        return options.deserialize(storageValue);
      }
    }).then((deserializedStorageValue) => {
      if (deserializedStorageValue) {
        if (typeof deserializedStorageValue.version === "number" && deserializedStorageValue.version !== options.version) {
          if (options.migrate) {
            return options.migrate(
              deserializedStorageValue.state,
              deserializedStorageValue.version
            );
          }
          console.error(
            `State loaded from storage couldn't be migrated since no migrate function was provided`
          );
        } else {
          return deserializedStorageValue.state;
        }
      }
    }).then((migratedState) => {
      var _a22;
      stateFromStorage = options.merge(
        migratedState,
        (_a22 = get()) != null ? _a22 : configResult
      );
      set(stateFromStorage, true);
      return setItem();
    }).then(() => {
      postRehydrationCallback == null ? void 0 : postRehydrationCallback(stateFromStorage, void 0);
      hasHydrated = true;
      finishHydrationListeners.forEach((cb2) => cb2(stateFromStorage));
    }).catch((e) => {
      postRehydrationCallback == null ? void 0 : postRehydrationCallback(void 0, e);
    });
  };
  api.persist = {
    setOptions: (newOptions) => {
      options = {
        ...options,
        ...newOptions
      };
      if (newOptions.getStorage) {
        storage = newOptions.getStorage();
      }
    },
    clearStorage: () => {
      storage == null ? void 0 : storage.removeItem(options.name);
    },
    getOptions: () => options,
    rehydrate: () => hydrate(),
    hasHydrated: () => hasHydrated,
    onHydrate: (cb2) => {
      hydrationListeners.add(cb2);
      return () => {
        hydrationListeners.delete(cb2);
      };
    },
    onFinishHydration: (cb2) => {
      finishHydrationListeners.add(cb2);
      return () => {
        finishHydrationListeners.delete(cb2);
      };
    }
  };
  hydrate();
  return stateFromStorage || configResult;
};
const newImpl = (config, baseOptions) => (set, get, api) => {
  let options = {
    storage: createJSONStorage(() => localStorage),
    partialize: (state) => state,
    version: 0,
    merge: (persistedState, currentState) => ({
      ...currentState,
      ...persistedState
    }),
    ...baseOptions
  };
  let hasHydrated = false;
  const hydrationListeners = /* @__PURE__ */ new Set();
  const finishHydrationListeners = /* @__PURE__ */ new Set();
  let storage = options.storage;
  if (!storage) {
    return config(
      (...args) => {
        console.warn(
          `[zustand persist middleware] Unable to update item '${options.name}', the given storage is currently unavailable.`
        );
        set(...args);
      },
      get,
      api
    );
  }
  const setItem = () => {
    const state = options.partialize({ ...get() });
    return storage.setItem(options.name, {
      state,
      version: options.version
    });
  };
  const savedSetState = api.setState;
  api.setState = (state, replace) => {
    savedSetState(state, replace);
    void setItem();
  };
  const configResult = config(
    (...args) => {
      set(...args);
      void setItem();
    },
    get,
    api
  );
  api.getInitialState = () => configResult;
  let stateFromStorage;
  const hydrate = () => {
    var _a2, _b2;
    if (!storage) return;
    hasHydrated = false;
    hydrationListeners.forEach((cb2) => {
      var _a22;
      return cb2((_a22 = get()) != null ? _a22 : configResult);
    });
    const postRehydrationCallback = ((_b2 = options.onRehydrateStorage) == null ? void 0 : _b2.call(options, (_a2 = get()) != null ? _a2 : configResult)) || void 0;
    return toThenable(storage.getItem.bind(storage))(options.name).then((deserializedStorageValue) => {
      if (deserializedStorageValue) {
        if (typeof deserializedStorageValue.version === "number" && deserializedStorageValue.version !== options.version) {
          if (options.migrate) {
            return [
              true,
              options.migrate(
                deserializedStorageValue.state,
                deserializedStorageValue.version
              )
            ];
          }
          console.error(
            `State loaded from storage couldn't be migrated since no migrate function was provided`
          );
        } else {
          return [false, deserializedStorageValue.state];
        }
      }
      return [false, void 0];
    }).then((migrationResult) => {
      var _a22;
      const [migrated, migratedState] = migrationResult;
      stateFromStorage = options.merge(
        migratedState,
        (_a22 = get()) != null ? _a22 : configResult
      );
      set(stateFromStorage, true);
      if (migrated) {
        return setItem();
      }
    }).then(() => {
      postRehydrationCallback == null ? void 0 : postRehydrationCallback(stateFromStorage, void 0);
      stateFromStorage = get();
      hasHydrated = true;
      finishHydrationListeners.forEach((cb2) => cb2(stateFromStorage));
    }).catch((e) => {
      postRehydrationCallback == null ? void 0 : postRehydrationCallback(void 0, e);
    });
  };
  api.persist = {
    setOptions: (newOptions) => {
      options = {
        ...options,
        ...newOptions
      };
      if (newOptions.storage) {
        storage = newOptions.storage;
      }
    },
    clearStorage: () => {
      storage == null ? void 0 : storage.removeItem(options.name);
    },
    getOptions: () => options,
    rehydrate: () => hydrate(),
    hasHydrated: () => hasHydrated,
    onHydrate: (cb2) => {
      hydrationListeners.add(cb2);
      return () => {
        hydrationListeners.delete(cb2);
      };
    },
    onFinishHydration: (cb2) => {
      finishHydrationListeners.add(cb2);
      return () => {
        finishHydrationListeners.delete(cb2);
      };
    }
  };
  if (!options.skipHydration) {
    hydrate();
  }
  return stateFromStorage || configResult;
};
const persistImpl = (config, baseOptions) => {
  if ("getStorage" in baseOptions || "serialize" in baseOptions || "deserialize" in baseOptions) {
    if ((__vite_import_meta_env__ ? "production" : void 0) !== "production") {
      console.warn(
        "[DEPRECATED] `getStorage`, `serialize` and `deserialize` options are deprecated. Use `storage` option instead."
      );
    }
    return oldImpl(config, baseOptions);
  }
  return newImpl(config, baseOptions);
};
const persist = persistImpl;
const COMPOSE_H_MIN = 36;
const COMPOSE_H_DEFAULT = 38;
const COMPOSE_H_MAX = 520;
const clampBonus = (v2) => Math.max(-2, Math.min(2, Math.trunc(v2) || 0));
function packWindows(windows) {
  const entries = Object.entries(windows).filter((e) => !!e[1]).sort((a, b) => a[1].z - b[1].z);
  const out = {};
  entries.forEach(([k2, w2], i) => {
    out[k2] = { ...w2, z: i + 1 };
  });
  return { windows: out, winSeq: entries.length };
}
const WINSEQ_PACK_AT = 800;
const FONT_STACKS = {
  gothic: { label: "고딕 (맑은 고딕)", stack: "'Malgun Gothic','Apple SD Gothic Neo','Segoe UI',sans-serif" },
  serif: { label: "명조 (바탕)", stack: "'Nanum Myeongjo','Batang','Noto Serif KR',serif" },
  pretendard: { label: "Pretendard", stack: "'Pretendard','Malgun Gothic',sans-serif" },
  // 나눔스퀘어/네오 — 시스템에 설치돼 있으면 사용(매우 흔한 무료 한글 폰트), 없으면 맑은 고딕으로 자동 폴백.
  // 여러 배포본의 설치 패밀리명(OTF/TTF/Variable)을 함께 적어 매칭률을 높인다.
  nanumsquare: {
    label: "나눔스퀘어",
    stack: "'NanumSquare','NanumSquareOTF','NanumSquareR','NanumSquare_ac','Malgun Gothic',sans-serif"
  },
  nanumsquareneo: {
    label: "나눔스퀘어 네오",
    stack: "'NanumSquareNeo','NanumSquareNeo-Variable','NanumSquareNeoTTF','NanumSquareNeoOTF','Malgun Gothic',sans-serif"
  },
  mono: { label: "고정폭", stack: "ui-monospace,Consolas,'D2Coding',monospace" }
};
function mkTheme(t2) {
  return {
    color: "",
    bg: "",
    text: "",
    accentText: "",
    num: "",
    check: "",
    orn: "",
    border: "",
    bar: "",
    eyebrowColor: "",
    style: "gradient",
    bgImage: "",
    tab: "",
    field: "",
    card: "",
    headTop: "",
    headBottom: "",
    tabActive: "",
    section: "",
    bgGrad: void 0,
    headGrad: void 0,
    tabGrad: void 0,
    cardGrad: void 0,
    barGrad: void 0,
    ...t2
  };
}
const DEFAULT_SHEET_THEME = mkTheme({});
const SHEET_PRESETS = [
  {
    name: "청록 골드",
    dark: true,
    theme: mkTheme({
      color: "#c89a4a",
      bg: "#112f31",
      text: "#ece3d4",
      accentText: "#d8b25a",
      num: "#e24d92",
      check: "#e24d92",
      orn: "#d8b25a",
      bar: "#e24d92",
      border: "#27514f",
      eyebrowColor: "#d8b25a",
      style: "gradient"
    })
  },
  // '먹빛 와인' — 딥 그린틸 + 와인레드 + 앤티크골드. 어두운류 → 가장 어두운 색을 배경으로.
  {
    name: "먹빛 와인",
    dark: true,
    theme: mkTheme({
      color: "#a83f44",
      bg: "#0e1c18",
      text: "#e8ddcf",
      accentText: "#c08a8e",
      num: "#b89a52",
      check: "#b89a52",
      orn: "#b89a52",
      bar: "#a83f44",
      border: "#26362e",
      eyebrowColor: "#c08a8e",
      style: "gradient"
    })
  },
  {
    name: "진녹 주황",
    dark: true,
    theme: mkTheme({
      color: "#d2603a",
      bg: "#1c2a1e",
      text: "#e7e2d1",
      accentText: "#d8a24a",
      num: "#d8704a",
      orn: "#c9a24a",
      bar: "#d2603a",
      border: "#33452f",
      eyebrowColor: "#c9a24a",
      style: "gradient"
    })
  },
  // '칠흑 레드' — 칠흑 + 블러드레드. 가장 어두운 near-black 배경.
  {
    name: "칠흑 레드",
    dark: true,
    theme: mkTheme({
      color: "#c2342e",
      bg: "#0c0c0e",
      text: "#e8e2e2",
      accentText: "#d04840",
      num: "#c2342e",
      check: "#c2342e",
      orn: "#8a2420",
      bar: "#c2342e",
      border: "#2a2222",
      eyebrowColor: "#d04840",
      style: "gradient"
    })
  },
  {
    name: "청회 주황",
    dark: true,
    theme: mkTheme({
      color: "#cf7a3c",
      bg: "#2c3742",
      text: "#ece3d2",
      accentText: "#d8884a",
      num: "#cf7a3c",
      orn: "#c6b288",
      bar: "#cf7a3c",
      border: "#3d4a56",
      eyebrowColor: "#c6b288",
      style: "gradient"
    })
  },
  {
    name: "다크 보라",
    dark: true,
    theme: mkTheme({
      color: "#a87fc8",
      bg: "#241a2e",
      text: "#ece2f2",
      accentText: "#bd92dc",
      num: "#c79ae2",
      check: "#bd92dc",
      orn: "#d6b566",
      bar: "#a87fc8",
      border: "#3a2c48",
      eyebrowColor: "#d6b566",
      style: "gradient"
    })
  },
  {
    name: "크림 주황",
    theme: mkTheme({
      color: "#d2722f",
      bg: "#ece7df",
      text: "#26303f",
      accentText: "#c45c22",
      num: "#d2722f",
      orn: "#2f4a72",
      bar: "#2f4a72",
      border: "#d6cbbb",
      eyebrowColor: "#2f4a72",
      style: "solid"
    })
  },
  // '미색 골드' — 아이보리 화이트 + 브론즈골드. 밝은류 → 흰색톤 배경.
  {
    name: "미색 골드",
    theme: mkTheme({
      color: "#a8884a",
      bg: "#fdfbf6",
      text: "#3a3228",
      accentText: "#8c7038",
      num: "#a8884a",
      orn: "#c2a868",
      bar: "#b89a58",
      border: "#e6ddc8",
      eyebrowColor: "#8c7038",
      style: "solid"
    })
  },
  {
    name: "크림 민트",
    theme: mkTheme({
      color: "#5fa08c",
      bg: "#f1eee0",
      text: "#2b3a35",
      accentText: "#4c8a76",
      num: "#c4982f",
      orn: "#c4982f",
      bar: "#76bda6",
      border: "#d6e0d0",
      eyebrowColor: "#c4982f",
      style: "solid"
    })
  },
  // '흰 분홍' — 흰 배경 + 로즈핑크.
  {
    name: "흰 분홍",
    theme: mkTheme({
      color: "#e0577f",
      bg: "#ffffff",
      text: "#2a242f",
      accentText: "#cf3a64",
      num: "#e0577f",
      orn: "#2a242f",
      bar: "#e86d90",
      border: "#ecd6d0",
      eyebrowColor: "#c2385f",
      style: "solid"
    })
  },
  // '흰 네이비' — 화이트 마블 + 스틸 네이비. 밝은류 → 흰색 배경.
  {
    name: "흰 네이비",
    theme: mkTheme({
      color: "#3e5068",
      bg: "#ffffff",
      text: "#2a3240",
      accentText: "#34465e",
      num: "#3e5068",
      orn: "#8a96a8",
      bar: "#5a6e88",
      border: "#d6dce4",
      eyebrowColor: "#5a6478",
      style: "solid"
    })
  },
  {
    name: "하늘 블루",
    theme: mkTheme({
      color: "#6f86c8",
      bg: "#eef2fb",
      text: "#2a3550",
      accentText: "#5266b0",
      num: "#6f86c8",
      orn: "#aebbe0",
      bar: "#8298d4",
      border: "#d4ddef",
      eyebrowColor: "#5266b0",
      style: "solid"
    })
  },
  // '흰 하늘색' — 화이트 + 스카이블루. 밝은류 → 흰색 배경.
  {
    name: "흰 하늘색",
    theme: mkTheme({
      color: "#4a86c8",
      bg: "#ffffff",
      text: "#2a3a52",
      accentText: "#3a72b4",
      num: "#4a86c8",
      orn: "#9cc2e8",
      bar: "#5a96d4",
      border: "#d4e4f4",
      eyebrowColor: "#5a8ec8",
      style: "solid"
    })
  },
  {
    name: "잿빛 올리브",
    theme: mkTheme({
      color: "#98a64d",
      bg: "#eceadb",
      text: "#2c3128",
      accentText: "#6d7836",
      num: "#ad8e2c",
      orn: "#ad8e2c",
      bar: "#a8b758",
      border: "#d7d5c2",
      eyebrowColor: "#6d7836",
      style: "solid"
    })
  }
];
const ACCENT_VALUES = ["indigo", "teal", "purple", "amber", "rose"];
const DICE_STYLE_VALUES = ["editorial", "medallion", "ticket", "cjk", "classic"];
function toAppearanceLock(ap) {
  return {
    theme: ap?.theme === "light" ? "light" : "dark",
    accent: ACCENT_VALUES.includes(ap?.accent) ? ap.accent : "indigo",
    uiAccent: typeof ap?.uiAccent === "string" ? ap.uiAccent : "",
    diceStyle: DICE_STYLE_VALUES.includes(ap?.diceStyle) ? ap.diceStyle : "ticket"
  };
}
const useUIStore = create()(
  persist(
    (set) => ({
      screen: "lobby",
      roomView: "map",
      windows: {},
      winSeq: 1,
      theme: "dark",
      accent: "indigo",
      themeSlots: { "1": null, "2": null, "3": null },
      uiScale: 1,
      bodyFont: "gothic",
      headingFont: "gothic",
      uiAccent: "",
      sheetColor: "",
      sheetBg: "",
      sheetText: "",
      sheetStyle: "gradient",
      sheetAccentText: "",
      sheetBar: "",
      sheetTitle: "",
      sheetNum: "",
      sheetCheck: "",
      sheetOrn: "",
      sheetBorder: "",
      sheetEyebrowColor: "",
      sheetBgImage: "",
      sheetEyebrow: "",
      diceStyle: "ticket",
      appearanceLock: null,
      chatWidth: 346,
      chatFontScale: 1,
      composeH: COMPOSE_H_DEFAULT,
      enterToSend: "auto",
      statLog: true,
      vnCastMax: 4,
      vnFontScale: 1,
      macroBarOn: false,
      mobilePane: "stage",
      rosterHidden: false,
      combatOpen: false,
      secretMode: false,
      checkBonus: 0,
      soundOn: true,
      notifSoundOn: true,
      volume: 0.3,
      sfxCustom: {},
      sfxVolume: {},
      bgmVolume: 0.3,
      bgmMuted: false,
      cardVolume: 1,
      cardMuted: false,
      nameColor: "",
      drawColor: "#ff5252",
      penWidth: 4,
      mapKeepView: true,
      chatDimParens: true,
      chatPalette: [],
      mapTextColor: "#ffffff",
      // 기본 흰 글씨(검정 외곽선은 렌더 시 고정) — 어떤 배경에서도 잘 보이게
      mapTextSize: 28,
      mapTextBold: true,
      sheetPalettePos: null,
      dockPos: null,
      rosterPos: null,
      combatPos: null,
      vnBoxRect: null,
      vnOverlayRect: null,
      choicePresets: [],
      busy: null,
      lightbox: null,
      setScreen: (screen2) => set({ screen: screen2 }),
      setRoomView: (roomView) => set({ roomView }),
      setModal: (m2) => {
        if (m2) useUIStore.getState().openWindow(m2);
      },
      openWindow: (k2) => set((s) => {
        const base = s.winSeq > WINSEQ_PACK_AT ? packWindows(s.windows) : s;
        const z2 = base.winSeq + 1;
        const existing = base.windows[k2];
        if (existing)
          return { windows: { ...base.windows, [k2]: { ...existing, z: z2, min: false } }, winSeq: z2 };
        const n2 = Object.keys(base.windows).length;
        const x = 120 + n2 % 6 * 30;
        const y2 = 84 + n2 % 6 * 30;
        return { windows: { ...base.windows, [k2]: { x, y: y2, w: 0, h: 0, z: z2, min: false } }, winSeq: z2 };
      }),
      closeWindow: (k2) => set((s) => {
        if (!s.windows[k2]) return {};
        const windows = { ...s.windows };
        delete windows[k2];
        return { windows };
      }),
      focusWindow: (k2) => set((s) => {
        if (!s.windows[k2]) return {};
        const base = s.winSeq > WINSEQ_PACK_AT ? packWindows(s.windows) : s;
        const w2 = base.windows[k2];
        if (!w2) return {};
        const z2 = base.winSeq + 1;
        return { windows: { ...base.windows, [k2]: { ...w2, z: z2 } }, winSeq: z2 };
      }),
      toggleMinWindow: (k2) => set((s) => {
        if (!s.windows[k2]) return {};
        const base = s.winSeq > WINSEQ_PACK_AT ? packWindows(s.windows) : s;
        const w2 = base.windows[k2];
        if (!w2) return {};
        const z2 = w2.min ? base.winSeq + 1 : base.winSeq;
        return { windows: { ...base.windows, [k2]: { ...w2, min: !w2.min, z: z2 } }, winSeq: z2 };
      }),
      moveWindow: (k2, x, y2) => set((s) => {
        const w2 = s.windows[k2];
        return w2 ? { windows: { ...s.windows, [k2]: { ...w2, x, y: y2 } } } : {};
      }),
      sizeWindow: (k2, width, height) => set((s) => {
        const w2 = s.windows[k2];
        return w2 ? { windows: { ...s.windows, [k2]: { ...w2, w: width, h: height } } } : {};
      }),
      setTheme: (theme) => set({ theme }),
      toggleTheme: () => set((s) => ({ theme: s.theme === "dark" ? "light" : "dark" })),
      setAccent: (accent) => set({ accent }),
      saveThemeSlot: (slot) => set((s) => ({
        themeSlots: {
          ...s.themeSlots,
          [slot]: {
            theme: s.theme,
            accent: s.accent,
            uiAccent: s.uiAccent,
            bodyFont: s.bodyFont,
            headingFont: s.headingFont,
            uiScale: s.uiScale
          }
        }
      })),
      loadThemeSlot: (slot) => set((s) => {
        const t2 = s.themeSlots[slot];
        if (!t2) return {};
        return {
          theme: t2.theme,
          accent: t2.accent,
          uiAccent: t2.uiAccent,
          bodyFont: t2.bodyFont,
          headingFont: t2.headingFont,
          uiScale: t2.uiScale
        };
      }),
      setUiScale: (uiScale) => set({ uiScale }),
      setBodyFont: (bodyFont) => set({ bodyFont }),
      setHeadingFont: (headingFont) => set({ headingFont }),
      setUiAccent: (uiAccent) => set({ uiAccent }),
      setSheetColor: (sheetColor) => set({ sheetColor }),
      setSheetBg: (sheetBg) => set({ sheetBg }),
      setSheetText: (sheetText2) => set({ sheetText: sheetText2 }),
      setSheetStyle: (sheetStyle) => set({ sheetStyle }),
      setSheetAccentText: (sheetAccentText) => set({ sheetAccentText }),
      setSheetBar: (sheetBar) => set({ sheetBar }),
      setSecretMode: (secretMode) => set({ secretMode }),
      setCheckBonus: (checkBonus) => set({ checkBonus: clampBonus(checkBonus) }),
      bumpCheckBonus: (delta) => set((s) => ({ checkBonus: clampBonus(s.checkBonus + delta) })),
      toggleSound: () => set((s) => ({ soundOn: !s.soundOn })),
      toggleNotifSound: () => set((s) => ({ notifSoundOn: !s.notifSoundOn })),
      setVolume: (volume) => set({ volume }),
      setSfxCustom: (key, url2) => set((s) => {
        const next = { ...s.sfxCustom };
        if (url2) next[key] = url2;
        else delete next[key];
        return { sfxCustom: next };
      }),
      setSfxVolume: (key, v2) => set((s) => ({ sfxVolume: { ...s.sfxVolume, [key]: Math.max(0, Math.min(1, v2)) } })),
      setBgmVolume: (v2) => set({ bgmVolume: Math.max(0, Math.min(1, v2)) }),
      toggleBgmMuted: () => set((s) => ({ bgmMuted: !s.bgmMuted })),
      setBgmMuted: (bgmMuted) => set({ bgmMuted }),
      setCardVolume: (v2) => set({ cardVolume: Math.max(0, Math.min(1, v2)) }),
      toggleCardMuted: () => set((s) => ({ cardMuted: !s.cardMuted })),
      setNameColor: (nameColor) => set({ nameColor }),
      setDrawColor: (drawColor) => set({ drawColor }),
      setPenWidth: (penWidth) => set({ penWidth: Math.max(1, Math.min(20, Math.round(penWidth))) }),
      setMapKeepView: (mapKeepView) => set({ mapKeepView }),
      setChatDimParens: (chatDimParens) => set({ chatDimParens }),
      addChatPaletteColor: (color) => set((s) => {
        const c = color.trim().toLowerCase();
        if (!/^#[0-9a-f]{6}$/.test(c)) return {};
        return { chatPalette: [c, ...s.chatPalette.filter((x) => x !== c)].slice(0, 12) };
      }),
      removeChatPaletteColor: (color) => set((s) => ({ chatPalette: s.chatPalette.filter((x) => x !== color) })),
      setMapTextColor: (mapTextColor) => set({ mapTextColor }),
      setMapTextSize: (mapTextSize) => set({ mapTextSize: Math.max(8, Math.min(200, Math.round(mapTextSize))) }),
      setMapTextBold: (mapTextBold) => set({ mapTextBold }),
      setDiceStyle: (diceStyle) => set({ diceStyle }),
      setAppearanceLock: (appearanceLock) => set({ appearanceLock }),
      setChatWidth: (n2) => set({ chatWidth: Math.max(300, Math.min(820, Math.round(n2))) }),
      setMobilePane: (mobilePane) => set({ mobilePane }),
      toggleRosterHidden: () => set((s) => ({ rosterHidden: !s.rosterHidden })),
      setChatFontScale: (n2) => set({ chatFontScale: Math.max(0.8, Math.min(1.6, Math.round(n2 * 100) / 100)) }),
      // 입력칸 기본 높이 — 한 줄보다 작게는 못 줄이고, 채팅창을 통째로 먹지 않도록 위도 막는다.
      setComposeH: (n2) => set({ composeH: Math.max(COMPOSE_H_MIN, Math.min(COMPOSE_H_MAX, Math.round(n2))) }),
      setEnterToSend: (m2) => set({ enterToSend: m2 }),
      toggleStatLog: () => set((s) => ({ statLog: !s.statLog })),
      setVnCastMax: (n2) => set({ vnCastMax: Math.max(1, Math.min(5, Math.round(n2))) }),
      setVnFontScale: (n2) => set({ vnFontScale: Math.max(0.8, Math.min(1.8, Math.round(n2 * 100) / 100)) }),
      toggleMacroBar: () => set((s) => ({ macroBarOn: !s.macroBarOn })),
      setCombatOpen: (combatOpen) => set({ combatOpen }),
      setSheetPalettePos: (sheetPalettePos) => set({ sheetPalettePos }),
      setDockPos: (dockPos) => set({ dockPos }),
      setRosterPos: (rosterPos) => set({ rosterPos }),
      setCombatPos: (combatPos) => set({ combatPos }),
      setVnBoxRect: (vnBoxRect) => set({ vnBoxRect }),
      setVnOverlayRect: (vnOverlayRect) => set({ vnOverlayRect }),
      addChoicePreset: (preset) => set((s) => ({
        choicePresets: [
          ...s.choicePresets,
          { ...preset, id: "cp" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6) }
        ]
      })),
      removeChoicePreset: (id2) => set((s) => ({ choicePresets: s.choicePresets.filter((p2) => p2.id !== id2) })),
      setBusy: (busy) => set({ busy }),
      setLightbox: (lightbox) => set({ lightbox }),
      // 화면 UI 원상복구 — 모든 플로팅 창을 닫고(기본=없음) 채팅 폭·이동 패널 위치를 기본값으로.
      // 테마·폰트·UI 배율 등 의도적 개인 설정은 그대로 둔다(별도 설정 항목).
      resetLayout: () => set({
        windows: {},
        winSeq: 1,
        chatWidth: 346,
        sheetPalettePos: null,
        dockPos: null,
        rosterPos: null,
        rosterHidden: false,
        combatPos: null,
        vnBoxRect: null
      })
    }),
    {
      name: "orpg-ui",
      version: 4,
      migrate: (persisted, version) => {
        const s = persisted ?? {};
        if (version < 1) {
          if (s.volume === 0.6) s.volume = 0.3;
          if (s.bgmVolume === 0.5) s.bgmVolume = 0.3;
        }
        if (version < 2) {
          if (s.mapTextColor === "#ffe14d") s.mapTextColor = "#ffffff";
        }
        if (version < 3) {
          delete s.composeMaxH;
          const master = typeof s.volume === "number" && isFinite(s.volume) ? s.volume : 0.3;
          const sfx = s.sfxVolume;
          if (sfx && typeof sfx === "object") {
            for (const [k2, v2] of Object.entries(sfx)) {
              const abs = typeof v2 === "number" && isFinite(v2) ? v2 : null;
              sfx[k2] = abs !== null && master > 0 ? Math.min(1, abs / master) : 1;
            }
          }
        }
        if (version < 4) {
          s.mapKeepView = true;
        }
        return s;
      },
      partialize: (s) => ({
        theme: s.theme,
        accent: s.accent,
        themeSlots: s.themeSlots,
        uiScale: s.uiScale,
        bodyFont: s.bodyFont,
        headingFont: s.headingFont,
        uiAccent: s.uiAccent,
        sheetColor: s.sheetColor,
        sheetBg: s.sheetBg,
        sheetText: s.sheetText,
        sheetStyle: s.sheetStyle,
        sheetAccentText: s.sheetAccentText,
        sheetBar: s.sheetBar,
        sheetTitle: s.sheetTitle,
        sheetNum: s.sheetNum,
        sheetCheck: s.sheetCheck,
        sheetOrn: s.sheetOrn,
        sheetBorder: s.sheetBorder,
        sheetEyebrowColor: s.sheetEyebrowColor,
        sheetBgImage: s.sheetBgImage,
        sheetEyebrow: s.sheetEyebrow,
        diceStyle: s.diceStyle,
        chatWidth: s.chatWidth,
        chatFontScale: s.chatFontScale,
        composeH: s.composeH,
        enterToSend: s.enterToSend,
        statLog: s.statLog,
        vnCastMax: s.vnCastMax,
        vnFontScale: s.vnFontScale,
        macroBarOn: s.macroBarOn,
        // 열어둔/최소화한 플로팅 창과 위치·z-order 를 앱 재시작·관리 화면 왕복에도 유지한다.
        windows: s.windows,
        winSeq: s.winSeq,
        soundOn: s.soundOn,
        notifSoundOn: s.notifSoundOn,
        volume: s.volume,
        sfxCustom: s.sfxCustom,
        sfxVolume: s.sfxVolume,
        bgmVolume: s.bgmVolume,
        bgmMuted: s.bgmMuted,
        cardVolume: s.cardVolume,
        cardMuted: s.cardMuted,
        nameColor: s.nameColor,
        drawColor: s.drawColor,
        penWidth: s.penWidth,
        mapKeepView: s.mapKeepView,
        chatDimParens: s.chatDimParens,
        chatPalette: s.chatPalette,
        mapTextColor: s.mapTextColor,
        mapTextSize: s.mapTextSize,
        mapTextBold: s.mapTextBold,
        sheetPalettePos: s.sheetPalettePos,
        dockPos: s.dockPos,
        rosterPos: s.rosterPos,
        rosterHidden: s.rosterHidden,
        combatPos: s.combatPos,
        vnBoxRect: s.vnBoxRect,
        vnOverlayRect: s.vnOverlayRect,
        choicePresets: s.choicePresets
      })
    }
  )
);
async function withBusy(message, fn) {
  const setBusy = useUIStore.getState().setBusy;
  setBusy(message);
  try {
    return await fn();
  } finally {
    setBusy(null);
  }
}
const PACKET_TYPES = /* @__PURE__ */ Object.create(null);
PACKET_TYPES["open"] = "0";
PACKET_TYPES["close"] = "1";
PACKET_TYPES["ping"] = "2";
PACKET_TYPES["pong"] = "3";
PACKET_TYPES["message"] = "4";
PACKET_TYPES["upgrade"] = "5";
PACKET_TYPES["noop"] = "6";
const PACKET_TYPES_REVERSE = /* @__PURE__ */ Object.create(null);
Object.keys(PACKET_TYPES).forEach((key) => {
  PACKET_TYPES_REVERSE[PACKET_TYPES[key]] = key;
});
const ERROR_PACKET = { type: "error", data: "parser error" };
const withNativeBlob$1 = typeof Blob === "function" || typeof Blob !== "undefined" && Object.prototype.toString.call(Blob) === "[object BlobConstructor]";
const withNativeArrayBuffer$2 = typeof ArrayBuffer === "function";
const isView$1 = (obj) => {
  return typeof ArrayBuffer.isView === "function" ? ArrayBuffer.isView(obj) : obj && obj.buffer instanceof ArrayBuffer;
};
const encodePacket = ({ type, data }, supportsBinary, callback) => {
  if (withNativeBlob$1 && data instanceof Blob) {
    if (supportsBinary) {
      return callback(data);
    } else {
      return encodeBlobAsBase64(data, callback);
    }
  } else if (withNativeArrayBuffer$2 && (data instanceof ArrayBuffer || isView$1(data))) {
    if (supportsBinary) {
      return callback(data);
    } else {
      return encodeBlobAsBase64(new Blob([data]), callback);
    }
  }
  return callback(PACKET_TYPES[type] + (data || ""));
};
const encodeBlobAsBase64 = (data, callback) => {
  const fileReader = new FileReader();
  fileReader.onload = function() {
    const content = fileReader.result.split(",")[1];
    callback("b" + (content || ""));
  };
  return fileReader.readAsDataURL(data);
};
function toArray(data) {
  if (data instanceof Uint8Array) {
    return data;
  } else if (data instanceof ArrayBuffer) {
    return new Uint8Array(data);
  } else {
    return new Uint8Array(data.buffer, data.byteOffset, data.byteLength);
  }
}
let TEXT_ENCODER;
function encodePacketToBinary(packet, callback) {
  if (withNativeBlob$1 && packet.data instanceof Blob) {
    return packet.data.arrayBuffer().then(toArray).then(callback);
  } else if (withNativeArrayBuffer$2 && (packet.data instanceof ArrayBuffer || isView$1(packet.data))) {
    return callback(toArray(packet.data));
  }
  encodePacket(packet, false, (encoded) => {
    if (!TEXT_ENCODER) {
      TEXT_ENCODER = new TextEncoder();
    }
    callback(TEXT_ENCODER.encode(encoded));
  });
}
const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
const lookup$1 = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);
for (let i = 0; i < chars.length; i++) {
  lookup$1[chars.charCodeAt(i)] = i;
}
const decode$1 = (base64) => {
  let bufferLength = base64.length * 0.75, len = base64.length, i, p2 = 0, encoded1, encoded2, encoded3, encoded4;
  if (base64[base64.length - 1] === "=") {
    bufferLength--;
    if (base64[base64.length - 2] === "=") {
      bufferLength--;
    }
  }
  const arraybuffer = new ArrayBuffer(bufferLength), bytes = new Uint8Array(arraybuffer);
  for (i = 0; i < len; i += 4) {
    encoded1 = lookup$1[base64.charCodeAt(i)];
    encoded2 = lookup$1[base64.charCodeAt(i + 1)];
    encoded3 = lookup$1[base64.charCodeAt(i + 2)];
    encoded4 = lookup$1[base64.charCodeAt(i + 3)];
    bytes[p2++] = encoded1 << 2 | encoded2 >> 4;
    bytes[p2++] = (encoded2 & 15) << 4 | encoded3 >> 2;
    bytes[p2++] = (encoded3 & 3) << 6 | encoded4 & 63;
  }
  return arraybuffer;
};
const withNativeArrayBuffer$1 = typeof ArrayBuffer === "function";
const decodePacket = (encodedPacket, binaryType) => {
  if (typeof encodedPacket !== "string") {
    return {
      type: "message",
      data: mapBinary(encodedPacket, binaryType)
    };
  }
  const type = encodedPacket.charAt(0);
  if (type === "b") {
    return {
      type: "message",
      data: decodeBase64Packet(encodedPacket.substring(1), binaryType)
    };
  }
  const packetType = PACKET_TYPES_REVERSE[type];
  if (!packetType) {
    return ERROR_PACKET;
  }
  return encodedPacket.length > 1 ? {
    type: PACKET_TYPES_REVERSE[type],
    data: encodedPacket.substring(1)
  } : {
    type: PACKET_TYPES_REVERSE[type]
  };
};
const decodeBase64Packet = (data, binaryType) => {
  if (withNativeArrayBuffer$1) {
    const decoded = decode$1(data);
    return mapBinary(decoded, binaryType);
  } else {
    return { base64: true, data };
  }
};
const mapBinary = (data, binaryType) => {
  switch (binaryType) {
    case "blob":
      if (data instanceof Blob) {
        return data;
      } else {
        return new Blob([data]);
      }
    case "arraybuffer":
    default:
      if (data instanceof ArrayBuffer) {
        return data;
      } else {
        return data.buffer;
      }
  }
};
const SEPARATOR = String.fromCharCode(30);
const encodePayload = (packets, callback) => {
  const length = packets.length;
  const encodedPackets = new Array(length);
  let count = 0;
  packets.forEach((packet, i) => {
    encodePacket(packet, false, (encodedPacket) => {
      encodedPackets[i] = encodedPacket;
      if (++count === length) {
        callback(encodedPackets.join(SEPARATOR));
      }
    });
  });
};
const decodePayload = (encodedPayload, binaryType) => {
  const encodedPackets = encodedPayload.split(SEPARATOR);
  const packets = [];
  for (let i = 0; i < encodedPackets.length; i++) {
    const decodedPacket = decodePacket(encodedPackets[i], binaryType);
    packets.push(decodedPacket);
    if (decodedPacket.type === "error") {
      break;
    }
  }
  return packets;
};
function createPacketEncoderStream() {
  return new TransformStream({
    transform(packet, controller) {
      encodePacketToBinary(packet, (encodedPacket) => {
        const payloadLength = encodedPacket.length;
        let header;
        if (payloadLength < 126) {
          header = new Uint8Array(1);
          new DataView(header.buffer).setUint8(0, payloadLength);
        } else if (payloadLength < 65536) {
          header = new Uint8Array(3);
          const view = new DataView(header.buffer);
          view.setUint8(0, 126);
          view.setUint16(1, payloadLength);
        } else {
          header = new Uint8Array(9);
          const view = new DataView(header.buffer);
          view.setUint8(0, 127);
          view.setBigUint64(1, BigInt(payloadLength));
        }
        if (packet.data && typeof packet.data !== "string") {
          header[0] |= 128;
        }
        controller.enqueue(header);
        controller.enqueue(encodedPacket);
      });
    }
  });
}
let TEXT_DECODER;
function totalLength(chunks) {
  return chunks.reduce((acc, chunk) => acc + chunk.length, 0);
}
function concatChunks(chunks, size) {
  if (chunks[0].length === size) {
    return chunks.shift();
  }
  const buffer = new Uint8Array(size);
  let j = 0;
  for (let i = 0; i < size; i++) {
    buffer[i] = chunks[0][j++];
    if (j === chunks[0].length) {
      chunks.shift();
      j = 0;
    }
  }
  if (chunks.length && j < chunks[0].length) {
    chunks[0] = chunks[0].slice(j);
  }
  return buffer;
}
function createPacketDecoderStream(maxPayload, binaryType) {
  if (!TEXT_DECODER) {
    TEXT_DECODER = new TextDecoder();
  }
  const chunks = [];
  let state = 0;
  let expectedLength = -1;
  let isBinary2 = false;
  return new TransformStream({
    transform(chunk, controller) {
      chunks.push(chunk);
      while (true) {
        if (state === 0) {
          if (totalLength(chunks) < 1) {
            break;
          }
          const header = concatChunks(chunks, 1);
          isBinary2 = (header[0] & 128) === 128;
          expectedLength = header[0] & 127;
          if (expectedLength < 126) {
            state = 3;
          } else if (expectedLength === 126) {
            state = 1;
          } else {
            state = 2;
          }
        } else if (state === 1) {
          if (totalLength(chunks) < 2) {
            break;
          }
          const headerArray = concatChunks(chunks, 2);
          expectedLength = new DataView(headerArray.buffer, headerArray.byteOffset, headerArray.length).getUint16(0);
          state = 3;
        } else if (state === 2) {
          if (totalLength(chunks) < 8) {
            break;
          }
          const headerArray = concatChunks(chunks, 8);
          const view = new DataView(headerArray.buffer, headerArray.byteOffset, headerArray.length);
          const n2 = view.getUint32(0);
          if (n2 > Math.pow(2, 53 - 32) - 1) {
            controller.enqueue(ERROR_PACKET);
            break;
          }
          expectedLength = n2 * Math.pow(2, 32) + view.getUint32(4);
          state = 3;
        } else {
          if (totalLength(chunks) < expectedLength) {
            break;
          }
          const data = concatChunks(chunks, expectedLength);
          controller.enqueue(decodePacket(isBinary2 ? data : TEXT_DECODER.decode(data), binaryType));
          state = 0;
        }
        if (expectedLength === 0 || expectedLength > maxPayload) {
          controller.enqueue(ERROR_PACKET);
          break;
        }
      }
    }
  });
}
const protocol = 4;
function Emitter(obj) {
  if (obj) return mixin(obj);
}
function mixin(obj) {
  for (var key in Emitter.prototype) {
    obj[key] = Emitter.prototype[key];
  }
  return obj;
}
Emitter.prototype.on = Emitter.prototype.addEventListener = function(event, fn) {
  this._callbacks = this._callbacks || {};
  (this._callbacks["$" + event] = this._callbacks["$" + event] || []).push(fn);
  return this;
};
Emitter.prototype.once = function(event, fn) {
  function on2() {
    this.off(event, on2);
    fn.apply(this, arguments);
  }
  on2.fn = fn;
  this.on(event, on2);
  return this;
};
Emitter.prototype.off = Emitter.prototype.removeListener = Emitter.prototype.removeAllListeners = Emitter.prototype.removeEventListener = function(event, fn) {
  this._callbacks = this._callbacks || {};
  if (0 == arguments.length) {
    this._callbacks = {};
    return this;
  }
  var callbacks = this._callbacks["$" + event];
  if (!callbacks) return this;
  if (1 == arguments.length) {
    delete this._callbacks["$" + event];
    return this;
  }
  var cb2;
  for (var i = 0; i < callbacks.length; i++) {
    cb2 = callbacks[i];
    if (cb2 === fn || cb2.fn === fn) {
      callbacks.splice(i, 1);
      break;
    }
  }
  if (callbacks.length === 0) {
    delete this._callbacks["$" + event];
  }
  return this;
};
Emitter.prototype.emit = function(event) {
  this._callbacks = this._callbacks || {};
  var args = new Array(arguments.length - 1), callbacks = this._callbacks["$" + event];
  for (var i = 1; i < arguments.length; i++) {
    args[i - 1] = arguments[i];
  }
  if (callbacks) {
    callbacks = callbacks.slice(0);
    for (var i = 0, len = callbacks.length; i < len; ++i) {
      callbacks[i].apply(this, args);
    }
  }
  return this;
};
Emitter.prototype.emitReserved = Emitter.prototype.emit;
Emitter.prototype.listeners = function(event) {
  this._callbacks = this._callbacks || {};
  return this._callbacks["$" + event] || [];
};
Emitter.prototype.hasListeners = function(event) {
  return !!this.listeners(event).length;
};
const nextTick = (() => {
  const isPromiseAvailable = typeof Promise === "function" && typeof Promise.resolve === "function";
  if (isPromiseAvailable) {
    return (cb2) => Promise.resolve().then(cb2);
  } else {
    return (cb2, setTimeoutFn) => setTimeoutFn(cb2, 0);
  }
})();
const globalThisShim = (() => {
  if (typeof self !== "undefined") {
    return self;
  } else if (typeof window !== "undefined") {
    return window;
  } else {
    return Function("return this")();
  }
})();
const defaultBinaryType = "arraybuffer";
function createCookieJar() {
}
function pick(obj, ...attr) {
  return attr.reduce((acc, k2) => {
    if (obj.hasOwnProperty(k2)) {
      acc[k2] = obj[k2];
    }
    return acc;
  }, {});
}
const NATIVE_SET_TIMEOUT = globalThisShim.setTimeout;
const NATIVE_CLEAR_TIMEOUT = globalThisShim.clearTimeout;
function installTimerFunctions(obj, opts) {
  if (opts.useNativeTimers) {
    obj.setTimeoutFn = NATIVE_SET_TIMEOUT.bind(globalThisShim);
    obj.clearTimeoutFn = NATIVE_CLEAR_TIMEOUT.bind(globalThisShim);
  } else {
    obj.setTimeoutFn = globalThisShim.setTimeout.bind(globalThisShim);
    obj.clearTimeoutFn = globalThisShim.clearTimeout.bind(globalThisShim);
  }
}
const BASE64_OVERHEAD = 1.33;
function byteLength(obj) {
  if (typeof obj === "string") {
    return utf8Length(obj);
  }
  return Math.ceil((obj.byteLength || obj.size) * BASE64_OVERHEAD);
}
function utf8Length(str) {
  let c = 0, length = 0;
  for (let i = 0, l2 = str.length; i < l2; i++) {
    c = str.charCodeAt(i);
    if (c < 128) {
      length += 1;
    } else if (c < 2048) {
      length += 2;
    } else if (c < 55296 || c >= 57344) {
      length += 3;
    } else {
      i++;
      length += 4;
    }
  }
  return length;
}
function randomString() {
  return Date.now().toString(36).substring(3) + Math.random().toString(36).substring(2, 5);
}
function encode(obj) {
  let str = "";
  for (let i in obj) {
    if (obj.hasOwnProperty(i)) {
      if (str.length)
        str += "&";
      str += encodeURIComponent(i) + "=" + encodeURIComponent(obj[i]);
    }
  }
  return str;
}
function decode(qs) {
  let qry = {};
  let pairs = qs.split("&");
  for (let i = 0, l2 = pairs.length; i < l2; i++) {
    let pair = pairs[i].split("=");
    qry[decodeURIComponent(pair[0])] = decodeURIComponent(pair[1]);
  }
  return qry;
}
class TransportError extends Error {
  constructor(reason, description, context) {
    super(reason);
    this.description = description;
    this.context = context;
    this.type = "TransportError";
  }
}
class Transport extends Emitter {
  /**
   * Transport abstract constructor.
   *
   * @param {Object} opts - options
   * @protected
   */
  constructor(opts) {
    super();
    this.writable = false;
    installTimerFunctions(this, opts);
    this.opts = opts;
    this.query = opts.query;
    this.socket = opts.socket;
    this.supportsBinary = !opts.forceBase64;
  }
  /**
   * Emits an error.
   *
   * @param {String} reason
   * @param description
   * @param context - the error context
   * @return {Transport} for chaining
   * @protected
   */
  onError(reason, description, context) {
    super.emitReserved("error", new TransportError(reason, description, context));
    return this;
  }
  /**
   * Opens the transport.
   */
  open() {
    this.readyState = "opening";
    this.doOpen();
    return this;
  }
  /**
   * Closes the transport.
   */
  close() {
    if (this.readyState === "opening" || this.readyState === "open") {
      this.doClose();
      this.onClose();
    }
    return this;
  }
  /**
   * Sends multiple packets.
   *
   * @param {Array} packets
   */
  send(packets) {
    if (this.readyState === "open") {
      this.write(packets);
    }
  }
  /**
   * Called upon open
   *
   * @protected
   */
  onOpen() {
    this.readyState = "open";
    this.writable = true;
    super.emitReserved("open");
  }
  /**
   * Called with data.
   *
   * @param {String} data
   * @protected
   */
  onData(data) {
    const packet = decodePacket(data, this.socket.binaryType);
    this.onPacket(packet);
  }
  /**
   * Called with a decoded packet.
   *
   * @protected
   */
  onPacket(packet) {
    super.emitReserved("packet", packet);
  }
  /**
   * Called upon close.
   *
   * @protected
   */
  onClose(details) {
    this.readyState = "closed";
    super.emitReserved("close", details);
  }
  /**
   * Pauses the transport, in order not to lose packets during an upgrade.
   *
   * @param onPause
   */
  pause(onPause) {
  }
  createUri(schema, query = {}) {
    return schema + "://" + this._hostname() + this._port() + this.opts.path + this._query(query);
  }
  _hostname() {
    const hostname = this.opts.hostname;
    return hostname.indexOf(":") === -1 ? hostname : "[" + hostname + "]";
  }
  _port() {
    if (this.opts.port && (this.opts.secure && Number(this.opts.port) !== 443 || !this.opts.secure && Number(this.opts.port) !== 80)) {
      return ":" + this.opts.port;
    } else {
      return "";
    }
  }
  _query(query) {
    const encodedQuery = encode(query);
    return encodedQuery.length ? "?" + encodedQuery : "";
  }
}
class Polling extends Transport {
  constructor() {
    super(...arguments);
    this._polling = false;
  }
  get name() {
    return "polling";
  }
  /**
   * Opens the socket (triggers polling). We write a PING message to determine
   * when the transport is open.
   *
   * @protected
   */
  doOpen() {
    this._poll();
  }
  /**
   * Pauses polling.
   *
   * @param {Function} onPause - callback upon buffers are flushed and transport is paused
   * @package
   */
  pause(onPause) {
    this.readyState = "pausing";
    const pause = () => {
      this.readyState = "paused";
      onPause();
    };
    if (this._polling || !this.writable) {
      let total = 0;
      if (this._polling) {
        total++;
        this.once("pollComplete", function() {
          --total || pause();
        });
      }
      if (!this.writable) {
        total++;
        this.once("drain", function() {
          --total || pause();
        });
      }
    } else {
      pause();
    }
  }
  /**
   * Starts polling cycle.
   *
   * @private
   */
  _poll() {
    this._polling = true;
    this.doPoll();
    this.emitReserved("poll");
  }
  /**
   * Overloads onData to detect payloads.
   *
   * @protected
   */
  onData(data) {
    const callback = (packet) => {
      if ("opening" === this.readyState && packet.type === "open") {
        this.onOpen();
      }
      if ("close" === packet.type) {
        this.onClose({ description: "transport closed by the server" });
        return false;
      }
      this.onPacket(packet);
    };
    decodePayload(data, this.socket.binaryType).forEach(callback);
    if ("closed" !== this.readyState) {
      this._polling = false;
      this.emitReserved("pollComplete");
      if ("open" === this.readyState) {
        this._poll();
      }
    }
  }
  /**
   * For polling, send a close packet.
   *
   * @protected
   */
  doClose() {
    const close = () => {
      this.write([{ type: "close" }]);
    };
    if ("open" === this.readyState) {
      close();
    } else {
      this.once("open", close);
    }
  }
  /**
   * Writes a packets payload.
   *
   * @param {Array} packets - data packets
   * @protected
   */
  write(packets) {
    this.writable = false;
    encodePayload(packets, (data) => {
      this.doWrite(data, () => {
        this.writable = true;
        this.emitReserved("drain");
      });
    });
  }
  /**
   * Generates uri for connection.
   *
   * @private
   */
  uri() {
    const schema = this.opts.secure ? "https" : "http";
    const query = this.query || {};
    if (false !== this.opts.timestampRequests) {
      query[this.opts.timestampParam] = randomString();
    }
    if (!this.supportsBinary && !query.sid) {
      query.b64 = 1;
    }
    return this.createUri(schema, query);
  }
}
let value = false;
try {
  value = typeof XMLHttpRequest !== "undefined" && "withCredentials" in new XMLHttpRequest();
} catch (err2) {
}
const hasCORS = value;
function empty() {
}
class BaseXHR extends Polling {
  /**
   * XHR Polling constructor.
   *
   * @param {Object} opts
   * @package
   */
  constructor(opts) {
    super(opts);
    if (typeof location !== "undefined") {
      const isSSL = "https:" === location.protocol;
      let port = location.port;
      if (!port) {
        port = isSSL ? "443" : "80";
      }
      this.xd = typeof location !== "undefined" && opts.hostname !== location.hostname || port !== opts.port;
    }
  }
  /**
   * Sends data.
   *
   * @param {String} data - data to send.
   * @param {Function} fn - called upon flush.
   * @private
   */
  doWrite(data, fn) {
    const req = this.request({
      method: "POST",
      data
    });
    req.on("success", fn);
    req.on("error", (xhrStatus, context) => {
      this.onError("xhr post error", xhrStatus, context);
    });
  }
  /**
   * Starts a poll cycle.
   *
   * @private
   */
  doPoll() {
    const req = this.request();
    req.on("data", this.onData.bind(this));
    req.on("error", (xhrStatus, context) => {
      this.onError("xhr poll error", xhrStatus, context);
    });
    this.pollXhr = req;
  }
}
class Request extends Emitter {
  /**
   * Request constructor
   *
   * @param {Object} options
   * @package
   */
  constructor(createRequest, uri, opts) {
    super();
    this.createRequest = createRequest;
    installTimerFunctions(this, opts);
    this._opts = opts;
    this._method = opts.method || "GET";
    this._uri = uri;
    this._data = void 0 !== opts.data ? opts.data : null;
    this._create();
  }
  /**
   * Creates the XHR object and sends the request.
   *
   * @private
   */
  _create() {
    var _a2;
    const opts = pick(this._opts, "agent", "pfx", "key", "passphrase", "cert", "ca", "ciphers", "rejectUnauthorized", "autoUnref");
    opts.xdomain = !!this._opts.xd;
    const xhr = this._xhr = this.createRequest(opts);
    try {
      xhr.open(this._method, this._uri, true);
      try {
        if (this._opts.extraHeaders) {
          xhr.setDisableHeaderCheck && xhr.setDisableHeaderCheck(true);
          for (let i in this._opts.extraHeaders) {
            if (this._opts.extraHeaders.hasOwnProperty(i)) {
              xhr.setRequestHeader(i, this._opts.extraHeaders[i]);
            }
          }
        }
      } catch (e) {
      }
      if ("POST" === this._method) {
        try {
          xhr.setRequestHeader("Content-type", "text/plain;charset=UTF-8");
        } catch (e) {
        }
      }
      try {
        xhr.setRequestHeader("Accept", "*/*");
      } catch (e) {
      }
      (_a2 = this._opts.cookieJar) === null || _a2 === void 0 ? void 0 : _a2.addCookies(xhr);
      if ("withCredentials" in xhr) {
        xhr.withCredentials = this._opts.withCredentials;
      }
      if (this._opts.requestTimeout) {
        xhr.timeout = this._opts.requestTimeout;
      }
      xhr.onreadystatechange = () => {
        var _a3;
        if (xhr.readyState === 3) {
          (_a3 = this._opts.cookieJar) === null || _a3 === void 0 ? void 0 : _a3.parseCookies(
            // @ts-ignore
            xhr.getResponseHeader("set-cookie")
          );
        }
        if (4 !== xhr.readyState)
          return;
        if (200 === xhr.status || 1223 === xhr.status) {
          this._onLoad();
        } else {
          this.setTimeoutFn(() => {
            this._onError(typeof xhr.status === "number" ? xhr.status : 0);
          }, 0);
        }
      };
      xhr.send(this._data);
    } catch (e) {
      this.setTimeoutFn(() => {
        this._onError(e);
      }, 0);
      return;
    }
    if (typeof document !== "undefined") {
      this._index = Request.requestsCount++;
      Request.requests[this._index] = this;
    }
  }
  /**
   * Called upon error.
   *
   * @private
   */
  _onError(err2) {
    this.emitReserved("error", err2, this._xhr);
    this._cleanup(true);
  }
  /**
   * Cleans up house.
   *
   * @private
   */
  _cleanup(fromError) {
    if ("undefined" === typeof this._xhr || null === this._xhr) {
      return;
    }
    this._xhr.onreadystatechange = empty;
    if (fromError) {
      try {
        this._xhr.abort();
      } catch (e) {
      }
    }
    if (typeof document !== "undefined") {
      delete Request.requests[this._index];
    }
    this._xhr = null;
  }
  /**
   * Called upon load.
   *
   * @private
   */
  _onLoad() {
    const data = this._xhr.responseText;
    if (data !== null) {
      this.emitReserved("data", data);
      this.emitReserved("success");
      this._cleanup();
    }
  }
  /**
   * Aborts the request.
   *
   * @package
   */
  abort() {
    this._cleanup();
  }
}
Request.requestsCount = 0;
Request.requests = {};
if (typeof document !== "undefined") {
  if (typeof attachEvent === "function") {
    attachEvent("onunload", unloadHandler);
  } else if (typeof addEventListener === "function") {
    const terminationEvent = "onpagehide" in globalThisShim ? "pagehide" : "unload";
    addEventListener(terminationEvent, unloadHandler, false);
  }
}
function unloadHandler() {
  for (let i in Request.requests) {
    if (Request.requests.hasOwnProperty(i)) {
      Request.requests[i].abort();
    }
  }
}
const hasXHR2 = function() {
  const xhr = newRequest({
    xdomain: false
  });
  return xhr && xhr.responseType !== null;
}();
class XHR extends BaseXHR {
  constructor(opts) {
    super(opts);
    const forceBase64 = opts && opts.forceBase64;
    this.supportsBinary = hasXHR2 && !forceBase64;
  }
  request(opts = {}) {
    Object.assign(opts, { xd: this.xd }, this.opts);
    return new Request(newRequest, this.uri(), opts);
  }
}
function newRequest(opts) {
  const xdomain = opts.xdomain;
  try {
    if ("undefined" !== typeof XMLHttpRequest && (!xdomain || hasCORS)) {
      return new XMLHttpRequest();
    }
  } catch (e) {
  }
  if (!xdomain) {
    try {
      return new globalThisShim[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP");
    } catch (e) {
    }
  }
}
const isReactNative = typeof navigator !== "undefined" && typeof navigator.product === "string" && navigator.product.toLowerCase() === "reactnative";
class BaseWS extends Transport {
  get name() {
    return "websocket";
  }
  doOpen() {
    const uri = this.uri();
    const protocols = this.opts.protocols;
    const opts = isReactNative ? {} : pick(this.opts, "agent", "perMessageDeflate", "pfx", "key", "passphrase", "cert", "ca", "ciphers", "rejectUnauthorized", "localAddress", "protocolVersion", "origin", "maxPayload", "family", "checkServerIdentity");
    if (this.opts.extraHeaders) {
      opts.headers = this.opts.extraHeaders;
    }
    try {
      this.ws = this.createSocket(uri, protocols, opts);
    } catch (err2) {
      return this.emitReserved("error", err2);
    }
    this.ws.binaryType = this.socket.binaryType;
    this.addEventListeners();
  }
  /**
   * Adds event listeners to the socket
   *
   * @private
   */
  addEventListeners() {
    this.ws.onopen = () => {
      if (this.opts.autoUnref) {
        this.ws._socket.unref();
      }
      this.onOpen();
    };
    this.ws.onclose = (closeEvent) => this.onClose({
      description: "websocket connection closed",
      context: closeEvent
    });
    this.ws.onmessage = (ev) => this.onData(ev.data);
    this.ws.onerror = (e) => this.onError("websocket error", e);
  }
  write(packets) {
    this.writable = false;
    for (let i = 0; i < packets.length; i++) {
      const packet = packets[i];
      const lastPacket = i === packets.length - 1;
      encodePacket(packet, this.supportsBinary, (data) => {
        try {
          this.doWrite(packet, data);
        } catch (e) {
        }
        if (lastPacket) {
          nextTick(() => {
            this.writable = true;
            this.emitReserved("drain");
          }, this.setTimeoutFn);
        }
      });
    }
  }
  doClose() {
    if (typeof this.ws !== "undefined") {
      this.ws.onerror = () => {
      };
      this.ws.close();
      this.ws = null;
    }
  }
  /**
   * Generates uri for connection.
   *
   * @private
   */
  uri() {
    const schema = this.opts.secure ? "wss" : "ws";
    const query = this.query || {};
    if (this.opts.timestampRequests) {
      query[this.opts.timestampParam] = randomString();
    }
    if (!this.supportsBinary) {
      query.b64 = 1;
    }
    return this.createUri(schema, query);
  }
}
const WebSocketCtor = globalThisShim.WebSocket || globalThisShim.MozWebSocket;
class WS extends BaseWS {
  createSocket(uri, protocols, opts) {
    return !isReactNative ? protocols ? new WebSocketCtor(uri, protocols) : new WebSocketCtor(uri) : new WebSocketCtor(uri, protocols, opts);
  }
  doWrite(_packet, data) {
    this.ws.send(data);
  }
}
class WT extends Transport {
  get name() {
    return "webtransport";
  }
  doOpen() {
    try {
      this._transport = new WebTransport(this.createUri("https"), this.opts.transportOptions[this.name]);
    } catch (err2) {
      return this.emitReserved("error", err2);
    }
    this._transport.closed.then(() => {
      this.onClose();
    }).catch((err2) => {
      this.onError("webtransport error", err2);
    });
    this._transport.ready.then(() => {
      this._transport.createBidirectionalStream().then((stream) => {
        const decoderStream = createPacketDecoderStream(Number.MAX_SAFE_INTEGER, this.socket.binaryType);
        const reader = stream.readable.pipeThrough(decoderStream).getReader();
        const encoderStream = createPacketEncoderStream();
        encoderStream.readable.pipeTo(stream.writable);
        this._writer = encoderStream.writable.getWriter();
        const read2 = () => {
          reader.read().then(({ done, value: value2 }) => {
            if (done) {
              return;
            }
            this.onPacket(value2);
            read2();
          }).catch((err2) => {
          });
        };
        read2();
        const packet = { type: "open" };
        if (this.query.sid) {
          packet.data = `{"sid":"${this.query.sid}"}`;
        }
        this._writer.write(packet).then(() => this.onOpen());
      });
    });
  }
  write(packets) {
    this.writable = false;
    for (let i = 0; i < packets.length; i++) {
      const packet = packets[i];
      const lastPacket = i === packets.length - 1;
      this._writer.write(packet).then(() => {
        if (lastPacket) {
          nextTick(() => {
            this.writable = true;
            this.emitReserved("drain");
          }, this.setTimeoutFn);
        }
      });
    }
  }
  doClose() {
    var _a2;
    (_a2 = this._transport) === null || _a2 === void 0 ? void 0 : _a2.close();
  }
}
const transports = {
  websocket: WS,
  webtransport: WT,
  polling: XHR
};
const re = /^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/;
const parts$1 = [
  "source",
  "protocol",
  "authority",
  "userInfo",
  "user",
  "password",
  "host",
  "port",
  "relative",
  "path",
  "directory",
  "file",
  "query",
  "anchor"
];
function parse(str) {
  if (str.length > 8e3) {
    throw "URI too long";
  }
  const src = str, b = str.indexOf("["), e = str.indexOf("]");
  if (b != -1 && e != -1) {
    str = str.substring(0, b) + str.substring(b, e).replace(/:/g, ";") + str.substring(e, str.length);
  }
  let m2 = re.exec(str || ""), uri = {}, i = 14;
  while (i--) {
    uri[parts$1[i]] = m2[i] || "";
  }
  if (b != -1 && e != -1) {
    uri.source = src;
    uri.host = uri.host.substring(1, uri.host.length - 1).replace(/;/g, ":");
    uri.authority = uri.authority.replace("[", "").replace("]", "").replace(/;/g, ":");
    uri.ipv6uri = true;
  }
  uri.pathNames = pathNames(uri, uri["path"]);
  uri.queryKey = queryKey(uri, uri["query"]);
  return uri;
}
function pathNames(obj, path) {
  const regx = /\/{2,9}/g, names = path.replace(regx, "/").split("/");
  if (path.slice(0, 1) == "/" || path.length === 0) {
    names.splice(0, 1);
  }
  if (path.slice(-1) == "/") {
    names.splice(names.length - 1, 1);
  }
  return names;
}
function queryKey(uri, query) {
  const data = {};
  query.replace(/(?:^|&)([^&=]*)=?([^&]*)/g, function($0, $1, $2) {
    if ($1) {
      data[$1] = $2;
    }
  });
  return data;
}
const withEventListeners = typeof addEventListener === "function" && typeof removeEventListener === "function";
const OFFLINE_EVENT_LISTENERS = [];
if (withEventListeners) {
  addEventListener("offline", () => {
    OFFLINE_EVENT_LISTENERS.forEach((listener) => listener());
  }, false);
}
class SocketWithoutUpgrade extends Emitter {
  /**
   * Socket constructor.
   *
   * @param {String|Object} uri - uri or options
   * @param {Object} opts - options
   */
  constructor(uri, opts) {
    super();
    this.binaryType = defaultBinaryType;
    this.writeBuffer = [];
    this._prevBufferLen = 0;
    this._pingInterval = -1;
    this._pingTimeout = -1;
    this._maxPayload = -1;
    this._pingTimeoutTime = Infinity;
    if (uri && "object" === typeof uri) {
      opts = uri;
      uri = null;
    }
    if (uri) {
      const parsedUri = parse(uri);
      opts.hostname = parsedUri.host;
      opts.secure = parsedUri.protocol === "https" || parsedUri.protocol === "wss";
      opts.port = parsedUri.port;
      if (parsedUri.query)
        opts.query = parsedUri.query;
    } else if (opts.host) {
      opts.hostname = parse(opts.host).host;
    }
    installTimerFunctions(this, opts);
    this.secure = null != opts.secure ? opts.secure : typeof location !== "undefined" && "https:" === location.protocol;
    if (opts.hostname && !opts.port) {
      opts.port = this.secure ? "443" : "80";
    }
    this.hostname = opts.hostname || (typeof location !== "undefined" ? location.hostname : "localhost");
    this.port = opts.port || (typeof location !== "undefined" && location.port ? location.port : this.secure ? "443" : "80");
    this.transports = [];
    this._transportsByName = {};
    opts.transports.forEach((t2) => {
      const transportName = t2.prototype.name;
      this.transports.push(transportName);
      this._transportsByName[transportName] = t2;
    });
    this.opts = Object.assign({
      path: "/engine.io",
      agent: false,
      withCredentials: false,
      upgrade: true,
      timestampParam: "t",
      rememberUpgrade: false,
      addTrailingSlash: true,
      rejectUnauthorized: true,
      perMessageDeflate: {
        threshold: 1024
      },
      transportOptions: {},
      closeOnBeforeunload: false
    }, opts);
    this.opts.path = this.opts.path.replace(/\/$/, "") + (this.opts.addTrailingSlash ? "/" : "");
    if (typeof this.opts.query === "string") {
      this.opts.query = decode(this.opts.query);
    }
    if (withEventListeners) {
      if (this.opts.closeOnBeforeunload) {
        this._beforeunloadEventListener = () => {
          if (this.transport) {
            this.transport.removeAllListeners();
            this.transport.close();
          }
        };
        addEventListener("beforeunload", this._beforeunloadEventListener, false);
      }
      if (this.hostname !== "localhost") {
        this._offlineEventListener = () => {
          this._onClose("transport close", {
            description: "network connection lost"
          });
        };
        OFFLINE_EVENT_LISTENERS.push(this._offlineEventListener);
      }
    }
    if (this.opts.withCredentials) {
      this._cookieJar = createCookieJar();
    }
    this._open();
  }
  /**
   * Creates transport of the given type.
   *
   * @param {String} name - transport name
   * @return {Transport}
   * @private
   */
  createTransport(name) {
    const query = Object.assign({}, this.opts.query);
    query.EIO = protocol;
    query.transport = name;
    if (this.id)
      query.sid = this.id;
    const opts = Object.assign({}, this.opts, {
      query,
      socket: this,
      hostname: this.hostname,
      secure: this.secure,
      port: this.port
    }, this.opts.transportOptions[name]);
    return new this._transportsByName[name](opts);
  }
  /**
   * Initializes transport to use and starts probe.
   *
   * @private
   */
  _open() {
    if (this.transports.length === 0) {
      this.setTimeoutFn(() => {
        this.emitReserved("error", "No transports available");
      }, 0);
      return;
    }
    const transportName = this.opts.rememberUpgrade && SocketWithoutUpgrade.priorWebsocketSuccess && this.transports.indexOf("websocket") !== -1 ? "websocket" : this.transports[0];
    this.readyState = "opening";
    const transport = this.createTransport(transportName);
    transport.open();
    this.setTransport(transport);
  }
  /**
   * Sets the current transport. Disables the existing one (if any).
   *
   * @private
   */
  setTransport(transport) {
    if (this.transport) {
      this.transport.removeAllListeners();
    }
    this.transport = transport;
    transport.on("drain", this._onDrain.bind(this)).on("packet", this._onPacket.bind(this)).on("error", this._onError.bind(this)).on("close", (reason) => this._onClose("transport close", reason));
  }
  /**
   * Called when connection is deemed open.
   *
   * @private
   */
  onOpen() {
    this.readyState = "open";
    SocketWithoutUpgrade.priorWebsocketSuccess = "websocket" === this.transport.name;
    this.emitReserved("open");
    this.flush();
  }
  /**
   * Handles a packet.
   *
   * @private
   */
  _onPacket(packet) {
    if ("opening" === this.readyState || "open" === this.readyState || "closing" === this.readyState) {
      this.emitReserved("packet", packet);
      this.emitReserved("heartbeat");
      switch (packet.type) {
        case "open":
          this.onHandshake(JSON.parse(packet.data));
          break;
        case "ping":
          this._sendPacket("pong");
          this.emitReserved("ping");
          this.emitReserved("pong");
          this._resetPingTimeout();
          break;
        case "error":
          const err2 = new Error("server error");
          err2.code = packet.data;
          this._onError(err2);
          break;
        case "message":
          this.emitReserved("data", packet.data);
          this.emitReserved("message", packet.data);
          break;
      }
    }
  }
  /**
   * Called upon handshake completion.
   *
   * @param {Object} data - handshake obj
   * @private
   */
  onHandshake(data) {
    this.emitReserved("handshake", data);
    this.id = data.sid;
    this.transport.query.sid = data.sid;
    this._pingInterval = data.pingInterval;
    this._pingTimeout = data.pingTimeout;
    this._maxPayload = data.maxPayload;
    this.onOpen();
    if ("closed" === this.readyState)
      return;
    this._resetPingTimeout();
  }
  /**
   * Sets and resets ping timeout timer based on server pings.
   *
   * @private
   */
  _resetPingTimeout() {
    this.clearTimeoutFn(this._pingTimeoutTimer);
    const delay = this._pingInterval + this._pingTimeout;
    this._pingTimeoutTime = Date.now() + delay;
    this._pingTimeoutTimer = this.setTimeoutFn(() => {
      this._onClose("ping timeout");
    }, delay);
    if (this.opts.autoUnref) {
      this._pingTimeoutTimer.unref();
    }
  }
  /**
   * Called on `drain` event
   *
   * @private
   */
  _onDrain() {
    this.writeBuffer.splice(0, this._prevBufferLen);
    this._prevBufferLen = 0;
    if (0 === this.writeBuffer.length) {
      this.emitReserved("drain");
    } else {
      this.flush();
    }
  }
  /**
   * Flush write buffers.
   *
   * @private
   */
  flush() {
    if ("closed" !== this.readyState && this.transport.writable && !this.upgrading && this.writeBuffer.length) {
      const packets = this._getWritablePackets();
      this.transport.send(packets);
      this._prevBufferLen = packets.length;
      this.emitReserved("flush");
    }
  }
  /**
   * Ensure the encoded size of the writeBuffer is below the maxPayload value sent by the server (only for HTTP
   * long-polling)
   *
   * @private
   */
  _getWritablePackets() {
    const shouldCheckPayloadSize = this._maxPayload && this.transport.name === "polling" && this.writeBuffer.length > 1;
    if (!shouldCheckPayloadSize) {
      return this.writeBuffer;
    }
    let payloadSize = 1;
    for (let i = 0; i < this.writeBuffer.length; i++) {
      const data = this.writeBuffer[i].data;
      if (data) {
        payloadSize += byteLength(data);
      }
      if (i > 0 && payloadSize > this._maxPayload) {
        return this.writeBuffer.slice(0, i);
      }
      payloadSize += 2;
    }
    return this.writeBuffer;
  }
  /**
   * Checks whether the heartbeat timer has expired but the socket has not yet been notified.
   *
   * Note: this method is private for now because it does not really fit the WebSocket API, but if we put it in the
   * `write()` method then the message would not be buffered by the Socket.IO client.
   *
   * @return {boolean}
   * @private
   */
  /* private */
  _hasPingExpired() {
    if (!this._pingTimeoutTime)
      return true;
    const hasExpired = Date.now() > this._pingTimeoutTime;
    if (hasExpired) {
      this._pingTimeoutTime = 0;
      nextTick(() => {
        this._onClose("ping timeout");
      }, this.setTimeoutFn);
    }
    return hasExpired;
  }
  /**
   * Sends a message.
   *
   * @param {String} msg - message.
   * @param {Object} options.
   * @param {Function} fn - callback function.
   * @return {Socket} for chaining.
   */
  write(msg, options, fn) {
    this._sendPacket("message", msg, options, fn);
    return this;
  }
  /**
   * Sends a message. Alias of {@link Socket#write}.
   *
   * @param {String} msg - message.
   * @param {Object} options.
   * @param {Function} fn - callback function.
   * @return {Socket} for chaining.
   */
  send(msg, options, fn) {
    this._sendPacket("message", msg, options, fn);
    return this;
  }
  /**
   * Sends a packet.
   *
   * @param {String} type - packet type.
   * @param {String} data.
   * @param {Object} options.
   * @param {Function} fn - callback function.
   * @private
   */
  _sendPacket(type, data, options, fn) {
    if ("function" === typeof data) {
      fn = data;
      data = void 0;
    }
    if ("function" === typeof options) {
      fn = options;
      options = null;
    }
    if ("closing" === this.readyState || "closed" === this.readyState) {
      return;
    }
    options = options || {};
    options.compress = false !== options.compress;
    const packet = {
      type,
      data,
      options
    };
    this.emitReserved("packetCreate", packet);
    this.writeBuffer.push(packet);
    if (fn)
      this.once("flush", fn);
    this.flush();
  }
  /**
   * Closes the connection.
   */
  close() {
    const close = () => {
      this._onClose("forced close");
      this.transport.close();
    };
    const cleanupAndClose = () => {
      this.off("upgrade", cleanupAndClose);
      this.off("upgradeError", cleanupAndClose);
      close();
    };
    const waitForUpgrade = () => {
      this.once("upgrade", cleanupAndClose);
      this.once("upgradeError", cleanupAndClose);
    };
    if ("opening" === this.readyState || "open" === this.readyState) {
      this.readyState = "closing";
      if (this.writeBuffer.length) {
        this.once("drain", () => {
          if (this.upgrading) {
            waitForUpgrade();
          } else {
            close();
          }
        });
      } else if (this.upgrading) {
        waitForUpgrade();
      } else {
        close();
      }
    }
    return this;
  }
  /**
   * Called upon transport error
   *
   * @private
   */
  _onError(err2) {
    SocketWithoutUpgrade.priorWebsocketSuccess = false;
    if (this.opts.tryAllTransports && this.transports.length > 1 && this.readyState === "opening") {
      this.transports.shift();
      return this._open();
    }
    this.emitReserved("error", err2);
    this._onClose("transport error", err2);
  }
  /**
   * Called upon transport close.
   *
   * @private
   */
  _onClose(reason, description) {
    if ("opening" === this.readyState || "open" === this.readyState || "closing" === this.readyState) {
      this.clearTimeoutFn(this._pingTimeoutTimer);
      this.transport.removeAllListeners("close");
      this.transport.close();
      this.transport.removeAllListeners();
      if (withEventListeners) {
        if (this._beforeunloadEventListener) {
          removeEventListener("beforeunload", this._beforeunloadEventListener, false);
        }
        if (this._offlineEventListener) {
          const i = OFFLINE_EVENT_LISTENERS.indexOf(this._offlineEventListener);
          if (i !== -1) {
            OFFLINE_EVENT_LISTENERS.splice(i, 1);
          }
        }
      }
      this.readyState = "closed";
      this.id = null;
      this.emitReserved("close", reason, description);
      this.writeBuffer = [];
      this._prevBufferLen = 0;
    }
  }
}
SocketWithoutUpgrade.protocol = protocol;
class SocketWithUpgrade extends SocketWithoutUpgrade {
  constructor() {
    super(...arguments);
    this._upgrades = [];
  }
  onOpen() {
    super.onOpen();
    if ("open" === this.readyState && this.opts.upgrade) {
      for (let i = 0; i < this._upgrades.length; i++) {
        this._probe(this._upgrades[i]);
      }
    }
  }
  /**
   * Probes a transport.
   *
   * @param {String} name - transport name
   * @private
   */
  _probe(name) {
    let transport = this.createTransport(name);
    let failed = false;
    SocketWithoutUpgrade.priorWebsocketSuccess = false;
    const onTransportOpen = () => {
      if (failed)
        return;
      transport.send([{ type: "ping", data: "probe" }]);
      transport.once("packet", (msg) => {
        if (failed)
          return;
        if ("pong" === msg.type && "probe" === msg.data) {
          this.upgrading = true;
          this.emitReserved("upgrading", transport);
          if (!transport)
            return;
          SocketWithoutUpgrade.priorWebsocketSuccess = "websocket" === transport.name;
          this.transport.pause(() => {
            if (failed)
              return;
            if ("closed" === this.readyState)
              return;
            cleanup();
            this.setTransport(transport);
            transport.send([{ type: "upgrade" }]);
            this.emitReserved("upgrade", transport);
            transport = null;
            this.upgrading = false;
            this.flush();
          });
        } else {
          const err2 = new Error("probe error");
          err2.transport = transport.name;
          this.emitReserved("upgradeError", err2);
        }
      });
    };
    function freezeTransport() {
      if (failed)
        return;
      failed = true;
      cleanup();
      transport.close();
      transport = null;
    }
    const onerror = (err2) => {
      const error = new Error("probe error: " + err2);
      error.transport = transport.name;
      freezeTransport();
      this.emitReserved("upgradeError", error);
    };
    function onTransportClose() {
      onerror("transport closed");
    }
    function onclose() {
      onerror("socket closed");
    }
    function onupgrade(to) {
      if (transport && to.name !== transport.name) {
        freezeTransport();
      }
    }
    const cleanup = () => {
      transport.removeListener("open", onTransportOpen);
      transport.removeListener("error", onerror);
      transport.removeListener("close", onTransportClose);
      this.off("close", onclose);
      this.off("upgrading", onupgrade);
    };
    transport.once("open", onTransportOpen);
    transport.once("error", onerror);
    transport.once("close", onTransportClose);
    this.once("close", onclose);
    this.once("upgrading", onupgrade);
    if (this._upgrades.indexOf("webtransport") !== -1 && name !== "webtransport") {
      this.setTimeoutFn(() => {
        if (!failed) {
          transport.open();
        }
      }, 200);
    } else {
      transport.open();
    }
  }
  onHandshake(data) {
    this._upgrades = this._filterUpgrades(data.upgrades);
    super.onHandshake(data);
  }
  /**
   * Filters upgrades, returning only those matching client transports.
   *
   * @param {Array} upgrades - server upgrades
   * @private
   */
  _filterUpgrades(upgrades) {
    const filteredUpgrades = [];
    for (let i = 0; i < upgrades.length; i++) {
      if (~this.transports.indexOf(upgrades[i]))
        filteredUpgrades.push(upgrades[i]);
    }
    return filteredUpgrades;
  }
}
let Socket$1 = class Socket extends SocketWithUpgrade {
  constructor(uri, opts = {}) {
    const o = typeof uri === "object" ? uri : opts;
    if (!o.transports || o.transports && typeof o.transports[0] === "string") {
      o.transports = (o.transports || ["polling", "websocket", "webtransport"]).map((transportName) => transports[transportName]).filter((t2) => !!t2);
    }
    super(uri, o);
  }
};
function url(uri, path = "", loc) {
  let obj = uri;
  loc = loc || typeof location !== "undefined" && location;
  if (null == uri)
    uri = loc.protocol + "//" + loc.host;
  if (typeof uri === "string") {
    if ("/" === uri.charAt(0)) {
      if ("/" === uri.charAt(1)) {
        uri = loc.protocol + uri;
      } else {
        uri = loc.host + uri;
      }
    }
    if (!/^(https?|wss?):\/\//.test(uri)) {
      if ("undefined" !== typeof loc) {
        uri = loc.protocol + "//" + uri;
      } else {
        uri = "https://" + uri;
      }
    }
    obj = parse(uri);
  }
  if (!obj.port) {
    if (/^(http|ws)$/.test(obj.protocol)) {
      obj.port = "80";
    } else if (/^(http|ws)s$/.test(obj.protocol)) {
      obj.port = "443";
    }
  }
  obj.path = obj.path || "/";
  const ipv6 = obj.host.indexOf(":") !== -1;
  const host = ipv6 ? "[" + obj.host + "]" : obj.host;
  obj.id = obj.protocol + "://" + host + ":" + obj.port + path;
  obj.href = obj.protocol + "://" + host + (loc && loc.port === obj.port ? "" : ":" + obj.port);
  return obj;
}
const withNativeArrayBuffer = typeof ArrayBuffer === "function";
const isView = (obj) => {
  return typeof ArrayBuffer.isView === "function" ? ArrayBuffer.isView(obj) : obj.buffer instanceof ArrayBuffer;
};
const toString = Object.prototype.toString;
const withNativeBlob = typeof Blob === "function" || typeof Blob !== "undefined" && toString.call(Blob) === "[object BlobConstructor]";
const withNativeFile = typeof File === "function" || typeof File !== "undefined" && toString.call(File) === "[object FileConstructor]";
function isBinary(obj) {
  return withNativeArrayBuffer && (obj instanceof ArrayBuffer || isView(obj)) || withNativeBlob && obj instanceof Blob || withNativeFile && obj instanceof File;
}
function hasBinary(obj, toJSON) {
  if (!obj || typeof obj !== "object") {
    return false;
  }
  if (Array.isArray(obj)) {
    for (let i = 0, l2 = obj.length; i < l2; i++) {
      if (hasBinary(obj[i])) {
        return true;
      }
    }
    return false;
  }
  if (isBinary(obj)) {
    return true;
  }
  if (obj.toJSON && typeof obj.toJSON === "function" && arguments.length === 1) {
    return hasBinary(obj.toJSON(), true);
  }
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key) && hasBinary(obj[key])) {
      return true;
    }
  }
  return false;
}
function deconstructPacket(packet) {
  const buffers = [];
  const packetData = packet.data;
  const pack = packet;
  pack.data = _deconstructPacket(packetData, buffers);
  pack.attachments = buffers.length;
  return { packet: pack, buffers };
}
function _deconstructPacket(data, buffers) {
  if (!data)
    return data;
  if (isBinary(data)) {
    const placeholder = { _placeholder: true, num: buffers.length };
    buffers.push(data);
    return placeholder;
  } else if (Array.isArray(data)) {
    const newData = new Array(data.length);
    for (let i = 0; i < data.length; i++) {
      newData[i] = _deconstructPacket(data[i], buffers);
    }
    return newData;
  } else if (typeof data === "object" && !(data instanceof Date)) {
    const newData = {};
    for (const key in data) {
      if (Object.prototype.hasOwnProperty.call(data, key)) {
        newData[key] = _deconstructPacket(data[key], buffers);
      }
    }
    return newData;
  }
  return data;
}
function reconstructPacket(packet, buffers) {
  packet.data = _reconstructPacket(packet.data, buffers);
  delete packet.attachments;
  return packet;
}
function _reconstructPacket(data, buffers) {
  if (!data)
    return data;
  if (data && data._placeholder === true) {
    const isIndexValid = typeof data.num === "number" && data.num >= 0 && data.num < buffers.length;
    if (isIndexValid) {
      return buffers[data.num];
    } else {
      throw new Error("illegal attachments");
    }
  } else if (Array.isArray(data)) {
    for (let i = 0; i < data.length; i++) {
      data[i] = _reconstructPacket(data[i], buffers);
    }
  } else if (typeof data === "object") {
    for (const key in data) {
      if (Object.prototype.hasOwnProperty.call(data, key)) {
        data[key] = _reconstructPacket(data[key], buffers);
      }
    }
  }
  return data;
}
const RESERVED_EVENTS$1 = [
  "connect",
  // used on the client side
  "connect_error",
  // used on the client side
  "disconnect",
  // used on both sides
  "disconnecting",
  // used on the server side
  "newListener",
  // used by the Node.js EventEmitter
  "removeListener"
  // used by the Node.js EventEmitter
];
var PacketType;
(function(PacketType2) {
  PacketType2[PacketType2["CONNECT"] = 0] = "CONNECT";
  PacketType2[PacketType2["DISCONNECT"] = 1] = "DISCONNECT";
  PacketType2[PacketType2["EVENT"] = 2] = "EVENT";
  PacketType2[PacketType2["ACK"] = 3] = "ACK";
  PacketType2[PacketType2["CONNECT_ERROR"] = 4] = "CONNECT_ERROR";
  PacketType2[PacketType2["BINARY_EVENT"] = 5] = "BINARY_EVENT";
  PacketType2[PacketType2["BINARY_ACK"] = 6] = "BINARY_ACK";
})(PacketType || (PacketType = {}));
class Encoder {
  /**
   * Encoder constructor
   *
   * @param {function} replacer - custom replacer to pass down to JSON.parse
   */
  constructor(replacer) {
    this.replacer = replacer;
  }
  /**
   * Encode a packet as a single string if non-binary, or as a
   * buffer sequence, depending on packet type.
   *
   * @param {Object} obj - packet object
   */
  encode(obj) {
    if (obj.type === PacketType.EVENT || obj.type === PacketType.ACK) {
      if (hasBinary(obj)) {
        return this.encodeAsBinary({
          type: obj.type === PacketType.EVENT ? PacketType.BINARY_EVENT : PacketType.BINARY_ACK,
          nsp: obj.nsp,
          data: obj.data,
          id: obj.id
        });
      }
    }
    return [this.encodeAsString(obj)];
  }
  /**
   * Encode packet as string.
   */
  encodeAsString(obj) {
    let str = "" + obj.type;
    if (obj.type === PacketType.BINARY_EVENT || obj.type === PacketType.BINARY_ACK) {
      str += obj.attachments + "-";
    }
    if (obj.nsp && "/" !== obj.nsp) {
      str += obj.nsp + ",";
    }
    if (null != obj.id) {
      str += obj.id;
    }
    if (null != obj.data) {
      str += JSON.stringify(obj.data, this.replacer);
    }
    return str;
  }
  /**
   * Encode packet as 'buffer sequence' by removing blobs, and
   * deconstructing packet into object with placeholders and
   * a list of buffers.
   */
  encodeAsBinary(obj) {
    const deconstruction = deconstructPacket(obj);
    const pack = this.encodeAsString(deconstruction.packet);
    const buffers = deconstruction.buffers;
    buffers.unshift(pack);
    return buffers;
  }
}
class Decoder extends Emitter {
  /**
   * Decoder constructor
   */
  constructor(opts) {
    super();
    this.opts = Object.assign({
      reviver: void 0,
      maxAttachments: 10
    }, typeof opts === "function" ? { reviver: opts } : opts);
  }
  /**
   * Decodes an encoded packet string into packet JSON.
   *
   * @param {String} obj - encoded packet
   */
  add(obj) {
    let packet;
    if (typeof obj === "string") {
      if (this.reconstructor) {
        throw new Error("got plaintext data when reconstructing a packet");
      }
      packet = this.decodeString(obj);
      const isBinaryEvent = packet.type === PacketType.BINARY_EVENT;
      if (isBinaryEvent || packet.type === PacketType.BINARY_ACK) {
        packet.type = isBinaryEvent ? PacketType.EVENT : PacketType.ACK;
        this.reconstructor = new BinaryReconstructor(packet);
        if (packet.attachments === 0) {
          super.emitReserved("decoded", packet);
        }
      } else {
        super.emitReserved("decoded", packet);
      }
    } else if (isBinary(obj) || obj.base64) {
      if (!this.reconstructor) {
        throw new Error("got binary data when not reconstructing a packet");
      } else {
        packet = this.reconstructor.takeBinaryData(obj);
        if (packet) {
          this.reconstructor = null;
          super.emitReserved("decoded", packet);
        }
      }
    } else {
      throw new Error("Unknown type: " + obj);
    }
  }
  /**
   * Decode a packet String (JSON data)
   *
   * @param {String} str
   * @return {Object} packet
   */
  decodeString(str) {
    let i = 0;
    const p2 = {
      type: Number(str.charAt(0))
    };
    if (PacketType[p2.type] === void 0) {
      throw new Error("unknown packet type " + p2.type);
    }
    if (p2.type === PacketType.BINARY_EVENT || p2.type === PacketType.BINARY_ACK) {
      const start = i + 1;
      while (str.charAt(++i) !== "-" && i != str.length) {
      }
      const buf = str.substring(start, i);
      if (buf != Number(buf) || str.charAt(i) !== "-") {
        throw new Error("Illegal attachments");
      }
      const n2 = Number(buf);
      if (!isInteger(n2) || n2 < 0) {
        throw new Error("Illegal attachments");
      } else if (n2 > this.opts.maxAttachments) {
        throw new Error("too many attachments");
      }
      p2.attachments = n2;
    }
    if ("/" === str.charAt(i + 1)) {
      const start = i + 1;
      while (++i) {
        const c = str.charAt(i);
        if ("," === c)
          break;
        if (i === str.length)
          break;
      }
      p2.nsp = str.substring(start, i);
    } else {
      p2.nsp = "/";
    }
    const next = str.charAt(i + 1);
    if ("" !== next && Number(next) == next) {
      const start = i + 1;
      while (++i) {
        const c = str.charAt(i);
        if (null == c || Number(c) != c) {
          --i;
          break;
        }
        if (i === str.length)
          break;
      }
      p2.id = Number(str.substring(start, i + 1));
    }
    if (str.charAt(++i)) {
      const payload = this.tryParse(str.substr(i));
      if (Decoder.isPayloadValid(p2.type, payload)) {
        p2.data = payload;
      } else {
        throw new Error("invalid payload");
      }
    }
    return p2;
  }
  tryParse(str) {
    try {
      return JSON.parse(str, this.opts.reviver);
    } catch (e) {
      return false;
    }
  }
  static isPayloadValid(type, payload) {
    switch (type) {
      case PacketType.CONNECT:
        return isObject(payload);
      case PacketType.DISCONNECT:
        return payload === void 0;
      case PacketType.CONNECT_ERROR:
        return typeof payload === "string" || isObject(payload);
      case PacketType.EVENT:
      case PacketType.BINARY_EVENT:
        return Array.isArray(payload) && (typeof payload[0] === "number" || typeof payload[0] === "string" && RESERVED_EVENTS$1.indexOf(payload[0]) === -1);
      case PacketType.ACK:
      case PacketType.BINARY_ACK:
        return Array.isArray(payload);
    }
  }
  /**
   * Deallocates a parser's resources
   */
  destroy() {
    if (this.reconstructor) {
      this.reconstructor.finishedReconstruction();
      this.reconstructor = null;
    }
  }
}
class BinaryReconstructor {
  constructor(packet) {
    this.packet = packet;
    this.buffers = [];
    this.reconPack = packet;
  }
  /**
   * Method to be called when binary data received from connection
   * after a BINARY_EVENT packet.
   *
   * @param {Buffer | ArrayBuffer} binData - the raw binary data received
   * @return {null | Object} returns null if more binary data is expected or
   *   a reconstructed packet object if all buffers have been received.
   */
  takeBinaryData(binData) {
    this.buffers.push(binData);
    if (this.buffers.length === this.reconPack.attachments) {
      const packet = reconstructPacket(this.reconPack, this.buffers);
      this.finishedReconstruction();
      return packet;
    }
    return null;
  }
  /**
   * Cleans up binary packet reconstruction variables.
   */
  finishedReconstruction() {
    this.reconPack = null;
    this.buffers = [];
  }
}
const isInteger = Number.isInteger || function(value2) {
  return typeof value2 === "number" && isFinite(value2) && Math.floor(value2) === value2;
};
function isObject(value2) {
  return Object.prototype.toString.call(value2) === "[object Object]";
}
const parser = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Decoder,
  Encoder,
  get PacketType() {
    return PacketType;
  }
}, Symbol.toStringTag, { value: "Module" }));
function on(obj, ev, fn) {
  obj.on(ev, fn);
  return function subDestroy() {
    obj.off(ev, fn);
  };
}
const RESERVED_EVENTS = Object.freeze({
  connect: 1,
  connect_error: 1,
  disconnect: 1,
  disconnecting: 1,
  // EventEmitter reserved events: https://nodejs.org/api/events.html#events_event_newlistener
  newListener: 1,
  removeListener: 1
});
class Socket2 extends Emitter {
  /**
   * `Socket` constructor.
   */
  constructor(io, nsp, opts) {
    super();
    this.connected = false;
    this.recovered = false;
    this.receiveBuffer = [];
    this.sendBuffer = [];
    this._queue = [];
    this._queueSeq = 0;
    this.ids = 0;
    this.acks = {};
    this.flags = {};
    this.io = io;
    this.nsp = nsp;
    if (opts && opts.auth) {
      this.auth = opts.auth;
    }
    this._opts = Object.assign({}, opts);
    if (this.io._autoConnect)
      this.open();
  }
  /**
   * Whether the socket is currently disconnected
   *
   * @example
   * const socket = io();
   *
   * socket.on("connect", () => {
   *   console.log(socket.disconnected); // false
   * });
   *
   * socket.on("disconnect", () => {
   *   console.log(socket.disconnected); // true
   * });
   */
  get disconnected() {
    return !this.connected;
  }
  /**
   * Subscribe to open, close and packet events
   *
   * @private
   */
  subEvents() {
    if (this.subs)
      return;
    const io = this.io;
    this.subs = [
      on(io, "open", this.onopen.bind(this)),
      on(io, "packet", this.onpacket.bind(this)),
      on(io, "error", this.onerror.bind(this)),
      on(io, "close", this.onclose.bind(this))
    ];
  }
  /**
   * Whether the Socket will try to reconnect when its Manager connects or reconnects.
   *
   * @example
   * const socket = io();
   *
   * console.log(socket.active); // true
   *
   * socket.on("disconnect", (reason) => {
   *   if (reason === "io server disconnect") {
   *     // the disconnection was initiated by the server, you need to manually reconnect
   *     console.log(socket.active); // false
   *   }
   *   // else the socket will automatically try to reconnect
   *   console.log(socket.active); // true
   * });
   */
  get active() {
    return !!this.subs;
  }
  /**
   * "Opens" the socket.
   *
   * @example
   * const socket = io({
   *   autoConnect: false
   * });
   *
   * socket.connect();
   */
  connect() {
    if (this.connected)
      return this;
    this.subEvents();
    if (!this.io["_reconnecting"])
      this.io.open();
    if ("open" === this.io._readyState)
      this.onopen();
    return this;
  }
  /**
   * Alias for {@link connect()}.
   */
  open() {
    return this.connect();
  }
  /**
   * Sends a `message` event.
   *
   * This method mimics the WebSocket.send() method.
   *
   * @see https://developer.mozilla.org/en-US/docs/Web/API/WebSocket/send
   *
   * @example
   * socket.send("hello");
   *
   * // this is equivalent to
   * socket.emit("message", "hello");
   *
   * @return self
   */
  send(...args) {
    args.unshift("message");
    this.emit.apply(this, args);
    return this;
  }
  /**
   * Override `emit`.
   * If the event is in `events`, it's emitted normally.
   *
   * @example
   * socket.emit("hello", "world");
   *
   * // all serializable datastructures are supported (no need to call JSON.stringify)
   * socket.emit("hello", 1, "2", { 3: ["4"], 5: Uint8Array.from([6]) });
   *
   * // with an acknowledgement from the server
   * socket.emit("hello", "world", (val) => {
   *   // ...
   * });
   *
   * @return self
   */
  emit(ev, ...args) {
    var _a2, _b2, _c;
    if (RESERVED_EVENTS.hasOwnProperty(ev)) {
      throw new Error('"' + ev.toString() + '" is a reserved event name');
    }
    args.unshift(ev);
    if (this._opts.retries && !this.flags.fromQueue && !this.flags.volatile) {
      this._addToQueue(args);
      return this;
    }
    const packet = {
      type: PacketType.EVENT,
      data: args
    };
    packet.options = {};
    packet.options.compress = this.flags.compress !== false;
    if ("function" === typeof args[args.length - 1]) {
      const id2 = this.ids++;
      const ack = args.pop();
      this._registerAckCallback(id2, ack);
      packet.id = id2;
    }
    const isTransportWritable = (_b2 = (_a2 = this.io.engine) === null || _a2 === void 0 ? void 0 : _a2.transport) === null || _b2 === void 0 ? void 0 : _b2.writable;
    const isConnected = this.connected && !((_c = this.io.engine) === null || _c === void 0 ? void 0 : _c._hasPingExpired());
    const discardPacket = this.flags.volatile && !isTransportWritable;
    if (discardPacket) ;
    else if (isConnected) {
      this.notifyOutgoingListeners(packet);
      this.packet(packet);
    } else {
      this.sendBuffer.push(packet);
    }
    this.flags = {};
    return this;
  }
  /**
   * @private
   */
  _registerAckCallback(id2, ack) {
    var _a2;
    const timeout = (_a2 = this.flags.timeout) !== null && _a2 !== void 0 ? _a2 : this._opts.ackTimeout;
    if (timeout === void 0) {
      this.acks[id2] = ack;
      return;
    }
    const timer2 = this.io.setTimeoutFn(() => {
      delete this.acks[id2];
      for (let i = 0; i < this.sendBuffer.length; i++) {
        if (this.sendBuffer[i].id === id2) {
          this.sendBuffer.splice(i, 1);
        }
      }
      ack.call(this, new Error("operation has timed out"));
    }, timeout);
    const fn = (...args) => {
      this.io.clearTimeoutFn(timer2);
      ack.apply(this, args);
    };
    fn.withError = true;
    this.acks[id2] = fn;
  }
  /**
   * Emits an event and waits for an acknowledgement
   *
   * @example
   * // without timeout
   * const response = await socket.emitWithAck("hello", "world");
   *
   * // with a specific timeout
   * try {
   *   const response = await socket.timeout(1000).emitWithAck("hello", "world");
   * } catch (err) {
   *   // the server did not acknowledge the event in the given delay
   * }
   *
   * @return a Promise that will be fulfilled when the server acknowledges the event
   */
  emitWithAck(ev, ...args) {
    return new Promise((resolve, reject) => {
      const fn = (arg1, arg2) => {
        return arg1 ? reject(arg1) : resolve(arg2);
      };
      fn.withError = true;
      args.push(fn);
      this.emit(ev, ...args);
    });
  }
  /**
   * Add the packet to the queue.
   * @param args
   * @private
   */
  _addToQueue(args) {
    let ack;
    if (typeof args[args.length - 1] === "function") {
      ack = args.pop();
    }
    const packet = {
      id: this._queueSeq++,
      tryCount: 0,
      pending: false,
      args,
      flags: Object.assign({ fromQueue: true }, this.flags)
    };
    args.push((err2, ...responseArgs) => {
      if (packet !== this._queue[0]) ;
      const hasError = err2 !== null;
      if (hasError) {
        if (packet.tryCount > this._opts.retries) {
          this._queue.shift();
          if (ack) {
            ack(err2);
          }
        }
      } else {
        this._queue.shift();
        if (ack) {
          ack(null, ...responseArgs);
        }
      }
      packet.pending = false;
      return this._drainQueue();
    });
    this._queue.push(packet);
    this._drainQueue();
  }
  /**
   * Send the first packet of the queue, and wait for an acknowledgement from the server.
   * @param force - whether to resend a packet that has not been acknowledged yet
   *
   * @private
   */
  _drainQueue(force = false) {
    if (!this.connected || this._queue.length === 0) {
      return;
    }
    const packet = this._queue[0];
    if (packet.pending && !force) {
      return;
    }
    packet.pending = true;
    packet.tryCount++;
    this.flags = packet.flags;
    this.emit.apply(this, packet.args);
  }
  /**
   * Sends a packet.
   *
   * @param packet
   * @private
   */
  packet(packet) {
    packet.nsp = this.nsp;
    this.io._packet(packet);
  }
  /**
   * Called upon engine `open`.
   *
   * @private
   */
  onopen() {
    if (typeof this.auth == "function") {
      this.auth((data) => {
        this._sendConnectPacket(data);
      });
    } else {
      this._sendConnectPacket(this.auth);
    }
  }
  /**
   * Sends a CONNECT packet to initiate the Socket.IO session.
   *
   * @param data
   * @private
   */
  _sendConnectPacket(data) {
    this.packet({
      type: PacketType.CONNECT,
      data: this._pid ? Object.assign({ pid: this._pid, offset: this._lastOffset }, data) : data
    });
  }
  /**
   * Called upon engine or manager `error`.
   *
   * @param err
   * @private
   */
  onerror(err2) {
    if (!this.connected) {
      this.emitReserved("connect_error", err2);
    }
  }
  /**
   * Called upon engine `close`.
   *
   * @param reason
   * @param description
   * @private
   */
  onclose(reason, description) {
    this.connected = false;
    delete this.id;
    this.emitReserved("disconnect", reason, description);
    this._clearAcks();
  }
  /**
   * Clears the acknowledgement handlers upon disconnection, since the client will never receive an acknowledgement from
   * the server.
   *
   * @private
   */
  _clearAcks() {
    Object.keys(this.acks).forEach((id2) => {
      const isBuffered = this.sendBuffer.some((packet) => String(packet.id) === id2);
      if (!isBuffered) {
        const ack = this.acks[id2];
        delete this.acks[id2];
        if (ack.withError) {
          ack.call(this, new Error("socket has been disconnected"));
        }
      }
    });
  }
  /**
   * Called with socket packet.
   *
   * @param packet
   * @private
   */
  onpacket(packet) {
    const sameNamespace = packet.nsp === this.nsp;
    if (!sameNamespace)
      return;
    switch (packet.type) {
      case PacketType.CONNECT:
        if (packet.data && packet.data.sid) {
          this.onconnect(packet.data.sid, packet.data.pid);
        } else {
          this.emitReserved("connect_error", new Error("It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)"));
        }
        break;
      case PacketType.EVENT:
      case PacketType.BINARY_EVENT:
        this.onevent(packet);
        break;
      case PacketType.ACK:
      case PacketType.BINARY_ACK:
        this.onack(packet);
        break;
      case PacketType.DISCONNECT:
        this.ondisconnect();
        break;
      case PacketType.CONNECT_ERROR:
        this.destroy();
        const err2 = new Error(packet.data.message);
        err2.data = packet.data.data;
        this.emitReserved("connect_error", err2);
        break;
    }
  }
  /**
   * Called upon a server event.
   *
   * @param packet
   * @private
   */
  onevent(packet) {
    const args = packet.data || [];
    if (null != packet.id) {
      args.push(this.ack(packet.id));
    }
    if (this.connected) {
      this.emitEvent(args);
    } else {
      this.receiveBuffer.push(Object.freeze(args));
    }
  }
  emitEvent(args) {
    if (this._anyListeners && this._anyListeners.length) {
      const listeners2 = this._anyListeners.slice();
      for (const listener of listeners2) {
        listener.apply(this, args);
      }
    }
    super.emit.apply(this, args);
    if (this._pid && args.length && typeof args[args.length - 1] === "string") {
      this._lastOffset = args[args.length - 1];
    }
  }
  /**
   * Produces an ack callback to emit with an event.
   *
   * @private
   */
  ack(id2) {
    const self2 = this;
    let sent = false;
    return function(...args) {
      if (sent)
        return;
      sent = true;
      self2.packet({
        type: PacketType.ACK,
        id: id2,
        data: args
      });
    };
  }
  /**
   * Called upon a server acknowledgement.
   *
   * @param packet
   * @private
   */
  onack(packet) {
    const ack = this.acks[packet.id];
    if (typeof ack !== "function") {
      return;
    }
    delete this.acks[packet.id];
    if (ack.withError) {
      packet.data.unshift(null);
    }
    ack.apply(this, packet.data);
  }
  /**
   * Called upon server connect.
   *
   * @private
   */
  onconnect(id2, pid) {
    this.id = id2;
    this.recovered = pid && this._pid === pid;
    this._pid = pid;
    this.connected = true;
    this.emitBuffered();
    this._drainQueue(true);
    this.emitReserved("connect");
  }
  /**
   * Emit buffered events (received and emitted).
   *
   * @private
   */
  emitBuffered() {
    this.receiveBuffer.forEach((args) => this.emitEvent(args));
    this.receiveBuffer = [];
    this.sendBuffer.forEach((packet) => {
      this.notifyOutgoingListeners(packet);
      this.packet(packet);
    });
    this.sendBuffer = [];
  }
  /**
   * Called upon server disconnect.
   *
   * @private
   */
  ondisconnect() {
    this.destroy();
    this.onclose("io server disconnect");
  }
  /**
   * Called upon forced client/server side disconnections,
   * this method ensures the manager stops tracking us and
   * that reconnections don't get triggered for this.
   *
   * @private
   */
  destroy() {
    if (this.subs) {
      this.subs.forEach((subDestroy) => subDestroy());
      this.subs = void 0;
    }
    this.io["_destroy"](this);
  }
  /**
   * Disconnects the socket manually. In that case, the socket will not try to reconnect.
   *
   * If this is the last active Socket instance of the {@link Manager}, the low-level connection will be closed.
   *
   * @example
   * const socket = io();
   *
   * socket.on("disconnect", (reason) => {
   *   // console.log(reason); prints "io client disconnect"
   * });
   *
   * socket.disconnect();
   *
   * @return self
   */
  disconnect() {
    if (this.connected) {
      this.packet({ type: PacketType.DISCONNECT });
    }
    this.destroy();
    if (this.connected) {
      this.onclose("io client disconnect");
    }
    return this;
  }
  /**
   * Alias for {@link disconnect()}.
   *
   * @return self
   */
  close() {
    return this.disconnect();
  }
  /**
   * Sets the compress flag.
   *
   * @example
   * socket.compress(false).emit("hello");
   *
   * @param compress - if `true`, compresses the sending data
   * @return self
   */
  compress(compress) {
    this.flags.compress = compress;
    return this;
  }
  /**
   * Sets a modifier for a subsequent event emission that the event message will be dropped when this socket is not
   * ready to send messages.
   *
   * @example
   * socket.volatile.emit("hello"); // the server may or may not receive it
   *
   * @returns self
   */
  get volatile() {
    this.flags.volatile = true;
    return this;
  }
  /**
   * Sets a modifier for a subsequent event emission that the callback will be called with an error when the
   * given number of milliseconds have elapsed without an acknowledgement from the server:
   *
   * @example
   * socket.timeout(5000).emit("my-event", (err) => {
   *   if (err) {
   *     // the server did not acknowledge the event in the given delay
   *   }
   * });
   *
   * @returns self
   */
  timeout(timeout) {
    this.flags.timeout = timeout;
    return this;
  }
  /**
   * Adds a listener that will be fired when any event is emitted. The event name is passed as the first argument to the
   * callback.
   *
   * @example
   * socket.onAny((event, ...args) => {
   *   console.log(`got ${event}`);
   * });
   *
   * @param listener
   */
  onAny(listener) {
    this._anyListeners = this._anyListeners || [];
    this._anyListeners.push(listener);
    return this;
  }
  /**
   * Adds a listener that will be fired when any event is emitted. The event name is passed as the first argument to the
   * callback. The listener is added to the beginning of the listeners array.
   *
   * @example
   * socket.prependAny((event, ...args) => {
   *   console.log(`got event ${event}`);
   * });
   *
   * @param listener
   */
  prependAny(listener) {
    this._anyListeners = this._anyListeners || [];
    this._anyListeners.unshift(listener);
    return this;
  }
  /**
   * Removes the listener that will be fired when any event is emitted.
   *
   * @example
   * const catchAllListener = (event, ...args) => {
   *   console.log(`got event ${event}`);
   * }
   *
   * socket.onAny(catchAllListener);
   *
   * // remove a specific listener
   * socket.offAny(catchAllListener);
   *
   * // or remove all listeners
   * socket.offAny();
   *
   * @param listener
   */
  offAny(listener) {
    if (!this._anyListeners) {
      return this;
    }
    if (listener) {
      const listeners2 = this._anyListeners;
      for (let i = 0; i < listeners2.length; i++) {
        if (listener === listeners2[i]) {
          listeners2.splice(i, 1);
          return this;
        }
      }
    } else {
      this._anyListeners = [];
    }
    return this;
  }
  /**
   * Returns an array of listeners that are listening for any event that is specified. This array can be manipulated,
   * e.g. to remove listeners.
   */
  listenersAny() {
    return this._anyListeners || [];
  }
  /**
   * Adds a listener that will be fired when any event is emitted. The event name is passed as the first argument to the
   * callback.
   *
   * Note: acknowledgements sent to the server are not included.
   *
   * @example
   * socket.onAnyOutgoing((event, ...args) => {
   *   console.log(`sent event ${event}`);
   * });
   *
   * @param listener
   */
  onAnyOutgoing(listener) {
    this._anyOutgoingListeners = this._anyOutgoingListeners || [];
    this._anyOutgoingListeners.push(listener);
    return this;
  }
  /**
   * Adds a listener that will be fired when any event is emitted. The event name is passed as the first argument to the
   * callback. The listener is added to the beginning of the listeners array.
   *
   * Note: acknowledgements sent to the server are not included.
   *
   * @example
   * socket.prependAnyOutgoing((event, ...args) => {
   *   console.log(`sent event ${event}`);
   * });
   *
   * @param listener
   */
  prependAnyOutgoing(listener) {
    this._anyOutgoingListeners = this._anyOutgoingListeners || [];
    this._anyOutgoingListeners.unshift(listener);
    return this;
  }
  /**
   * Removes the listener that will be fired when any event is emitted.
   *
   * @example
   * const catchAllListener = (event, ...args) => {
   *   console.log(`sent event ${event}`);
   * }
   *
   * socket.onAnyOutgoing(catchAllListener);
   *
   * // remove a specific listener
   * socket.offAnyOutgoing(catchAllListener);
   *
   * // or remove all listeners
   * socket.offAnyOutgoing();
   *
   * @param [listener] - the catch-all listener (optional)
   */
  offAnyOutgoing(listener) {
    if (!this._anyOutgoingListeners) {
      return this;
    }
    if (listener) {
      const listeners2 = this._anyOutgoingListeners;
      for (let i = 0; i < listeners2.length; i++) {
        if (listener === listeners2[i]) {
          listeners2.splice(i, 1);
          return this;
        }
      }
    } else {
      this._anyOutgoingListeners = [];
    }
    return this;
  }
  /**
   * Returns an array of listeners that are listening for any event that is specified. This array can be manipulated,
   * e.g. to remove listeners.
   */
  listenersAnyOutgoing() {
    return this._anyOutgoingListeners || [];
  }
  /**
   * Notify the listeners for each packet sent
   *
   * @param packet
   *
   * @private
   */
  notifyOutgoingListeners(packet) {
    if (this._anyOutgoingListeners && this._anyOutgoingListeners.length) {
      const listeners2 = this._anyOutgoingListeners.slice();
      for (const listener of listeners2) {
        listener.apply(this, packet.data);
      }
    }
  }
}
function Backoff(opts) {
  opts = opts || {};
  this.ms = opts.min || 100;
  this.max = opts.max || 1e4;
  this.factor = opts.factor || 2;
  this.jitter = opts.jitter > 0 && opts.jitter <= 1 ? opts.jitter : 0;
  this.attempts = 0;
}
Backoff.prototype.duration = function() {
  var ms = this.ms * Math.pow(this.factor, this.attempts++);
  if (this.jitter) {
    var rand = Math.random();
    var deviation = Math.floor(rand * this.jitter * ms);
    ms = (Math.floor(rand * 10) & 1) == 0 ? ms - deviation : ms + deviation;
  }
  return Math.min(ms, this.max) | 0;
};
Backoff.prototype.reset = function() {
  this.attempts = 0;
};
Backoff.prototype.setMin = function(min) {
  this.ms = min;
};
Backoff.prototype.setMax = function(max2) {
  this.max = max2;
};
Backoff.prototype.setJitter = function(jitter) {
  this.jitter = jitter;
};
class Manager extends Emitter {
  constructor(uri, opts) {
    var _a2;
    super();
    this.nsps = {};
    this.subs = [];
    if (uri && "object" === typeof uri) {
      opts = uri;
      uri = void 0;
    }
    opts = opts || {};
    opts.path = opts.path || "/socket.io";
    this.opts = opts;
    installTimerFunctions(this, opts);
    this.reconnection(opts.reconnection !== false);
    this.reconnectionAttempts(opts.reconnectionAttempts || Infinity);
    this.reconnectionDelay(opts.reconnectionDelay || 1e3);
    this.reconnectionDelayMax(opts.reconnectionDelayMax || 5e3);
    this.randomizationFactor((_a2 = opts.randomizationFactor) !== null && _a2 !== void 0 ? _a2 : 0.5);
    this.backoff = new Backoff({
      min: this.reconnectionDelay(),
      max: this.reconnectionDelayMax(),
      jitter: this.randomizationFactor()
    });
    this.timeout(null == opts.timeout ? 2e4 : opts.timeout);
    this._readyState = "closed";
    this.uri = uri;
    const _parser = opts.parser || parser;
    this.encoder = new _parser.Encoder();
    this.decoder = new _parser.Decoder();
    this._autoConnect = opts.autoConnect !== false;
    if (this._autoConnect)
      this.open();
  }
  reconnection(v2) {
    if (!arguments.length)
      return this._reconnection;
    this._reconnection = !!v2;
    if (!v2) {
      this.skipReconnect = true;
    }
    return this;
  }
  reconnectionAttempts(v2) {
    if (v2 === void 0)
      return this._reconnectionAttempts;
    this._reconnectionAttempts = v2;
    return this;
  }
  reconnectionDelay(v2) {
    var _a2;
    if (v2 === void 0)
      return this._reconnectionDelay;
    this._reconnectionDelay = v2;
    (_a2 = this.backoff) === null || _a2 === void 0 ? void 0 : _a2.setMin(v2);
    return this;
  }
  randomizationFactor(v2) {
    var _a2;
    if (v2 === void 0)
      return this._randomizationFactor;
    this._randomizationFactor = v2;
    (_a2 = this.backoff) === null || _a2 === void 0 ? void 0 : _a2.setJitter(v2);
    return this;
  }
  reconnectionDelayMax(v2) {
    var _a2;
    if (v2 === void 0)
      return this._reconnectionDelayMax;
    this._reconnectionDelayMax = v2;
    (_a2 = this.backoff) === null || _a2 === void 0 ? void 0 : _a2.setMax(v2);
    return this;
  }
  timeout(v2) {
    if (!arguments.length)
      return this._timeout;
    this._timeout = v2;
    return this;
  }
  /**
   * Starts trying to reconnect if reconnection is enabled and we have not
   * started reconnecting yet
   *
   * @private
   */
  maybeReconnectOnOpen() {
    if (!this._reconnecting && this._reconnection && this.backoff.attempts === 0) {
      this.reconnect();
    }
  }
  /**
   * Sets the current transport `socket`.
   *
   * @param {Function} fn - optional, callback
   * @return self
   * @public
   */
  open(fn) {
    if (~this._readyState.indexOf("open"))
      return this;
    this.engine = new Socket$1(this.uri, this.opts);
    const socket2 = this.engine;
    const self2 = this;
    this._readyState = "opening";
    this.skipReconnect = false;
    const openSubDestroy = on(socket2, "open", function() {
      self2.onopen();
      fn && fn();
    });
    const onError = (err2) => {
      this.cleanup();
      this._readyState = "closed";
      this.emitReserved("error", err2);
      if (fn) {
        fn(err2);
      } else {
        this.maybeReconnectOnOpen();
      }
    };
    const errorSub = on(socket2, "error", onError);
    if (false !== this._timeout) {
      const timeout = this._timeout;
      const timer2 = this.setTimeoutFn(() => {
        openSubDestroy();
        onError(new Error("timeout"));
        socket2.close();
      }, timeout);
      if (this.opts.autoUnref) {
        timer2.unref();
      }
      this.subs.push(() => {
        this.clearTimeoutFn(timer2);
      });
    }
    this.subs.push(openSubDestroy);
    this.subs.push(errorSub);
    return this;
  }
  /**
   * Alias for open()
   *
   * @return self
   * @public
   */
  connect(fn) {
    return this.open(fn);
  }
  /**
   * Called upon transport open.
   *
   * @private
   */
  onopen() {
    this.cleanup();
    this._readyState = "open";
    this.emitReserved("open");
    const socket2 = this.engine;
    this.subs.push(
      on(socket2, "ping", this.onping.bind(this)),
      on(socket2, "data", this.ondata.bind(this)),
      on(socket2, "error", this.onerror.bind(this)),
      on(socket2, "close", this.onclose.bind(this)),
      // @ts-ignore
      on(this.decoder, "decoded", this.ondecoded.bind(this))
    );
  }
  /**
   * Called upon a ping.
   *
   * @private
   */
  onping() {
    this.emitReserved("ping");
  }
  /**
   * Called with data.
   *
   * @private
   */
  ondata(data) {
    try {
      this.decoder.add(data);
    } catch (e) {
      this.onclose("parse error", e);
    }
  }
  /**
   * Called when parser fully decodes a packet.
   *
   * @private
   */
  ondecoded(packet) {
    nextTick(() => {
      this.emitReserved("packet", packet);
    }, this.setTimeoutFn);
  }
  /**
   * Called upon socket error.
   *
   * @private
   */
  onerror(err2) {
    this.emitReserved("error", err2);
  }
  /**
   * Creates a new socket for the given `nsp`.
   *
   * @return {Socket}
   * @public
   */
  socket(nsp, opts) {
    let socket2 = this.nsps[nsp];
    if (!socket2) {
      socket2 = new Socket2(this, nsp, opts);
      this.nsps[nsp] = socket2;
    } else if (this._autoConnect && !socket2.active) {
      socket2.connect();
    }
    return socket2;
  }
  /**
   * Called upon a socket close.
   *
   * @param socket
   * @private
   */
  _destroy(socket2) {
    const nsps = Object.keys(this.nsps);
    for (const nsp of nsps) {
      const socket3 = this.nsps[nsp];
      if (socket3.active) {
        return;
      }
    }
    this._close();
  }
  /**
   * Writes a packet.
   *
   * @param packet
   * @private
   */
  _packet(packet) {
    const encodedPackets = this.encoder.encode(packet);
    for (let i = 0; i < encodedPackets.length; i++) {
      this.engine.write(encodedPackets[i], packet.options);
    }
  }
  /**
   * Clean up transport subscriptions and packet buffer.
   *
   * @private
   */
  cleanup() {
    this.subs.forEach((subDestroy) => subDestroy());
    this.subs.length = 0;
    this.decoder.destroy();
  }
  /**
   * Close the current socket.
   *
   * @private
   */
  _close() {
    this.skipReconnect = true;
    this._reconnecting = false;
    this.onclose("forced close");
  }
  /**
   * Alias for close()
   *
   * @private
   */
  disconnect() {
    return this._close();
  }
  /**
   * Called when:
   *
   * - the low-level engine is closed
   * - the parser encountered a badly formatted packet
   * - all sockets are disconnected
   *
   * @private
   */
  onclose(reason, description) {
    var _a2;
    this.cleanup();
    (_a2 = this.engine) === null || _a2 === void 0 ? void 0 : _a2.close();
    this.backoff.reset();
    this._readyState = "closed";
    this.emitReserved("close", reason, description);
    if (this._reconnection && !this.skipReconnect) {
      this.reconnect();
    }
  }
  /**
   * Attempt a reconnection.
   *
   * @private
   */
  reconnect() {
    if (this._reconnecting || this.skipReconnect)
      return this;
    const self2 = this;
    if (this.backoff.attempts >= this._reconnectionAttempts) {
      this.backoff.reset();
      this.emitReserved("reconnect_failed");
      this._reconnecting = false;
    } else {
      const delay = this.backoff.duration();
      this._reconnecting = true;
      const timer2 = this.setTimeoutFn(() => {
        if (self2.skipReconnect)
          return;
        this.emitReserved("reconnect_attempt", self2.backoff.attempts);
        if (self2.skipReconnect)
          return;
        self2.open((err2) => {
          if (err2) {
            self2._reconnecting = false;
            self2.reconnect();
            this.emitReserved("reconnect_error", err2);
          } else {
            self2.onreconnect();
          }
        });
      }, delay);
      if (this.opts.autoUnref) {
        timer2.unref();
      }
      this.subs.push(() => {
        this.clearTimeoutFn(timer2);
      });
    }
  }
  /**
   * Called upon successful reconnect.
   *
   * @private
   */
  onreconnect() {
    const attempt = this.backoff.attempts;
    this._reconnecting = false;
    this.backoff.reset();
    this.emitReserved("reconnect", attempt);
  }
}
const cache = {};
function lookup(uri, opts) {
  if (typeof uri === "object") {
    opts = uri;
    uri = void 0;
  }
  opts = opts || {};
  const parsed = url(uri, opts.path || "/socket.io");
  const source = parsed.source;
  const id2 = parsed.id;
  const path = parsed.path;
  const sameNamespace = cache[id2] && path in cache[id2]["nsps"];
  const newConnection = opts.forceNew || opts["force new connection"] || false === opts.multiplex || sameNamespace;
  let io;
  if (newConnection) {
    io = new Manager(source, opts);
  } else {
    if (!cache[id2]) {
      cache[id2] = new Manager(source, opts);
    }
    io = cache[id2];
  }
  if (parsed.query && !opts.query) {
    opts.query = parsed.queryKey;
  }
  return io.socket(parsed.path, opts);
}
Object.assign(lookup, {
  Manager,
  Socket: Socket2,
  io: lookup,
  connect: lookup
});
const PLAYER_ID_KEY = "orpg-player-id";
const SERVER_URL_KEY = "orpg-server-url";
const AUTH_TOKEN_KEY = "orpg-auth-token";
const DEFAULT_SERVER_URL = "";
const ACK_TIMEOUT_MS = 8e3;
const JOIN_ACK_TIMEOUT_MS = 9e4;
function getAuthToken() {
  return localStorage.getItem(AUTH_TOKEN_KEY) || "";
}
function setAuthToken(token) {
  if (token) localStorage.setItem(AUTH_TOKEN_KEY, token);
  else localStorage.removeItem(AUTH_TOKEN_KEY);
}
function getPlayerId() {
  let id2 = localStorage.getItem(PLAYER_ID_KEY);
  if (!id2) {
    if (typeof crypto.randomUUID === "function") {
      id2 = crypto.randomUUID();
    } else {
      const b = crypto.getRandomValues(new Uint8Array(16));
      b[6] = b[6] & 15 | 64;
      b[8] = b[8] & 63 | 128;
      const hex = Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("");
      id2 = `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
    }
    localStorage.setItem(PLAYER_ID_KEY, id2);
  }
  return id2;
}
function getServerUrl() {
  return (localStorage.getItem(SERVER_URL_KEY) || DEFAULT_SERVER_URL).replace(/\/+$/, "");
}
function setServerUrl(url2) {
  const v2 = url2.trim().replace(/\/+$/, "");
  if (v2) localStorage.setItem(SERVER_URL_KEY, v2);
  else localStorage.removeItem(SERVER_URL_KEY);
}
function connect() {
  return lookup(getServerUrl(), {
    auth: { token: getAuthToken(), playerId: getPlayerId() },
    // 전송: 웹소켓 우선(지속 연결 안정성) + 폴링 폴백(웹소켓 차단 네트워크 대비).
    // 단일 호스트라 폴링 스티키 세션이 필요 없고, 웹소켓은 엔진 핑/퐁으로 계속 살아 있어 프록시의
    // 롱폴링 요청 제한(예: ~100초 엣지 타임아웃)에 걸리지 않는다.
    // 웹소켓 업그레이드가 막힌 망(방화벽·VPN·일부 학교/회사망)은 tryAllTransports 로 폴링 폴백.
    transports: ["websocket", "polling"],
    tryAllTransports: true,
    // 한 번 웹소켓으로 업그레이드되면 다음 연결도 바로 웹소켓을 시도한다(polling 왕복·업그레이드 핸드셰이크 생략).
    rememberUpgrade: true,
    autoConnect: true,
    reconnection: true,
    // 재접속 백오프 — 기본 상한(5s)은 끊김이 반복될 때 너무 빨리 재시도해, 매 재시도가 무거운 풀 재입장(스냅샷
    // 재수신·하이드레이션)을 유발하며 끊김 루프를 가속한다. 상한을 20s 로 올려(지터 0.5) 폭주를 완화한다.
    reconnectionDelay: 1e3,
    reconnectionDelayMax: 2e4,
    randomizationFactor: 0.5
  });
}
function emitWithAck(emit, timeoutMs = ACK_TIMEOUT_MS) {
  return new Promise((resolve) => {
    let done = false;
    const finish = (res) => {
      if (done) return;
      done = true;
      clearTimeout(timer2);
      resolve(res);
    };
    const timer2 = setTimeout(() => finish({ ok: false, error: "서버 응답 시간 초과" }), timeoutMs);
    emit((res) => finish(res));
  });
}
function createRoom(socket2, req) {
  return emitWithAck((cb2) => socket2.emit("room:create", req, cb2), JOIN_ACK_TIMEOUT_MS);
}
function joinRoom(socket2, req) {
  return emitWithAck((cb2) => socket2.emit("room:join", req, cb2), JOIN_ACK_TIMEOUT_MS);
}
function listRooms(socket2) {
  return emitWithAck((cb2) => socket2.emit("room:list", cb2));
}
function enterRoom(socket2, req) {
  return emitWithAck((cb2) => socket2.emit("room:enter", req, cb2), JOIN_ACK_TIMEOUT_MS);
}
function setRoomMeta(socket2, req) {
  return emitWithAck((cb2) => socket2.emit("room:setMeta", req, cb2));
}
function deleteRoomReq(socket2, roomId) {
  return emitWithAck((cb2) => socket2.emit("room:delete", { roomId }, cb2));
}
function leaveRoomMembership(socket2, roomId) {
  return emitWithAck((cb2) => socket2.emit("room:leaveMembership", { roomId }, cb2));
}
function absentMembers(socket2) {
  return emitWithAck((cb2) => socket2.emit("room:absentMembers", cb2));
}
function duplicateRoomReq(socket2, roomId) {
  return emitWithAck((cb2) => socket2.emit("room:duplicate", { roomId }, cb2));
}
function clearRoomChat(socket2, roomId) {
  return emitWithAck((cb2) => socket2.emit("room:clearChat", { roomId }, cb2));
}
function setRoomGm(socket2, playerId, gm) {
  return emitWithAck((cb2) => socket2.emit("room:gm:set", { playerId, gm }, cb2));
}
function transferRoomGm(socket2, playerId) {
  return emitWithAck((cb2) => socket2.emit("room:gm:transfer", { playerId }, cb2));
}
function sendChat(socket2, req) {
  socket2.emit("chat:send", req);
}
function sendRoll(socket2, req) {
  socket2.emit("chat:roll", req);
}
function sendLuck(socket2, req) {
  socket2.emit("chat:luck", req);
}
function sendStat(socket2, req) {
  socket2.emit("chat:stat", req);
}
function sendChoice(socket2, prompt, options, colors) {
  socket2.emit("chat:choice", { prompt, options, ...colors ?? {} });
}
function selectChoice(socket2, messageId, optionId) {
  socket2.emit("choice:select", { messageId, optionId });
}
function editChat(socket2, id2, text) {
  socket2.emit("chat:edit", { id: id2, text });
}
function deleteChat(socket2, id2) {
  socket2.emit("chat:delete", { id: id2 });
}
function olderChat(socket2, cursor, limit) {
  return emitWithAck((cb2) => socket2.emit("chat:older", { ...cursor ? { cursor } : {}, limit }, cb2));
}
function sendTyping(socket2, typing, channel, groupId) {
  socket2.emit("chat:typing", { typing, channel, groupId });
}
function leaveRoom(socket2) {
  socket2.emit("room:leave");
}
function setPresenceStatus(socket2, status) {
  socket2.emit("presence:set", { status });
}
function updateCharacter(socket2, req) {
  socket2.emit("char:update", req);
}
function updateIdentity(socket2, req) {
  socket2.emit("char:identity", req);
}
function poolCharacter(socket2, req) {
  socket2.emit("char:pool", req);
}
function updateExpression(socket2, index2) {
  socket2.emit("char:expr", { index: index2 });
}
function saveCharacter(socket2, char) {
  socket2.emit("char:save", char);
}
function deleteCharacter(socket2, id2) {
  socket2.emit("char:delete", { id: id2 });
}
function requestSheet(socket2, playerId) {
  socket2.emit("sheet:request", { playerId });
}
function editSheet(socket2, targetPlayerId, character) {
  socket2.emit("sheet:edit", { targetPlayerId, character });
}
function addRoomChar(socket2, charId) {
  socket2.emit("room:char:add", { charId });
}
function removeRoomChar(socket2, charId) {
  socket2.emit("room:char:remove", { charId });
}
function grantChar(socket2, targetPlayerId, record) {
  socket2.emit("room:char:grant", { targetPlayerId, record });
}
function revokeChar(socket2, targetPlayerId, charId) {
  socket2.emit("room:char:revoke", { targetPlayerId, charId });
}
function kickPlayer(socket2, playerId) {
  socket2.emit("room:kick", { playerId });
}
function setAppearance(socket2, ap) {
  socket2.emit("room:appearance", ap);
}
function setRoomCutIn(socket2, image, level) {
  socket2.emit("room:cutin", { image, level });
}
function forceView(socket2, view, mapId, targets2) {
  socket2.emit("room:view", targets2 && targets2.length ? { view, mapId, targets: targets2 } : { view, mapId });
}
function reportView(socket2, mapId, view) {
  socket2.emit("room:where", { mapId, view });
}
function setRoomDim(socket2, color) {
  socket2.emit("room:dim", { color });
}
function setRoomLuck(socket2, enabled) {
  socket2.emit("room:luck", { enabled });
}
function setRoomLock(socket2, locked) {
  socket2.emit("room:lock", { locked });
}
function setRoomVnOverlay(socket2, enabled) {
  socket2.emit("room:vnoverlay", { enabled });
}
function setRoomPlObjects(socket2, enabled) {
  socket2.emit("room:plobjects", { enabled });
}
function setRoomGmSeeWhispers(socket2, enabled) {
  socket2.emit("room:gmwhisper", { enabled });
}
function setRoomMadness(socket2, tables) {
  socket2.emit("room:madness", tables);
}
function setBgm(socket2, t2) {
  socket2.emit("bgm:set", t2);
}
function controlBgm(socket2, req) {
  socket2.emit("bgm:control", req);
}
function clearBgm(socket2, trackId) {
  socket2.emit("bgm:clear", trackId ? { trackId } : {});
}
function replaceBgm(socket2, tracks) {
  socket2.emit("bgm:replace", { tracks });
}
function seekBgm(socket2, req) {
  socket2.emit("bgm:seek", req);
}
function setCombat(socket2, state) {
  socket2.emit("combat:set", state);
}
function createChannel(socket2, name, members) {
  socket2.emit("channel:create", { name, members });
}
function removeChannel(socket2, id2) {
  socket2.emit("channel:remove", { id: id2 });
}
function loadRoom(socket2, req) {
  socket2.emit("room:load", req);
}
function upsertHandout(socket2, req) {
  socket2.emit("handout:upsert", req);
}
function deleteHandout(socket2, id2) {
  socket2.emit("handout:delete", { id: id2 });
}
function focusHandout(socket2, id2) {
  socket2.emit("handout:focus", { id: id2 });
}
function reorderHandout(socket2, id2, beforeId) {
  socket2.emit("handout:reorder", { id: id2, beforeId });
}
function createMap(socket2, name, baseMapId) {
  socket2.emit("map:create", { name, baseMapId });
}
function duplicateMap(socket2, mapId) {
  socket2.emit("map:duplicate", { mapId });
}
function saveSlot(socket2, name) {
  socket2.emit("map:save", { name });
}
function loadSlot(socket2, slotId) {
  socket2.emit("map:load", { slotId });
}
function deleteSlot(socket2, slotId) {
  socket2.emit("map:slotdelete", { slotId });
}
function upsertDeck(socket2, req) {
  socket2.emit("deck:upsert", req);
}
function deleteDeck(socket2, id2) {
  socket2.emit("deck:delete", { id: id2 });
}
function shuffleDeck(socket2, id2) {
  socket2.emit("deck:shuffle", { id: id2 });
}
function drawDeck(socket2, id2, count, secret) {
  socket2.emit("deck:draw", { id: id2, count, secret });
}
function setVisualCard(socket2, card2) {
  socket2.emit("card:set", card2);
}
function deleteVisualCard(socket2, id2) {
  socket2.emit("card:delete", { id: id2 });
}
function playVisualCard(socket2, id2) {
  socket2.emit("card:play", { id: id2 });
}
function triggerTokenCard(socket2, mapId, tokenId) {
  socket2.emit("card:trigger", { mapId, tokenId });
}
function importMaps(socket2, maps, globalTokens = []) {
  socket2.emit("map:import", { maps, globalTokens });
}
function setMapMeta(socket2, mapId, meta) {
  socket2.emit("map:meta", { mapId, crossfade: meta.crossfade });
}
function setMapLayerVis(socket2, mapId, hidden) {
  socket2.emit("map:layervis", { mapId, hidden });
}
function setMapBgm(socket2, mapId, op) {
  socket2.emit("map:bgm", { mapId, op });
}
function deleteMap(socket2, mapId) {
  socket2.emit("map:delete", { mapId });
}
function renameMap(socket2, mapId, name) {
  socket2.emit("map:rename", { mapId, name });
}
function activateMap(socket2, mapId) {
  socket2.emit("map:activate", { mapId });
}
function setBackground(socket2, mapId, bg2) {
  socket2.emit("map:background", { mapId, bg: bg2 });
}
function setVnBackground(socket2, mapId, image) {
  socket2.emit("map:vnbg", { mapId, image });
}
function setVnBgBlur(socket2, mapId, blur) {
  socket2.emit("map:vnbgblur", { mapId, blur });
}
function setMapBgColor(socket2, mapId, color) {
  socket2.emit("map:bgcolor", { mapId, color });
}
function setMapBackdrop(socket2, mapId, backdrop) {
  socket2.emit("map:backdrop", { mapId, backdrop });
}
function setVnLayers(socket2, mapId, layers) {
  socket2.emit("map:vnlayers", { mapId, layers });
}
function setGrid(socket2, mapId, grid) {
  socket2.emit("map:grid", { mapId, grid });
}
function upsertToken(socket2, req) {
  socket2.emit("token:upsert", req);
}
function placeTokenPl(socket2, req) {
  socket2.emit("token:place:pl", req);
}
function moveToken(socket2, req) {
  socket2.emit("token:move", req);
}
function rotateToken(socket2, mapId, id2, rotation) {
  socket2.emit("token:rotate", { mapId, id: id2, rotation });
}
function resizeToken(socket2, mapId, id2, size) {
  socket2.emit("token:resize", { mapId, id: id2, size });
}
function setTokenImageIndex(socket2, mapId, id2, index2) {
  socket2.emit("token:imageindex", { mapId, id: id2, index: index2 });
}
function removeToken(socket2, mapId, id2) {
  socket2.emit("token:remove", { mapId, id: id2 });
}
function reorderToken(socket2, mapId, id2, req) {
  socket2.emit("token:reorder", { mapId, id: id2, ...req });
}
function drawStroke(socket2, mapId, stroke) {
  socket2.emit("map:draw", {
    mapId,
    id: stroke.id,
    points: stroke.points,
    width: stroke.width,
    color: stroke.color
  });
}
function eraseStroke(socket2, mapId, strokeId) {
  socket2.emit("map:draw:erase", { mapId, strokeId });
}
function clearDrawings(socket2, mapId) {
  socket2.emit("map:draw:clear", { mapId });
}
function upsertText(socket2, req) {
  socket2.emit("map:text", req);
}
function moveText(socket2, mapId, id2, x, y2) {
  socket2.emit("map:text:move", { mapId, id: id2, x, y: y2 });
}
function removeText(socket2, mapId, id2) {
  socket2.emit("map:text:remove", { mapId, id: id2 });
}
function clearTexts(socket2, mapId) {
  socket2.emit("map:text:clear", { mapId });
}
function pingMap(socket2, mapId, x, y2, color) {
  socket2.emit("map:ping", { mapId, x, y: y2, color });
}
const ERR_UNREACHABLE = "서버에 연결할 수 없습니다.";
const MIN_SERVER_VERSION = "2026-08-12";
const RECOMMENDED_SERVER_VERSION = "2026-08-30";
function outdatedServerError(status, legacyRoute) {
  if (status === 404 && !legacyRoute)
    return "서버에 이 기능이 없습니다(HTTP 404). 서버를 업데이트해 주세요.";
  return `서버가 비정상 응답을 반환했습니다(HTTP ${status}). 서버 주소·실행 상태를 확인하세요.`;
}
async function postServerJson(path, body, unreachableMsg = ERR_UNREACHABLE, opts) {
  let res;
  try {
    res = await fetch(getServerUrl() + path, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body)
    });
  } catch {
    return { ok: false, error: unreachableMsg };
  }
  try {
    return await res.json();
  } catch {
    return { ok: false, error: outdatedServerError(res.status, opts?.legacyRoute) };
  }
}
async function checkServerVersion() {
  const url2 = getServerUrl();
  try {
    const res = await fetch(url2 + "/health");
    if (!res.ok) return null;
    const j = await res.json();
    if (!j.ok) return null;
    const ver = typeof j.ver === "string" ? j.ver : null;
    return { ver, url: url2, tooOld: !ver || ver < MIN_SERVER_VERSION, behind: !ver || ver < RECOMMENDED_SERVER_VERSION };
  } catch {
    return null;
  }
}
const AUTOLOGIN_FLAG = "orpg-autologin";
function isAutoLoginSupported() {
  return !!window.api?.autoLogin;
}
function isAutoLoginEnabled() {
  try {
    return localStorage.getItem(AUTOLOGIN_FLAG) === "1";
  } catch {
    return false;
  }
}
async function getAutoLogin() {
  try {
    return await window.api?.autoLogin?.get?.() ?? null;
  } catch {
    return null;
  }
}
async function enableAutoLogin(rec) {
  try {
    const res = await window.api?.autoLogin?.set?.(rec);
    if (res?.ok) {
      localStorage.setItem(AUTOLOGIN_FLAG, "1");
      return true;
    }
  } catch {
  }
  try {
    localStorage.removeItem(AUTOLOGIN_FLAG);
  } catch {
  }
  return false;
}
async function clearAutoLogin() {
  try {
    await window.api?.autoLogin?.clear?.();
  } catch {
  }
  try {
    localStorage.removeItem(AUTOLOGIN_FLAG);
  } catch {
  }
}
const AUTH_UNREACHABLE = "서버에 연결할 수 없습니다. 서버 주소·실행 상태를 확인하세요.";
async function postAuth(path, body) {
  return postServerJson(path, body, AUTH_UNREACHABLE, { legacyRoute: true });
}
const useAuthStore = create()(
  persist(
    (set, get) => ({
      account: null,
      loading: false,
      error: null,
      isAdmin: () => get().account?.role === "admin",
      isGuest: () => get().account?.role === "guest",
      isMember: () => {
        const r2 = get().account?.role;
        return r2 === "member" || r2 === "admin";
      },
      applyRole: (role) => {
        const a = get().account;
        if (a && a.role !== role) set({ account: { ...a, role } });
      },
      applyUsername: (username) => {
        const a = get().account;
        if (a && a.username !== username) set({ account: { ...a, username } });
      },
      login: async (username, password) => {
        set({ loading: true, error: null });
        const r2 = await postAuth("/auth/login", { username: username.trim(), password });
        if (r2.ok) {
          setAuthToken(r2.token);
          set({ account: r2.account, loading: false, error: null });
          return true;
        }
        set({ loading: false, error: r2.error });
        return false;
      },
      signup: async (username, password) => {
        set({ loading: true, error: null });
        const r2 = await postAuth("/auth/signup", { username: username.trim(), password });
        if (r2.ok) {
          setAuthToken(r2.token);
          set({ account: r2.account, loading: false, error: null });
          return true;
        }
        set({ loading: false, error: r2.error });
        return false;
      },
      resume: async () => {
        const token = getAuthToken();
        if (!token) return false;
        let res;
        try {
          res = await fetch(getServerUrl() + "/auth/me", { headers: { authorization: "Bearer " + token } });
        } catch {
          return false;
        }
        if (res.status === 401) {
          if (getAuthToken() === token) setAuthToken("");
          return false;
        }
        if (!res.ok) return false;
        try {
          const r2 = await res.json();
          if (r2.ok && r2.account) {
            if (get().account) return true;
            set({ account: r2.account, error: null });
            return true;
          }
        } catch {
        }
        return false;
      },
      updateProfile: async (patch) => {
        set({ loading: true, error: null });
        const r2 = await postServerJson("/auth/profile", { token: getAuthToken(), ...patch }, AUTH_UNREACHABLE, {
          legacyRoute: true
        });
        if (r2.ok) {
          set({ account: r2.account, loading: false, error: null });
          return true;
        }
        set({ loading: false, error: r2.error });
        return false;
      },
      deleteAccount: async (password) => {
        const r2 = await postServerJson(
          "/auth/delete",
          { token: getAuthToken(), password },
          AUTH_UNREACHABLE,
          { legacyRoute: true }
        );
        if (r2.ok) {
          const deletedId = get().account?.id;
          setAuthToken("");
          void clearAutoLogin();
          set({ account: null, error: null });
          if (deletedId)
            void __vitePreload(() => Promise.resolve().then(() => useLobbyStore$1), true ? void 0 : void 0, import.meta.url).then((m2) => m2.purgeLobbyForDeletedAccount(deletedId));
          return { ok: true };
        }
        return { ok: false, error: r2.error || "탈퇴에 실패했습니다." };
      },
      changePassword: async (current, next) => {
        const r2 = await postServerJson(
          "/auth/password",
          { token: getAuthToken(), current, next },
          AUTH_UNREACHABLE
        );
        if (r2.ok && isAutoLoginEnabled()) {
          const stored2 = await getAutoLogin();
          const norm = (v2) => v2.trim().toLowerCase();
          const mine = !!stored2 && norm(stored2.username) === norm(get().account?.username ?? "");
          if (mine && !await enableAutoLogin({ ...stored2, password: next })) await clearAutoLogin();
        }
        return r2.ok ? { ok: true } : { ok: false, error: r2.error || "비밀번호를 바꾸지 못했습니다." };
      },
      logout: () => {
        setAuthToken("");
        void clearAutoLogin();
        set({ account: null, error: null });
      },
      clearError: () => set({ error: null })
    }),
    // account 를 영속하지 않음 — 매 실행마다 로그인 화면으로 시작하고, 로그인은 그때그때 새로 한다.
    { name: "orpg-auth", partialize: () => ({}) }
  )
);
const DB_NAME$5 = "orpg-lobby-media";
const STORE$3 = "images";
const TRACKS_STORE = "tracks";
const LOGS_STORE = "logs";
const VERSION$4 = 3;
function hasIDB$2() {
  return typeof indexedDB !== "undefined";
}
let dbPromise$4 = null;
function openDb$4() {
  if (dbPromise$4) return dbPromise$4;
  const p2 = new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME$5, VERSION$4);
    req.onupgradeneeded = () => {
      const db2 = req.result;
      if (!db2.objectStoreNames.contains(STORE$3)) db2.createObjectStore(STORE$3, { keyPath: "id" });
      if (!db2.objectStoreNames.contains(TRACKS_STORE)) db2.createObjectStore(TRACKS_STORE, { keyPath: "id" });
      if (!db2.objectStoreNames.contains(LOGS_STORE)) db2.createObjectStore(LOGS_STORE, { keyPath: "id" });
    };
    req.onsuccess = () => {
      const db2 = req.result;
      db2.onclose = () => {
        if (dbPromise$4 === p2) dbPromise$4 = null;
      };
      db2.onversionchange = () => {
        db2.close();
        if (dbPromise$4 === p2) dbPromise$4 = null;
      };
      resolve(db2);
    };
    req.onerror = () => reject(req.error ?? new Error("IndexedDB 열기 실패"));
  });
  dbPromise$4 = p2;
  p2.catch(() => {
    if (dbPromise$4 === p2) dbPromise$4 = null;
  });
  return p2;
}
function store$1(db2, mode, name = STORE$3) {
  return db2.transaction(name, mode).objectStore(name);
}
async function getAllLobbyImages() {
  if (!hasIDB$2()) return [];
  const db2 = await openDb$4();
  const all = await new Promise((resolve, reject) => {
    const req = store$1(db2, "readonly").getAll();
    req.onsuccess = () => resolve(req.result ?? []);
    req.onerror = () => reject(req.error);
  });
  return all.sort((a, b) => a.createdAt - b.createdAt);
}
async function getLobbyImages(ids) {
  if (!hasIDB$2() || ids.length === 0) return [];
  const db2 = await openDb$4();
  return new Promise((resolve, reject) => {
    const os = store$1(db2, "readonly");
    const out = [];
    let pending2 = ids.length;
    for (const id2 of ids) {
      const req = os.get(id2);
      req.onsuccess = () => {
        if (req.result) out.push(req.result);
        if (--pending2 === 0) resolve(out);
      };
      req.onerror = () => reject(req.error);
    }
  });
}
async function putLobbyImage(img) {
  if (!hasIDB$2()) return;
  const db2 = await openDb$4();
  await new Promise((resolve, reject) => {
    const req = store$1(db2, "readwrite").put(img);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}
async function deleteLobbyImage(id2) {
  if (!hasIDB$2()) return;
  const db2 = await openDb$4();
  await new Promise((resolve, reject) => {
    const req = store$1(db2, "readwrite").delete(id2);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}
async function getAllLobbyTracks() {
  if (!hasIDB$2()) return [];
  const db2 = await openDb$4();
  const all = await new Promise((resolve, reject) => {
    const req = store$1(db2, "readonly", TRACKS_STORE).getAll();
    req.onsuccess = () => resolve(req.result ?? []);
    req.onerror = () => reject(req.error);
  });
  return all.sort((a, b) => a.createdAt - b.createdAt);
}
async function putLobbyTrack(t2) {
  if (!hasIDB$2()) return;
  const db2 = await openDb$4();
  await new Promise((resolve, reject) => {
    const req = store$1(db2, "readwrite", TRACKS_STORE).put(t2);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}
async function deleteLobbyTrack(id2) {
  if (!hasIDB$2()) return;
  const db2 = await openDb$4();
  await new Promise((resolve, reject) => {
    const req = store$1(db2, "readwrite", TRACKS_STORE).delete(id2);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}
async function gcLobbyImages(keep, graceMs = 6e4) {
  if (!hasIDB$2()) return;
  const db2 = await openDb$4();
  const cutoff = Date.now() - graceMs;
  await new Promise((resolve, reject) => {
    const os = store$1(db2, "readwrite");
    const req = os.getAll();
    req.onsuccess = () => {
      for (const img of req.result ?? []) {
        if (!keep.has(img.id) && img.createdAt < cutoff) os.delete(img.id);
      }
      resolve();
    };
    req.onerror = () => reject(req.error);
  });
}
async function putLobbyLog(log) {
  if (!hasIDB$2()) return;
  const db2 = await openDb$4();
  await new Promise((resolve, reject) => {
    const req = store$1(db2, "readwrite", LOGS_STORE).put(log);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}
async function getAllLobbyLogs() {
  if (!hasIDB$2()) return [];
  const db2 = await openDb$4();
  const all = await new Promise((resolve, reject) => {
    const req = store$1(db2, "readonly", LOGS_STORE).getAll();
    req.onsuccess = () => resolve(req.result ?? []);
    req.onerror = () => reject(req.error);
  });
  return all.sort((a, b) => a.createdAt - b.createdAt);
}
async function replaceAllLobbyMedia(images, tracks, logs) {
  if (!hasIDB$2()) return;
  const db2 = await openDb$4();
  await new Promise((resolve, reject) => {
    const tx = db2.transaction([STORE$3, TRACKS_STORE, LOGS_STORE], "readwrite");
    const imgOs = tx.objectStore(STORE$3);
    const trkOs = tx.objectStore(TRACKS_STORE);
    const logOs = tx.objectStore(LOGS_STORE);
    imgOs.clear();
    for (const i of images) if (i?.id) imgOs.put(i);
    trkOs.clear();
    for (const t2 of tracks) if (t2?.id) trkOs.put(t2);
    logOs.clear();
    for (const l2 of logs) if (l2?.id) logOs.put(l2);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error);
  });
}
async function getLobbyLog(id2) {
  if (!hasIDB$2()) return void 0;
  const db2 = await openDb$4();
  return new Promise((resolve, reject) => {
    const req = store$1(db2, "readonly", LOGS_STORE).get(id2);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}
async function deleteLobbyLog(id2) {
  if (!hasIDB$2()) return;
  const db2 = await openDb$4();
  await new Promise((resolve, reject) => {
    const req = store$1(db2, "readwrite", LOGS_STORE).delete(id2);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}
async function gcLobbyLogs(keep, graceMs = 6e4) {
  if (!hasIDB$2()) return;
  const db2 = await openDb$4();
  const cutoff = Date.now() - graceMs;
  await new Promise((resolve, reject) => {
    const os = store$1(db2, "readwrite", LOGS_STORE);
    const req = os.getAll();
    req.onsuccess = () => {
      for (const log of req.result ?? []) {
        if (!keep.has(log.id) && log.createdAt < cutoff) os.delete(log.id);
      }
      resolve();
    };
    req.onerror = () => reject(req.error);
  });
}
function uid$1() {
  return "lt" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}
let musicEpoch = 0;
const volumeSaveTimers$1 = /* @__PURE__ */ new Map();
function persistTrackVolume$1(getTracks, id2) {
  const prev = volumeSaveTimers$1.get(id2);
  if (prev) clearTimeout(prev);
  volumeSaveTimers$1.set(
    id2,
    setTimeout(() => {
      volumeSaveTimers$1.delete(id2);
      const t2 = getTracks().find((x) => x.id === id2);
      if (t2) void putLobbyTrack(t2).catch(() => {
      });
    }, 400)
  );
}
function shuffleNext(len, cur) {
  if (len <= 1) return 0;
  let n2 = cur;
  while (n2 === cur) n2 = Math.floor(Math.random() * len);
  return n2;
}
const useLobbyMusicStore = create()(
  persist(
    (set, get) => ({
      tracks: [],
      loaded: false,
      currentId: null,
      playing: false,
      position: 0,
      duration: 0,
      seekReq: null,
      volume: 0.7,
      loop: "off",
      shuffle: false,
      autoplay: false,
      // 기본 꺼짐 — 쓰던 사람의 조용한 로비를 갑자기 시끄럽게 만들지 않는다
      blocked: false,
      pausedByUser: false,
      load: async () => {
        if (get().loaded) return;
        const epoch = musicEpoch;
        try {
          const tracks = await getAllLobbyTracks();
          if (epoch !== musicEpoch) return;
          set({ tracks, loaded: true });
        } catch {
          if (epoch === musicEpoch) set({ loaded: true });
        }
      },
      addTrack: async (title2, src, size) => {
        const t2 = { id: uid$1(), title: title2 || "무제", src, size, createdAt: Date.now() };
        try {
          await putLobbyTrack(t2);
        } catch {
        }
        set((s) => ({ tracks: [...s.tracks, t2] }));
      },
      removeTrack: async (id2) => {
        try {
          await deleteLobbyTrack(id2);
        } catch {
        }
        set((s) => {
          const tracks = s.tracks.filter((t2) => t2.id !== id2);
          if (s.currentId === id2) {
            return { tracks, currentId: tracks[0]?.id ?? null, playing: false, position: 0, duration: 0 };
          }
          return { tracks };
        });
      },
      renameTrack: async (id2, title2) => {
        const t2 = get().tracks.find((x) => x.id === id2);
        if (!t2) return;
        const next = { ...t2, title: title2.trim() || t2.title };
        try {
          await putLobbyTrack(next);
        } catch {
        }
        set((s) => ({ tracks: s.tracks.map((x) => x.id === id2 ? next : x) }));
      },
      setCover: async (id2, cover) => {
        const t2 = get().tracks.find((x) => x.id === id2);
        if (!t2) return;
        const next = { ...t2, cover: cover || void 0 };
        try {
          await putLobbyTrack(next);
        } catch {
        }
        set((s) => ({ tracks: s.tracks.map((x) => x.id === id2 ? next : x) }));
      },
      setTrackVolume: (id2, volume) => {
        const v2 = Math.max(0, Math.min(1, volume));
        set((s) => ({ tracks: s.tracks.map((t2) => t2.id === id2 ? { ...t2, volume: v2 } : t2) }));
        persistTrackVolume$1(() => get().tracks, id2);
      },
      flushTrackVolume: (id2) => {
        const timer2 = volumeSaveTimers$1.get(id2);
        if (!timer2) return;
        clearTimeout(timer2);
        volumeSaveTimers$1.delete(id2);
        const t2 = get().tracks.find((x) => x.id === id2);
        if (t2) void putLobbyTrack(t2).catch(() => {
        });
      },
      play: (id2) => {
        const { tracks, currentId } = get();
        if (!tracks.length) return;
        if (id2) {
          if (!tracks.some((t2) => t2.id === id2)) return;
          set({ currentId: id2, playing: true, position: 0, seekReq: 0, duration: 0, pausedByUser: false });
          return;
        }
        if (currentId) {
          set({ playing: true, pausedByUser: false });
          return;
        }
        set({ currentId: tracks[0].id, playing: true, position: 0, seekReq: 0, duration: 0, pausedByUser: false });
      },
      pause: () => set({ playing: false, pausedByUser: true }),
      toggle: () => {
        const { playing, currentId, tracks } = get();
        if (playing) set({ playing: false, pausedByUser: true });
        else if (currentId || tracks.length) get().play();
      },
      next: (auto = false) => {
        const { tracks, currentId, shuffle, loop } = get();
        if (!tracks.length) return;
        const idx = tracks.findIndex((t2) => t2.id === currentId);
        if (idx < 0) {
          set({ currentId: tracks[0].id, playing: true, position: 0, seekReq: 0, duration: 0 });
          return;
        }
        let n2;
        if (shuffle) {
          n2 = shuffleNext(tracks.length, idx);
        } else {
          n2 = idx + 1;
          if (n2 >= tracks.length) {
            if (auto && loop === "off") {
              set({ playing: false });
              return;
            }
            n2 = 0;
          }
        }
        set({ currentId: tracks[n2].id, playing: true, position: 0, seekReq: 0, duration: 0 });
      },
      prev: () => {
        const { tracks, currentId, position } = get();
        if (!tracks.length) return;
        const idx = tracks.findIndex((t2) => t2.id === currentId);
        if (idx >= 0 && position > 3) {
          set({ playing: true, seekReq: 0, position: 0 });
          return;
        }
        const p2 = idx <= 0 ? tracks.length - 1 : idx - 1;
        set({ currentId: tracks[p2].id, playing: true, position: 0, seekReq: 0, duration: 0 });
      },
      handleEnded: () => {
        if (get().loop === "one") {
          set({ seekReq: 0, playing: true, position: 0 });
          return;
        }
        get().next(true);
      },
      clearForAccountSwitch: () => {
        musicEpoch++;
        set({
          tracks: [],
          currentId: null,
          playing: false,
          position: 0,
          duration: 0,
          seekReq: null,
          loaded: false,
          blocked: false,
          pausedByUser: false
        });
      },
      seek: (pos) => set({ seekReq: pos, position: pos }),
      clearSeek: () => set({ seekReq: null }),
      setPosition: (position) => set({ position }),
      setDuration: (duration) => set({ duration }),
      setVolume: (v2) => set({ volume: Math.max(0, Math.min(1, v2)) }),
      cycleLoop: () => set((s) => ({ loop: s.loop === "off" ? "all" : s.loop === "all" ? "one" : "off" })),
      toggleShuffle: () => set((s) => ({ shuffle: !s.shuffle })),
      setAutoplay: (on2) => set({ autoplay: on2, ...on2 ? {} : { blocked: false } }),
      setBlocked: (on2) => set((s) => s.blocked === on2 ? {} : { blocked: on2 })
    }),
    {
      name: "orpg-lobby-music",
      version: 1,
      // 재생설정만 persist — 트랙은 lobbyDb(IndexedDB)에서 load, 재생상태는 런타임.
      // ⚠ 여기 넣는 값은 계정 보관함 스와프 대상이 아니라 '이 기기의 설정'이다(볼륨·반복과 같은 성격).
      partialize: (s) => ({ volume: s.volume, loop: s.loop, shuffle: s.shuffle, autoplay: s.autoplay })
    }
  )
);
function currentTrack(s) {
  return s.tracks.find((t2) => t2.id === s.currentId);
}
function isElectron() {
  return typeof window !== "undefined" && !!window.api;
}
function isIOS() {
  if (typeof navigator === "undefined") return false;
  return /iP(hone|ad|od)/.test(navigator.userAgent) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
}
function webDefaultServerUrl() {
  if (isElectron()) return "";
  const { protocol: protocol2, origin } = window.location;
  return protocol2 === "http:" || protocol2 === "https:" ? origin : "";
}
const QUERY = "(max-width: 768px)";
const mq = typeof window !== "undefined" && "matchMedia" in window ? window.matchMedia(QUERY) : null;
function isMobile() {
  if (isElectron()) return false;
  const w2 = typeof window === "undefined" ? 0 : window.innerWidth || document.documentElement.clientWidth || 0;
  if (w2 <= 0) return false;
  return !!mq?.matches;
}
let phoneDevice = null;
function isPhoneDevice() {
  if (phoneDevice === null) {
    const s = typeof screen !== "undefined" ? Math.min(screen.width || 0, screen.height || 0) : 0;
    const coarse = typeof window !== "undefined" && "matchMedia" in window ? window.matchMedia("(pointer: coarse)").matches : false;
    phoneDevice = !isElectron() && coarse && s > 0 && s <= 768;
  }
  return phoneDevice;
}
function enterSendsMessage() {
  const mode = useUIStore.getState().enterToSend;
  if (mode === "send") return true;
  if (mode === "newline") return false;
  return !(isMobile() || isPhoneDevice());
}
function effectiveUiScale() {
  return isMobile() ? 1 : useUIStore.getState().uiScale || 1;
}
function subscribe$1(cb2) {
  if (typeof window === "undefined") return () => {
  };
  mq?.addEventListener("change", cb2);
  window.addEventListener("resize", cb2);
  window.addEventListener("orientationchange", cb2);
  window.addEventListener("pageshow", cb2);
  document.addEventListener("visibilitychange", cb2);
  const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => cb2()) : null;
  ro?.observe(document.documentElement);
  return () => {
    mq?.removeEventListener("change", cb2);
    window.removeEventListener("resize", cb2);
    window.removeEventListener("orientationchange", cb2);
    window.removeEventListener("pageshow", cb2);
    document.removeEventListener("visibilitychange", cb2);
    ro?.disconnect();
  };
}
function useIsMobile() {
  return reactExports.useSyncExternalStore(subscribe$1, isMobile, () => false);
}
function useViewportSize() {
  return reactExports.useSyncExternalStore(subscribeViewport, viewportKey, () => "0x0");
}
function viewportKey() {
  if (typeof window === "undefined") return "0x0";
  return `${window.innerWidth}x${window.innerHeight}x${effectiveUiScale()}`;
}
function subscribeViewport(cb2) {
  const off = subscribe$1(cb2);
  const offScale = useUIStore.subscribe(cb2);
  return () => {
    off();
    offScale();
  };
}
let installed = false;
function installMobileEnv() {
  if (installed || typeof window === "undefined") return;
  installed = true;
  const root = document.documentElement;
  if (!isElectron()) root.setAttribute("data-web", "1");
  const applyFlag = () => {
    if (isMobile()) root.setAttribute("data-mobile", "1");
    else root.removeAttribute("data-mobile");
  };
  applyFlag();
  const vv = window.visualViewport;
  const applyViewport = () => {
    if (!vv || !(vv.height > 0)) return;
    root.style.setProperty("--vvh", `${Math.round(vv.height)}px`);
    const kb2 = Math.max(0, Math.round(window.innerHeight - vv.height - vv.offsetTop));
    root.style.setProperty("--kb", `${kb2}px`);
    if (isMobile() && kb2 > 60) root.setAttribute("data-kb", "1");
    else root.removeAttribute("data-kb");
    if (isMobile() && (window.scrollX || window.scrollY)) window.scrollTo(0, 0);
  };
  applyViewport();
  vv?.addEventListener("resize", applyViewport);
  vv?.addEventListener("scroll", applyViewport);
  subscribe$1(() => {
    applyFlag();
    applyViewport();
  });
}
const PREFIX = "asset:";
function isDataUrlLike(s) {
  return /^data:[a-z]+\/[\w.+-]+[;,]/i.test(s);
}
class LruBytes {
  constructor(budget) {
    this.budget = budget;
  }
  map = /* @__PURE__ */ new Map();
  bytes = 0;
  get(k2) {
    const v2 = this.map.get(k2);
    if (v2 === void 0) return void 0;
    this.map.delete(k2);
    this.map.set(k2, v2);
    return v2;
  }
  has(k2) {
    return this.map.has(k2);
  }
  set(k2, v2) {
    const prev = this.map.get(k2);
    if (prev !== void 0) this.bytes -= k2.length + prev.length;
    this.map.set(k2, v2);
    this.bytes += k2.length + v2.length;
    while (this.bytes > this.budget && this.map.size > 1) {
      const oldest = this.map.keys().next().value;
      const ov = this.map.get(oldest);
      this.map.delete(oldest);
      this.bytes -= oldest.length + ov.length;
    }
  }
  clear() {
    this.map.clear();
    this.bytes = 0;
  }
}
const refCache = new LruBytes((isPhoneDevice() ? 8 : 48) * 1024 * 1024);
const dataUrlCache = new LruBytes((isPhoneDevice() ? 32 : 128) * 1024 * 1024);
const inflight = /* @__PURE__ */ new Map();
function isAssetRef(s) {
  return typeof s === "string" && s.startsWith(PREFIX);
}
function blobToDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const r2 = new FileReader();
    r2.onload = () => resolve(String(r2.result));
    r2.onerror = () => reject(r2.error ?? new Error("읽기 실패"));
    r2.readAsDataURL(blob);
  });
}
// tk: 업로드 줄세우기 — 같은 그림은 한 번만, 동시에 3개까지, 90초 넘으면 끊고, 실패한 그림은 1분 쉬었다 재시도.
// 이미 서버에 있는 그림(내용 해시 같음)이면 올리지 않는다. 큰 PNG/JPEG 는 WebP 로 줄여 올린다(30% 이상 작아질 때만).
const __tkUpQ = { n: 0, w: [], f: new Map(), bad: new Map() };
function __tkUpGet() {
  return __tkUpQ.n < 3 ? (__tkUpQ.n++, Promise.resolve()) : new Promise((r) => __tkUpQ.w.push(r));
}
function __tkUpPut() {
  const r = __tkUpQ.w.shift();
  r ? r() : __tkUpQ.n--;
}
function uploadAsset(src) {
  if (typeof src !== "string" || !isDataUrlLike(src)) return Promise.resolve(src);
  const cached = refCache.get(src);
  if (cached) return Promise.resolve(cached);
  let p = __tkUpQ.f.get(src);
  if (p) return p;
  const bad = __tkUpQ.bad.get(src);
  if (bad && Date.now() - bad < 6e4) return Promise.resolve(src);
  p = (async () => {
    await __tkUpGet();
    try {
      const v = await __tkUploadAsset(src);
      v === src ? __tkUpQ.bad.set(src, Date.now()) : __tkUpQ.bad.delete(src);
      return v;
    } finally {
      __tkUpPut();
    }
  })();
  __tkUpQ.f.set(src, p);
  p.then(() => __tkUpQ.f.delete(src), () => __tkUpQ.f.delete(src));
  return p;
}
async function __tkUploadAsset(src) {
  const cached = refCache.get(src);
  if (cached) return cached;
  let blob;
  try {
    blob = await (await fetch(src)).blob();
  } catch {
    return src;
  }
  const done = (ref) => {
    if (src.length <= 8 * 1024 * 1024) refCache.set(src, ref);
    dataUrlCache.set(ref, src);
    return ref;
  };
  const has = async (h) => {
    try {
      const q = await fetch(getServerUrl() + "/asset/" + h, { headers: { range: "bytes=0-0" }, cache: "no-store" });
      try { q.body && q.body.cancel(); } catch {}
      return q.ok || q.status === 206;
    } catch {
      return false;
    }
  };
  const readMap = () => {
    try { return JSON.parse(localStorage.getItem("tk-upmap") || "{}") || {}; } catch { return {}; }
  };
  // tk: APNG 는 캔버스에 그리면 첫 프레임만 남는다(첫 장이 투명하면 빈칸) — 변환하지 않고, 예전에 잘못 바꿔 기억해 둔 주소도 쓰지 않는다(웹 __tkWn 과 같음)
  let apng = false;
  try {
    if (/^image\/a?png$/.test(blob.type)) {
      const u = new Uint8Array(await blob.arrayBuffer());
      for (let p = 8; p + 8 <= u.length; ) {
        const c = String.fromCharCode(u[p + 4], u[p + 5], u[p + 6], u[p + 7]);
        if (c === "acTL") {
          apng = true;
          break;
        }
        if (c === "IDAT") break;
        p += 12 + ((u[p] << 24 | u[p + 1] << 16 | u[p + 2] << 8 | u[p + 3]) >>> 0);
      }
    }
  } catch {}
  let origHash = "";
  try {
    if (globalThis.crypto && crypto.subtle) {
      origHash = [...new Uint8Array(await crypto.subtle.digest("SHA-256", await blob.arrayBuffer()))].map((x) => x.toString(16).padStart(2, "0")).join("");
      const m = readMap()[origHash];
      if (!apng && m && /^[0-9a-f]{64}$/.test(m) && await has(m)) return done(PREFIX + m);
      if (await has(origHash)) return done(PREFIX + origHash);
    }
  } catch {}
  let converted = false;
  try {
    if (!apng && /^image\/(png|jpeg)$/.test(blob.type) && blob.size >= 256 * 1024 && typeof createImageBitmap === "function") {
      const bm = await createImageBitmap(blob);
      let w;
      if (typeof OffscreenCanvas === "function") {
        const c = new OffscreenCanvas(bm.width, bm.height);
        c.getContext("2d").drawImage(bm, 0, 0);
        w = await c.convertToBlob({ type: "image/webp", quality: 0.9 });
      } else {
        const c = document.createElement("canvas");
        c.width = bm.width;
        c.height = bm.height;
        c.getContext("2d").drawImage(bm, 0, 0);
        w = await new Promise((z) => c.toBlob(z, "image/webp", 0.9));
      }
      try { bm.close(); } catch {}
      if (w && w.type === "image/webp" && w.size <= blob.size * 0.7) {
        blob = w;
        converted = true;
      }
    }
  } catch {}
  const url2 = getServerUrl() + "/asset";
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const ac = new AbortController();
      const to = setTimeout(() => ac.abort(), 9e4);
      let res;
      try {
        res = await fetch(url2, {
          method: "POST",
          headers: { "content-type": blob.type || "application/octet-stream", authorization: "Bearer " + getAuthToken() },
          body: blob,
          signal: ac.signal
        });
      } finally {
        clearTimeout(to);
      }
      const j = await res.json();
      if (res.ok && j?.ok && typeof j.ref === "string") {
        if (converted && origHash && j.ref.startsWith(PREFIX)) {
          try {
            const mm = readMap();
            const ks = Object.keys(mm);
            if (ks.length > 3e3) for (const x of ks.slice(0, 500)) delete mm[x];
            mm[origHash] = j.ref.slice(PREFIX.length);
            localStorage.setItem("tk-upmap", JSON.stringify(mm));
          } catch {}
        }
        return done(j.ref);
      }
      if (res.status === 401 || res.status === 413) break;
    } catch {
    }
    if (attempt < 2) await new Promise((r2) => setTimeout(r2, 400 * (attempt + 1)));
  }
  return src;
}
async function deepMapStrings(value2, fn) {
  if (typeof value2 === "string") return await fn(value2);
  if (Array.isArray(value2)) return await Promise.all(value2.map((v2) => deepMapStrings(v2, fn)));
  if (value2 && typeof value2 === "object") {
    const out = {};
    await Promise.all(
      Object.entries(value2).map(async ([k2, v2]) => {
        out[k2] = await deepMapStrings(v2, fn);
      })
    );
    return out;
  }
  return value2;
}
function uploadAssetsDeep(obj) {
  return deepMapStrings(obj, uploadAsset);
}
function hydrateAssetsDeep(obj) {
  return deepMapStrings(obj, fetchAssetDataUrl);
}
function hasAssetRef(value2) {
  if (typeof value2 === "string") return value2.startsWith(PREFIX);
  if (Array.isArray(value2)) return value2.some(hasAssetRef);
  if (value2 && typeof value2 === "object") return Object.values(value2).some(hasAssetRef);
  return false;
}
function hasDataUrl(value2) {
  if (typeof value2 === "string") return isDataUrlLike(value2);
  if (Array.isArray(value2)) return value2.some(hasDataUrl);
  if (value2 && typeof value2 === "object") return Object.values(value2).some(hasDataUrl);
  return false;
}
function resolveAssetUrl(src) {
  if (typeof src !== "string" || !src) return src ?? "";
  if (src.startsWith(PREFIX)) return getServerUrl() + "/asset/" + src.slice(PREFIX.length);
  return src;
}
async function fetchAssetDataUrl(ref) {
  if (!isAssetRef(ref)) return ref;
  const hit = dataUrlCache.get(ref);
  if (hit) return hit;
  const flying = inflight.get(ref);
  if (flying) return flying;
  const p2 = (async () => {
    try {
      const res = await fetch(resolveAssetUrl(ref));
      if (!res.ok) throw new Error("asset " + res.status);
      const dataUrl = await blobToDataUrl(await res.blob());
      dataUrlCache.set(ref, dataUrl);
      return dataUrl;
    } catch {
      return ref;
    } finally {
      inflight.delete(ref);
    }
  })();
  inflight.set(ref, p2);
  return p2;
}
function clearAssetCaches() {
  refCache.clear();
  dataUrlCache.clear();
  inflight.clear();
}
async function publishLobby(snapshot, imageIds, opts) {
  try {
    const lobby = await uploadAssetsDeep(snapshot);
    const res = await fetch(getServerUrl() + "/lobby", {
      method: "POST",
      headers: { "content-type": "application/json" },
      // imageIds = 이 기기가 '가지고 있다고 아는' 그림 수. 서버가 '그림 빠진 사본'을 가려내는 근거다.
      body: JSON.stringify({ token: getAuthToken(), lobby, imageIds, explicitEmpty: !!opts?.explicitEmpty })
    });
    if (res.status === 413) {
      console.warn("[lobby] 공개 동기화 실패: 스냅샷이 서버 한도(12MB)를 넘었습니다.");
      return { ok: false, reason: "toolarge" };
    }
    const r2 = await res.json();
    if (!r2.ok) {
      console.warn("[lobby] 공개 동기화 실패(서버 거부).");
      return { ok: false, reason: "rejected" };
    }
    return { ok: true };
  } catch {
    return { ok: false, reason: "network" };
  }
}
async function publishLobbyMusic(tracks, opts) {
  try {
    const payload = await uploadAssetsDeep({ tracks });
    const res = await fetch(getServerUrl() + "/lobby/music", {
      method: "POST",
      headers: { "content-type": "application/json" },
      // explicitEmpty: 사람이 직접 맞추기를 눌렀을 때만 — 빈 목록으로 보관함을 비우는 것을 허용한다.
      body: JSON.stringify({ token: getAuthToken(), tracks: payload.tracks, explicitEmpty: !!opts?.explicitEmpty })
    });
    if (!res.ok) return false;
    const r2 = await res.json();
    return !!r2.ok;
  } catch {
    return false;
  }
}
async function fetchLobbyMusic() {
  try {
    const res = await fetch(getServerUrl() + "/lobby/music", {
      headers: { authorization: "Bearer " + getAuthToken() }
    });
    if (!res.ok) return null;
    const r2 = await res.json();
    if (!r2.ok || !Array.isArray(r2.tracks)) return null;
    const hydrated = await hydrateAssetsDeep({ tracks: r2.tracks });
    return hydrated.tracks;
  } catch {
    return null;
  }
}
function viewerHeaders() {
  const token = getAuthToken();
  return token ? { authorization: "Bearer " + token } : {};
}
async function fetchLobbyResult(userId) {
  try {
    const res = await fetch(getServerUrl() + "/lobby?id=" + encodeURIComponent(userId), {
      headers: viewerHeaders()
    });
    if (res.status === 403) return { status: "locked" };
    if (res.status === 404) return { status: "none" };
    if (!res.ok) return { status: "error" };
    const r2 = await res.json();
    if (!r2.ok || !r2.lobby) return { status: "none" };
    return { status: "ok", lobby: await hydrateAssetsDeep(r2.lobby) };
  } catch {
    return { status: "error" };
  }
}
async function fetchLobbyStamp(userId) {
  try {
    const res = await fetch(getServerUrl() + "/lobby?id=" + encodeURIComponent(userId), {
      headers: viewerHeaders()
    });
    if (res.status === 404) return { status: "none" };
    if (!res.ok) return { status: "error" };
    const r2 = await res.json();
    if (!r2.ok || !r2.lobby) return { status: "none" };
    return { status: "ok", updatedAt: r2.lobby.updatedAt };
  } catch {
    return { status: "error" };
  }
}
async function fetchHome(userId) {
  try {
    const res = await fetch(getServerUrl() + "/home?id=" + encodeURIComponent(userId), {
      headers: viewerHeaders()
    });
    if (!res.ok) return null;
    const r2 = await res.json();
    if (!r2.ok || !r2.account) return null;
    return {
      account: r2.account,
      guestbook: Array.isArray(r2.guestbook) ? r2.guestbook : [],
      locked: r2.locked === true
    };
  } catch {
    return null;
  }
}
function normGuestbook(j) {
  if (j.ok) return { ok: true, guestbook: Array.isArray(j.guestbook) ? j.guestbook : void 0 };
  return { ok: false, error: typeof j.error === "string" ? j.error : "요청에 실패했습니다." };
}
async function postGuestbook(target, message) {
  return normGuestbook(
    await postServerJson("/guestbook", {
      token: getAuthToken(),
      target,
      message
    })
  );
}
async function deleteGuestbookEntry(target, entryId) {
  return normGuestbook(
    await postServerJson("/guestbook/delete", {
      token: getAuthToken(),
      target,
      entryId
    })
  );
}
const DB_NAME$4 = "orpg-account-archive";
const STORE$2 = "lobby";
const VERSION$3 = 1;
function hasIDB$1() {
  return typeof indexedDB !== "undefined";
}
let dbPromise$3 = null;
function openDb$3() {
  if (dbPromise$3) return dbPromise$3;
  const p2 = new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME$4, VERSION$3);
    req.onupgradeneeded = () => {
      const db2 = req.result;
      if (!db2.objectStoreNames.contains(STORE$2)) db2.createObjectStore(STORE$2, { keyPath: "accountId" });
    };
    req.onsuccess = () => {
      const db2 = req.result;
      db2.onclose = () => {
        if (dbPromise$3 === p2) dbPromise$3 = null;
      };
      db2.onversionchange = () => {
        db2.close();
        if (dbPromise$3 === p2) dbPromise$3 = null;
      };
      resolve(db2);
    };
    req.onerror = () => reject(req.error ?? new Error("IndexedDB 열기 실패"));
  });
  dbPromise$3 = p2;
  p2.catch(() => {
    if (dbPromise$3 === p2) dbPromise$3 = null;
  });
  return p2;
}
async function putAccountArchive(archive) {
  if (!hasIDB$1()) return;
  const db2 = await openDb$3();
  await new Promise((resolve, reject) => {
    const tx = db2.transaction(STORE$2, "readwrite");
    tx.objectStore(STORE$2).put(archive);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error);
  });
}
async function getAccountArchive(accountId) {
  if (!hasIDB$1()) return void 0;
  const db2 = await openDb$3();
  return new Promise((resolve, reject) => {
    const req = db2.transaction(STORE$2, "readonly").objectStore(STORE$2).get(accountId);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}
async function deleteAccountArchive(accountId) {
  if (!hasIDB$1()) return;
  const db2 = await openDb$3();
  await new Promise((resolve, reject) => {
    const req = db2.transaction(STORE$2, "readwrite").objectStore(STORE$2).delete(accountId);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}
const DESK_ICONS = [
  { id: "session", label: "세션", icon: "sports_esports", kind: "widget" },
  { id: "profile", label: "프로필", icon: "account_circle", kind: "widget" },
  { id: "memo", label: "메모장", icon: "sticky_note_2", kind: "widget" },
  { id: "calendar", label: "캘린더", icon: "calendar_month", kind: "widget" },
  { id: "gallery", label: "갤러리", icon: "photo_library", kind: "widget" },
  { id: "blog", label: "블로그", icon: "article", kind: "widget" },
  { id: "dday", label: "디데이", icon: "favorite", kind: "widget" },
  { id: "music", label: "음악", icon: "library_music", kind: "widget" },
  { id: "playtime", label: "플레이시간", icon: "schedule", kind: "widget" },
  { id: "guestbook", label: "방명록", icon: "edit_note", kind: "widget" },
  { id: "dm", label: "메시지", icon: "forum", kind: "widget" },
  { id: "sessionlog", label: "세션 로그", icon: "history_edu", kind: "widget" },
  { id: "community", label: "커뮤니티", icon: "groups", kind: "widget" },
  { id: "settings", label: "설정", icon: "settings", kind: "screen" }
];
const ICON_W = 84;
const TASKBAR_H = 46;
const ICON_ORIGIN_X = 16;
const ICON_ORIGIN_Y = 18;
const ICON_COL_STEP = 92;
const ICON_CELL_STEP = 84;
const IMG_BASE = 46;
const BOX_CHROME_H = 44;
const ROW_GAP = 4;
const ROW_STEP_MIN = 56;
function iconBoxHeight(maxIconSize) {
  const s = Math.max(IMG_BASE, Math.round(maxIconSize ?? IMG_BASE));
  return s + BOX_CHROME_H;
}
function viewport() {
  if (typeof window === "undefined") return { w: 1280, h: 800 };
  const z2 = effectiveUiScale();
  return { w: (window.innerWidth || 1280) / z2, h: (window.innerHeight || 800) / z2 };
}
function deskGrid(count = 0, maxIconSize) {
  const { w: w2, h } = viewport();
  const boxH = iconBoxHeight(maxIconSize);
  const availH = Math.max(0, h - TASKBAR_H - ICON_ORIGIN_Y - boxH);
  const cols = Math.max(1, Math.floor((w2 - ICON_ORIGIN_X - ICON_W) / ICON_COL_STEP) + 1);
  let rowStep = boxH + ROW_GAP;
  let rows = Math.max(1, Math.floor(availH / rowStep) + 1);
  if (cols * rows < count) {
    const maxRows = Math.max(1, Math.floor(availH / ROW_STEP_MIN) + 1);
    rows = Math.min(Math.ceil(count / cols), maxRows);
    if (rows > 1) rowStep = Math.max(ROW_STEP_MIN, Math.floor(availH / (rows - 1)));
  }
  return { cols, rows, rowStep, boxH };
}
function cellFromPos(x, y2) {
  const n2 = (v2, origin, step) => Number.isFinite(v2) ? Math.max(0, Math.round((v2 - origin) / step)) : 0;
  return { col: n2(x, ICON_ORIGIN_X, ICON_COL_STEP), row: n2(y2, ICON_ORIGIN_Y, ICON_CELL_STEP) };
}
function posFromCell(c) {
  return { x: ICON_ORIGIN_X + c.col * ICON_COL_STEP, y: ICON_ORIGIN_Y + c.row * ICON_CELL_STEP };
}
function slotOfCell(c, g) {
  return c.col * g.rows + c.row;
}
function cellOfSlot(n2, g) {
  return { col: Math.floor(n2 / g.rows), row: n2 % g.rows };
}
function layoutDeskIcons(ids, saved, maxIconSize) {
  const grid = deskGrid(ids.length, maxIconSize);
  const cap = Math.max(1, grid.cols * grid.rows);
  const rank = new Map(ids.map((id2, i) => [id2, i]));
  const want = /* @__PURE__ */ new Map();
  for (const id2 of ids) {
    const s = saved?.[id2];
    if (s) want.set(id2, cellFromPos(s.x, s.y));
  }
  const placed = ids.filter((id2) => want.has(id2));
  placed.sort((a, b) => {
    const A2 = want.get(a);
    const B2 = want.get(b);
    return A2.col - B2.col || A2.row - B2.row || (rank.get(a) ?? 0) - (rank.get(b) ?? 0);
  });
  const order = [...placed, ...ids.filter((id2) => !want.has(id2))];
  const pos = {};
  const slot = {};
  let cursor = -1;
  for (let i = 0; i < order.length; i++) {
    const id2 = order[i];
    const w2 = want.get(id2);
    const lo = cursor + 1;
    const maxStart = Math.max(lo, cap - (order.length - i));
    const n2 = w2 ? Math.min(Math.max(lo, slotOfCell(w2, grid)), maxStart) : lo;
    slot[id2] = n2;
    cursor = n2;
    const c = cellOfSlot(n2, grid);
    pos[id2] = clampIconPos(
      ICON_ORIGIN_X + c.col * ICON_COL_STEP,
      ICON_ORIGIN_Y + c.row * grid.rowStep,
      grid.boxH
    );
  }
  return { pos, slot, grid };
}
function slotFromPos(x, y2, g) {
  const col = Math.max(0, Math.min(g.cols - 1, Math.round((x - ICON_ORIGIN_X) / ICON_COL_STEP)));
  const row2 = Math.max(0, Math.min(g.rows - 1, Math.round((y2 - ICON_ORIGIN_Y) / g.rowStep)));
  return col * g.rows + row2;
}
function posFromSlot(n2, g) {
  const c = cellOfSlot(n2, g);
  return { x: ICON_ORIGIN_X + c.col * ICON_COL_STEP, y: ICON_ORIGIN_Y + c.row * g.rowStep };
}
function planIconDrop(layout, id2, target) {
  const g = layout.grid;
  const others = Object.entries(layout.slot).filter(([k2]) => k2 !== id2);
  const bySlot = /* @__PURE__ */ new Map();
  for (const [k2, n2] of others) bySlot.set(n2, k2);
  const limit = Math.max(g.cols * g.rows, others.length + 1, ...others.map(([, n2]) => n2 + 2));
  const t2 = Math.max(0, Math.min(limit - 1, target));
  const moved = /* @__PURE__ */ new Map();
  if (bySlot.has(t2)) {
    let f2 = t2;
    while (f2 < limit && bySlot.has(f2)) f2++;
    if (f2 < limit) {
      for (let n2 = f2; n2 > t2; n2--) moved.set(bySlot.get(n2 - 1), n2);
    } else {
      let b = t2;
      while (b >= 0 && bySlot.has(b)) b--;
      if (b >= 0) for (let n2 = b; n2 < t2; n2++) moved.set(bySlot.get(n2 + 1), n2);
    }
  }
  const out = {};
  for (const [k2, n2] of others) out[k2] = posFromCell(cellOfSlot(moved.get(k2) ?? n2, g));
  out[id2] = posFromCell(cellOfSlot(t2, g));
  return out;
}
function planIconReset(ids, maxIconSize) {
  const layout = layoutDeskIcons(ids, void 0, maxIconSize);
  const out = {};
  for (const [k2, n2] of Object.entries(layout.slot)) out[k2] = posFromCell(cellOfSlot(n2, layout.grid));
  return out;
}
function clampIconPos(x, y2, boxH) {
  const { w: w2, h } = viewport();
  const maxX = Math.max(0, w2 - ICON_W);
  const maxY = Math.max(0, h - TASKBAR_H - (boxH ?? iconBoxHeight()));
  return { x: Math.max(0, Math.min(maxX, Math.round(x))), y: Math.max(0, Math.min(maxY, Math.round(y2))) };
}
const FRAME_H = {
  gallery: { min: 120, max: 460, def: 192 },
  dday: { min: 96, max: 360, def: 0 }
  // def=0 → 비율(5:2)에 맡긴다
};
const ZOOM_MIN = 1;
const ZOOM_MAX = 3;
const clamp$1 = (v2, lo, hi2) => Math.min(hi2, Math.max(lo, v2));
function normalizeFrame(v2, kind) {
  if (!v2 || typeof v2 !== "object") return void 0;
  const o = v2;
  const num = (x2, lo, hi2) => typeof x2 === "number" && Number.isFinite(x2) ? clamp$1(x2, lo, hi2) : void 0;
  const lim = FRAME_H[kind];
  const out = {};
  const h = num(o.h, lim.min, lim.max);
  if (h !== void 0) out.h = Math.round(h);
  if (o.fit === "contain" || o.fit === "cover") out.fit = o.fit;
  const zoom = num(o.zoom, ZOOM_MIN, ZOOM_MAX);
  if (zoom !== void 0 && zoom !== 1) out.zoom = Math.round(zoom * 100) / 100;
  const x = num(o.x, 0, 100);
  if (x !== void 0 && x !== 50) out.x = Math.round(x);
  const y2 = num(o.y, 0, 100);
  if (y2 !== void 0 && y2 !== 50) out.y = Math.round(y2);
  return Object.keys(out).length ? out : void 0;
}
function frameValues(f2, kind) {
  return {
    h: f2?.h ?? FRAME_H[kind].def,
    fit: f2?.fit ?? "cover",
    zoom: f2?.zoom ?? 1,
    x: f2?.x ?? 50,
    y: f2?.y ?? 50
  };
}
function frameImageStyle(f2, kind) {
  const v2 = frameValues(normalizeFrame(f2, kind), kind);
  return {
    objectFit: v2.fit,
    objectPosition: `${v2.x}% ${v2.y}%`,
    // 배율은 틀 한가운데를 기준으로 키운다 — 위치 손잡이와 뜻이 겹치지 않는다.
    transform: v2.zoom === 1 ? void 0 : `scale(${v2.zoom})`
  };
}
function frameBoxStyle(f2, kind) {
  const h = frameValues(normalizeFrame(f2, kind), kind).h;
  return h ? { height: h, aspectRatio: "auto" } : void 0;
}
const DEFAULT_WALLPAPER = { kind: "solid", color: "", fit: "cover" };
const GALLERY_DEFAULT_COLORS = ["#7c9cff", "#ef6f8e", "#5bbd7a", "#f0b75b"];
const CAL_REPEAT_LABEL = {
  weekly: "매주",
  biweekly: "격주",
  monthly: "매달",
  yearly: "매년"
};
const CAL_EVENT_COLORS = ["#5bbd7a", "#7c9cff", "#ef6f8e", "#f0b75b", "#a682f0"];
const STICKER_DEFAULT_MAX = 180;
const STICKER_DEFAULT_BORDER_COLOR = "#ffffff";
const STICKER_DEFAULT_BORDER_WIDTH = 6;
const LOBBY_COLOR_VARS = {
  iconBg: "--lobby-icon-bg",
  iconText: "--lobby-icon-tx",
  titleBg: "--lobby-win-title",
  titleText: "--lobby-title-tx",
  bodyBg: "--lobby-win-body",
  bodyText: "--lobby-tx",
  mutedText: "--lobby-tx2",
  cardBg: "--lobby-card",
  line: "--lobby-line",
  accent: "--lobby-accent",
  taskbarBg: "--lobby-taskbar-bg",
  taskbarText: "--lobby-taskbar-tx"
};
const RECENT_VISIT_MAX = 8;
const RECENT_VISIT_NAME_MAX = 24;
const ICON_SIZE_MIN = 32;
const ICON_SIZE_MAX = 72;
const ICON_SIZE_DEFAULT = 46;
const ICON_LABEL_MAX = 24;
function uid(prefix) {
  return prefix + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}
function customizeLocked() {
  return useAuthStore.getState().account?.role === "guest";
}
function defaultWidgets() {
  return { session: { open: true, x: 96, y: 72, w: 0, h: 0, z: 1, min: false } };
}
function lobbyLooksEmpty(s) {
  return !s.memoText && s.gallery.length === 0 && s.ddays.length === 0 && s.stickers.length === 0 && s.sessionLogs.length === 0 && Object.keys(s.calEvents).length === 0 && Object.keys(s.iconImages).length === 0 && s.wallpaper.kind === "solid" && !s.wallpaper.color && !s.wallpaper.imageId && s.playMs === 0;
}
function lobbyLooksUndecorated(s) {
  return !s.memoText.trim() && s.gallery.length === 0 && s.ddays.length === 0 && s.stickers.length === 0 && Object.keys(s.calEvents).length === 0 && // 아이콘 손질은 '본체가 아는 아이콘' 몫만 센다(snapshotLooksBlank 와 같은 규칙) — 확장팩을 불러오면
  // 저절로 생기는 아이콘을 한 번 만진 것으로 되받기 래치를 풀면 안 된다.
  countsHostIcons(s.iconImages) === 0 && countsHostIcons(s.iconEmojis) === 0 && countsHostIcons(s.iconLabels) === 0 && countsHostIcons(s.iconSizes) === 0 && countsHostIcons(s.hiddenIcons) === 0 && // ⚠ 아이콘 자리는 세지 않는다. 하나를 끌어 놓으면 밀려난 것까지 전부 자리를 갖게 되므로(겹침 방지),
  //   이것을 '꾸민 것'으로 세면 되받기가 끝나지 않은 기기에서 아이콘 한 번 옮긴 것만으로 래치가 풀려
  //   빈 로비가 서버 사본을 덮는다. 자리 말고 다른 손질이 하나라도 생기면 그때 풀린다.
  Object.keys(s.colors).length === 0 && !s.wallpaper.color && !s.wallpaper.imageId;
}
function countsHostIcons(rec) {
  if (!rec) return 0;
  return Object.keys(rec).filter((k2) => HOST_WIDGET_IDS.has(k2)).length;
}
const HOST_WIDGET_IDS = new Set(DESK_ICONS.map((d) => d.id));
function snapshotLooksBlank(snap2) {
  const imgs = (snap2.wallpaper?.image ? 1 : 0) + Object.keys(snap2.iconImages ?? {}).length + (snap2.gallery ?? []).filter((g) => g.image).length + (snap2.ddays ?? []).filter((d) => d.image).length + (snap2.stickers ?? []).length;
  return imgs === 0 && !(snap2.memoText ?? "").trim() && (snap2.gallery ?? []).length === 0 && (snap2.ddays ?? []).length === 0 && (snap2.stickers ?? []).length === 0 && (snap2.music ?? []).length === 0 && Object.keys(snap2.calEvents ?? {}).length === 0 && Object.keys(snap2.colors ?? {}).length === 0 && // ⚠ 아이콘 손질도 '본체가 아는 아이콘'만 센다. 확장팩이 다는 아이콘은 확장팩을 불러오면
  //   저절로 생기고, 그것을 한 번 끌어 옮긴 것은 로비를 꾸민 것이 아니다. 세어 버리면
  //   아이콘 한 번 끈 것만으로 빈 로비가 '꾸민 로비'로 읽혀 서버 사본을 덮어쓴다.
  countsHostIcons(snap2.iconEmojis) === 0 && countsHostIcons(snap2.iconLabels) === 0 && countsHostIcons(snap2.iconSizes) === 0 && countsHostIcons(snap2.hiddenIcons) === 0 && countsHostIcons(snap2.iconPos) === 0 && // 창을 열어 둔 배치도 '꾸민 것'이다 — 이걸 안 세면 창만 맞춰 둔 로비가 영영 발행되지 않는다.
  // ⚠ 단 'session' 은 새 로비에서 저절로 열려 있는 기본값이라 세지 않는다. 세어 버리면 아무것도
  //   안 꾸민 빈 로비가 '꾸민 로비'로 읽혀, 빈 스냅샷 자동 발행 차단이 통째로 뚫린다(로비가 지워진다).
  // ⚠ 세는 것은 '본체가 아는 위젯'뿐이다. 확장팩 창을 연 것은 로비를 꾸민 것이 아닌데,
  //   세어 버리면 도구 창 하나 열었다는 이유로 빈 로비가 서버 사본을 덮어쓴다.
  //   이름 모양(접두)으로 가리지 않고 아는 이름만 세는 이유는, 확장팩이 접두를 안 붙이면
  //   모양으로 가르는 방식이 그대로 뚫리기 때문이다.
  !Object.entries(snap2.widgets ?? {}).some(([k2, w2]) => k2 !== "session" && HOST_WIDGET_IDS.has(k2) && w2?.open) && !(snap2.wallpaper?.color ?? "");
}
function emptyLobbyState() {
  return {
    widgets: defaultWidgets(),
    winSeq: 1,
    wallpaper: DEFAULT_WALLPAPER,
    wallpaperUrl: void 0,
    colors: {},
    memoText: "",
    memoColor: "",
    calEvents: {},
    gallery: [],
    galleryUrls: {},
    ddays: [],
    ddayUrls: {},
    iconImages: {},
    iconImageUrls: {},
    iconPos: {},
    iconEmojis: {},
    iconLabels: {},
    iconSizes: {},
    hiddenIcons: {},
    sessionLogs: [],
    stickers: [],
    stickerUrls: {},
    stickerSeq: 0,
    decorate: false,
    recentVisits: [],
    // 계정별 기록 — 다른 계정으로 바뀌면 남의 방문 기록이 남지 않게 비운다
    loaded: false
  };
}
const useLobbyStore = create()(
  persist(
    (set, get) => ({
      widgets: defaultWidgets(),
      winSeq: 1,
      wallpaper: DEFAULT_WALLPAPER,
      wallpaperUrl: void 0,
      colors: {},
      memoText: "",
      memoColor: "",
      calEvents: {},
      gallery: [],
      galleryUrls: {},
      ddays: [],
      ddayUrls: {},
      playMs: 0,
      playJoinTs: null,
      iconImages: {},
      iconImageUrls: {},
      iconPos: {},
      iconEmojis: {},
      iconLabels: {},
      iconSizes: {},
      hiddenIcons: {},
      sessionLogs: [],
      stickers: [],
      stickerUrls: {},
      stickerSeq: 0,
      decorate: false,
      visitingId: null,
      visitingRoomId: null,
      recentVisits: [],
      loaded: false,
      switching: false,
      ownerId: void 0,
      openWidget: (id2) => set((s) => {
        const z2 = s.winSeq + 1;
        const w2 = s.widgets[id2];
        if (w2) return { widgets: { ...s.widgets, [id2]: { ...w2, open: true, min: false, z: z2 } }, winSeq: z2 };
        const n2 = Object.values(s.widgets).filter((v2) => v2.open).length;
        const x = 96 + n2 % 6 * 28;
        const y2 = 72 + n2 % 6 * 28;
        return { widgets: { ...s.widgets, [id2]: { open: true, x, y: y2, w: 0, h: 0, z: z2, min: false } }, winSeq: z2 };
      }),
      closeWidget: (id2) => set((s) => {
        const w2 = s.widgets[id2];
        if (!w2) return {};
        return { widgets: { ...s.widgets, [id2]: { ...w2, open: false, min: false } } };
      }),
      toggleWidget: (id2) => {
        const w2 = get().widgets[id2];
        if (w2?.open && !w2.min) get().closeWidget(id2);
        else get().openWidget(id2);
      },
      focusWidget: (id2) => set((s) => {
        const w2 = s.widgets[id2];
        if (!w2) return {};
        const z2 = s.winSeq + 1;
        return { widgets: { ...s.widgets, [id2]: { ...w2, z: z2 } }, winSeq: z2 };
      }),
      toggleMinWidget: (id2) => set((s) => {
        const w2 = s.widgets[id2];
        if (!w2) return {};
        const z2 = w2.min ? s.winSeq + 1 : s.winSeq;
        return { widgets: { ...s.widgets, [id2]: { ...w2, min: !w2.min, z: z2 } }, winSeq: z2 };
      }),
      toggleMaxWidget: (id2) => set((s) => {
        const w2 = s.widgets[id2];
        if (!w2) return {};
        const z2 = s.winSeq + 1;
        if (w2.max) {
          const r2 = w2.restore;
          return {
            widgets: {
              ...s.widgets,
              [id2]: {
                ...w2,
                max: false,
                z: z2,
                ...r2 ? { x: r2.x, y: r2.y, w: r2.w, h: r2.h } : {},
                restore: void 0
              }
            },
            winSeq: z2
          };
        }
        return {
          widgets: {
            ...s.widgets,
            [id2]: { ...w2, max: true, min: false, z: z2, restore: { x: w2.x, y: w2.y, w: w2.w, h: w2.h } }
          },
          winSeq: z2
        };
      }),
      moveWidget: (id2, x, y2) => set((s) => {
        const w2 = s.widgets[id2];
        return w2 ? { widgets: { ...s.widgets, [id2]: { ...w2, x, y: y2 } } } : {};
      }),
      sizeWidget: (id2, width, height) => set((s) => {
        const w2 = s.widgets[id2];
        return w2 ? { widgets: { ...s.widgets, [id2]: { ...w2, w: width, h: height } } } : {};
      }),
      setWallpaperColor: (color) => {
        if (customizeLocked()) return;
        set((s) => ({ wallpaper: { ...s.wallpaper, color } }));
      },
      setWallpaperImage: async (dataUrl) => {
        if (customizeLocked()) return;
        const prev = get().wallpaper.imageId;
        const id2 = uid("lw");
        try {
          await putLobbyImage({ id: id2, dataUrl, createdAt: Date.now() });
          if (prev) await deleteLobbyImage(prev);
        } catch {
        }
        set((s) => ({ wallpaper: { ...s.wallpaper, kind: "image", imageId: id2 }, wallpaperUrl: dataUrl }));
      },
      clearWallpaperImage: async () => {
        if (customizeLocked()) return;
        const id2 = get().wallpaper.imageId;
        if (id2) {
          try {
            await deleteLobbyImage(id2);
          } catch {
          }
        }
        set((s) => ({ wallpaper: { kind: "solid", color: s.wallpaper.color, fit: s.wallpaper.fit }, wallpaperUrl: void 0 }));
      },
      setWallpaperFit: (fit) => {
        if (customizeLocked()) return;
        set((s) => ({ wallpaper: { ...s.wallpaper, fit } }));
      },
      setColor: (key, value2) => {
        if (customizeLocked()) return;
        set((s) => {
          const colors = { ...s.colors };
          if (value2) colors[key] = value2;
          else delete colors[key];
          return { colors };
        });
      },
      resetColors: () => {
        if (customizeLocked()) return;
        set({ colors: {} });
      },
      setMemoText: (memoText) => {
        if (customizeLocked()) return;
        set({ memoText });
      },
      setMemoColor: (memoColor) => {
        if (customizeLocked()) return;
        set({ memoColor });
      },
      addCalEvent: (dateKey, text, color, repeat) => {
        if (customizeLocked()) return;
        set((s) => {
          const t2 = text.trim();
          if (!t2) return {};
          const ev = { id: uid("ce"), text: t2.slice(0, 200), color: color || CAL_EVENT_COLORS[0], repeat };
          const list2 = s.calEvents[dateKey] ? [...s.calEvents[dateKey], ev] : [ev];
          return { calEvents: { ...s.calEvents, [dateKey]: list2 } };
        });
      },
      updateCalEvent: (dateKey, id2, patch) => {
        if (customizeLocked()) return;
        set((s) => {
          const list2 = s.calEvents[dateKey];
          if (!list2) return {};
          if (patch.text !== void 0 && !patch.text.trim()) {
            const next2 = list2.filter((e) => e.id !== id2);
            const calEvents = { ...s.calEvents };
            if (next2.length) calEvents[dateKey] = next2;
            else delete calEvents[dateKey];
            return { calEvents };
          }
          const next = list2.map(
            (e) => e.id === id2 ? { ...e, ...patch, text: patch.text !== void 0 ? patch.text.trim().slice(0, 200) : e.text } : e
          );
          return { calEvents: { ...s.calEvents, [dateKey]: next } };
        });
      },
      removeCalEvent: (dateKey, id2) => {
        if (customizeLocked()) return;
        set((s) => {
          const list2 = s.calEvents[dateKey];
          if (!list2) return {};
          const next = list2.filter((e) => e.id !== id2);
          const calEvents = { ...s.calEvents };
          if (next.length) calEvents[dateKey] = next;
          else delete calEvents[dateKey];
          return { calEvents };
        });
      },
      addGalleryImage: async (dataUrl) => {
        if (customizeLocked()) return;
        const imageId = uid("lgi");
        try {
          await putLobbyImage({ id: imageId, dataUrl, createdAt: Date.now() });
        } catch {
        }
        set((s) => ({
          gallery: [...s.gallery, { id: uid("lg"), imageId, title: "", memo: "", colors: [...GALLERY_DEFAULT_COLORS] }],
          galleryUrls: { ...s.galleryUrls, [imageId]: dataUrl }
        }));
      },
      removeGalleryItem: async (id2) => {
        if (customizeLocked()) return;
        const item = get().gallery.find((g) => g.id === id2);
        if (item) {
          try {
            await deleteLobbyImage(item.imageId);
          } catch {
          }
        }
        set((s) => {
          const galleryUrls = { ...s.galleryUrls };
          if (item) delete galleryUrls[item.imageId];
          return { gallery: s.gallery.filter((g) => g.id !== id2), galleryUrls };
        });
      },
      setGalleryMeta: (id2, patch) => {
        if (customizeLocked()) return;
        set((s) => ({ gallery: s.gallery.map((g) => g.id === id2 ? { ...g, ...patch } : g) }));
      },
      setGalleryColor: (id2, index2, color) => {
        if (customizeLocked()) return;
        set((s) => ({
          gallery: s.gallery.map((g) => {
            if (g.id !== id2) return g;
            const colors = (Array.isArray(g.colors) ? g.colors : [...GALLERY_DEFAULT_COLORS]).slice();
            if (index2 >= 0 && index2 < 4) colors[index2] = color;
            return { ...g, colors };
          })
        }));
      },
      addDDay: () => {
        if (customizeLocked()) return "";
        const id2 = uid("dd");
        const d = /* @__PURE__ */ new Date();
        const date = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
        set((s) => ({ ddays: [...s.ddays, { id: id2, title: "", imageId: "", emoji: "", mode: "until", date }] }));
        return id2;
      },
      setDDayMeta: (id2, patch) => {
        if (customizeLocked()) return;
        set((s) => ({
          ddays: s.ddays.map(
            (x) => x.id === id2 ? {
              ...x,
              ...patch,
              title: patch.title !== void 0 ? patch.title.slice(0, 60) : x.title,
              emoji: patch.emoji !== void 0 ? patch.emoji.trim().slice(0, 8) : x.emoji
            } : x
          )
        }));
      },
      setDDayImage: async (id2, dataUrl) => {
        if (customizeLocked()) return;
        const prev = get().ddays.find((x) => x.id === id2)?.imageId;
        const imageId = uid("ddi");
        try {
          await putLobbyImage({ id: imageId, dataUrl, createdAt: Date.now() });
          if (prev) await deleteLobbyImage(prev);
        } catch {
        }
        set((s) => ({
          ddays: s.ddays.map((x) => x.id === id2 ? { ...x, imageId } : x),
          ddayUrls: { ...s.ddayUrls, [imageId]: dataUrl }
        }));
      },
      clearDDayImage: async (id2) => {
        if (customizeLocked()) return;
        const prev = get().ddays.find((x) => x.id === id2)?.imageId;
        if (prev) {
          try {
            await deleteLobbyImage(prev);
          } catch {
          }
        }
        set((s) => {
          const ddayUrls = { ...s.ddayUrls };
          if (prev) delete ddayUrls[prev];
          return { ddays: s.ddays.map((x) => x.id === id2 ? { ...x, imageId: "" } : x), ddayUrls };
        });
      },
      removeDDay: async (id2) => {
        if (customizeLocked()) return;
        const item = get().ddays.find((x) => x.id === id2);
        if (item?.imageId) {
          try {
            await deleteLobbyImage(item.imageId);
          } catch {
          }
        }
        set((s) => {
          const ddayUrls = { ...s.ddayUrls };
          if (item?.imageId) delete ddayUrls[item.imageId];
          return { ddays: s.ddays.filter((x) => x.id !== id2), ddayUrls };
        });
      },
      startPlaytime: () => set((s) => s.playJoinTs == null ? { playJoinTs: Date.now() } : {}),
      commitPlaytime: () => set((s) => {
        if (s.playJoinTs == null) return {};
        return { playMs: s.playMs + Math.max(0, Date.now() - s.playJoinTs), playJoinTs: null };
      }),
      resetPlaytime: () => set({ playMs: 0, playJoinTs: null }),
      setIconImage: async (iconId, dataUrl) => {
        if (customizeLocked()) return;
        const prev = get().iconImages[iconId];
        const imageId = uid("lic");
        try {
          await putLobbyImage({ id: imageId, dataUrl, createdAt: Date.now() });
          if (prev) await deleteLobbyImage(prev);
        } catch {
        }
        set((s) => ({
          iconImages: { ...s.iconImages, [iconId]: imageId },
          iconImageUrls: { ...s.iconImageUrls, [imageId]: dataUrl }
        }));
      },
      clearIconImage: async (iconId) => {
        if (customizeLocked()) return;
        const prev = get().iconImages[iconId];
        if (prev) {
          try {
            await deleteLobbyImage(prev);
          } catch {
          }
        }
        set((s) => {
          const iconImages = { ...s.iconImages };
          delete iconImages[iconId];
          const iconImageUrls = { ...s.iconImageUrls };
          if (prev) delete iconImageUrls[prev];
          return { iconImages, iconImageUrls };
        });
      },
      setIconPos: (iconId, x, y2) => {
        if (customizeLocked()) return;
        set((s) => ({ iconPos: { ...s.iconPos, [iconId]: { x, y: y2 } } }));
      },
      setIconPositions: (next) => {
        if (customizeLocked()) return;
        set((s) => ({ iconPos: { ...s.iconPos, ...next } }));
      },
      setIconEmoji: (iconId, emoji) => {
        if (customizeLocked()) return;
        set((s) => {
          const iconEmojis = { ...s.iconEmojis };
          const e = emoji.trim().slice(0, 12);
          if (e) iconEmojis[iconId] = e;
          else delete iconEmojis[iconId];
          return { iconEmojis };
        });
      },
      setIconLabel: (iconId, label) => {
        if (customizeLocked()) return;
        set((s) => {
          const iconLabels = { ...s.iconLabels };
          const t2 = label.trim().slice(0, ICON_LABEL_MAX);
          if (t2) iconLabels[iconId] = t2;
          else delete iconLabels[iconId];
          return { iconLabels };
        });
      },
      setIconSize: (iconId, size) => {
        if (customizeLocked()) return;
        set((s) => {
          const iconSizes = { ...s.iconSizes };
          const v2 = Math.round(Math.min(ICON_SIZE_MAX, Math.max(ICON_SIZE_MIN, size)));
          if (v2 === ICON_SIZE_DEFAULT) delete iconSizes[iconId];
          else iconSizes[iconId] = v2;
          return { iconSizes };
        });
      },
      toggleIconHidden: (iconId) => {
        if (customizeLocked()) return;
        set((s) => {
          const hiddenIcons = { ...s.hiddenIcons };
          if (hiddenIcons[iconId]) delete hiddenIcons[iconId];
          else hiddenIcons[iconId] = true;
          return { hiddenIcons };
        });
      },
      saveSessionLog: async (title2, html) => {
        const id2 = uid("llg");
        const createdAt = Date.now();
        await putLobbyLog({ id: id2, html, createdAt });
        const meta = { id: id2, title: title2.trim() || "세션 로그", createdAt, size: html.length };
        set((s) => ({ sessionLogs: [meta, ...s.sessionLogs] }));
        return id2;
      },
      deleteSessionLog: async (id2) => {
        try {
          await deleteLobbyLog(id2);
        } catch {
        }
        set((s) => ({ sessionLogs: s.sessionLogs.filter((l2) => l2.id !== id2) }));
      },
      getSessionLogHtml: async (id2) => {
        try {
          const log = await getLobbyLog(id2);
          return log?.html ?? null;
        } catch {
          return null;
        }
      },
      addSticker: async (dataUrl, natW, natH) => {
        if (customizeLocked()) return "";
        const imageId = uid("lst");
        try {
          await putLobbyImage({ id: imageId, dataUrl, createdAt: Date.now() });
        } catch {
        }
        const ratio = natW > 0 && natH > 0 ? natW / natH : 1;
        let w2;
        let h;
        if (ratio >= 1) {
          w2 = Math.round(Math.min(STICKER_DEFAULT_MAX, natW || STICKER_DEFAULT_MAX));
          h = Math.max(1, Math.round(w2 / ratio));
        } else {
          h = Math.round(Math.min(STICKER_DEFAULT_MAX, natH || STICKER_DEFAULT_MAX));
          w2 = Math.max(1, Math.round(h * ratio));
        }
        const W2 = typeof window !== "undefined" ? window.innerWidth : 1280;
        const H2 = typeof window !== "undefined" ? window.innerHeight : 800;
        const x = Math.round(Math.max(8, (W2 - w2) / 2));
        const y2 = Math.round(Math.max(8, (H2 - h) / 2 - 40));
        const id2 = uid("sk");
        set((s) => {
          const z2 = s.stickerSeq + 1;
          return {
            stickers: [
              ...s.stickers,
              {
                id: id2,
                imageId,
                x,
                y: y2,
                w: w2,
                h,
                border: false,
                borderColor: STICKER_DEFAULT_BORDER_COLOR,
                borderWidth: STICKER_DEFAULT_BORDER_WIDTH,
                shadow: true,
                rot: 0,
                locked: false,
                z: z2
              }
            ],
            stickerUrls: { ...s.stickerUrls, [imageId]: dataUrl },
            stickerSeq: z2
          };
        });
        return id2;
      },
      updateSticker: (id2, patch) => {
        if (customizeLocked()) return;
        set((s) => ({
          stickers: s.stickers.map((k2) => {
            if (k2.id !== id2) return k2;
            const next = { ...k2, ...patch };
            if (patch.x !== void 0) next.x = Math.round(patch.x);
            if (patch.y !== void 0) next.y = Math.round(patch.y);
            if (patch.w !== void 0) next.w = Math.max(24, Math.min(4e3, Math.round(patch.w)));
            if (patch.h !== void 0) next.h = Math.max(24, Math.min(4e3, Math.round(patch.h)));
            if (patch.borderWidth !== void 0) next.borderWidth = Math.max(0, Math.min(40, Math.round(patch.borderWidth)));
            return next;
          })
        }));
      },
      removeSticker: async (id2) => {
        if (customizeLocked()) return;
        const item = get().stickers.find((k2) => k2.id === id2);
        if (item?.imageId) {
          try {
            await deleteLobbyImage(item.imageId);
          } catch {
          }
        }
        set((s) => {
          const stickerUrls = { ...s.stickerUrls };
          if (item?.imageId) delete stickerUrls[item.imageId];
          return { stickers: s.stickers.filter((k2) => k2.id !== id2), stickerUrls };
        });
      },
      bringStickerFront: (id2) => set((s) => {
        const cur = s.stickers.find((k2) => k2.id === id2);
        if (!cur || cur.z === s.stickerSeq) return {};
        const z2 = s.stickerSeq + 1;
        return { stickers: s.stickers.map((k2) => k2.id === id2 ? { ...k2, z: z2 } : k2), stickerSeq: z2 };
      }),
      // decorate 는 '편집 모드' UI 토글일 뿐(실제 꾸밈 쓰기는 각 액션이 customizeLocked 로 차단). 손님도 닫을 수 있어야
      // 강등 직후 열려 있던 패널이 고착되지 않으므로 가드하지 않는다 — 손님은 애초에 꾸미기 버튼이 숨겨져 열 수 없다.
      toggleDecorate: () => set((s) => ({ decorate: !s.decorate })),
      setDecorate: (decorate) => set({ decorate }),
      setVisiting: (visitingId, meta) => set((s) => {
        if (!visitingId || visitingId === s.ownerId) return { visitingId };
        const prev = s.recentVisits.find((r2) => r2.id === visitingId);
        const entry = {
          id: visitingId,
          // 이름은 서버가 준 값이라 길이를 잘라 둔다(목록 한 줄을 넘기지 않게).
          name: (meta?.name?.trim() || prev?.name || "").slice(0, RECENT_VISIT_NAME_MAX),
          at: Date.now()
        };
        const recentVisits = [entry, ...s.recentVisits.filter((r2) => r2.id !== visitingId)].slice(0, RECENT_VISIT_MAX);
        return { visitingId, recentVisits };
      }),
      removeRecentVisit: (id2) => set((s) => ({ recentVisits: s.recentVisits.filter((r2) => r2.id !== id2) })),
      setVisitingRoom: (visitingRoomId) => set({ visitingRoomId }),
      load: async () => {
        if (get().loaded || get().switching) return;
        const epoch = switchEpoch;
        const { wallpaper: wp, gallery, iconImages, ddays, stickers } = get();
        const ids = [
          // 이미지 존재 여부는 imageId 가 단일 기준 — 단색과 독립이라 kind 를 보지 않는다(색만 바꿔도 이미지 유지).
          ...wp.imageId ? [wp.imageId] : [],
          ...gallery.map((g) => g.imageId),
          ...Object.values(iconImages),
          ...ddays.map((d) => d.imageId).filter(Boolean),
          ...stickers.map((k2) => k2.imageId).filter(Boolean)
        ];
        if (ids.length) {
          try {
            const imgs = await getLobbyImages(ids);
            if (epoch !== switchEpoch) return;
            const byId = { ...sessionImages };
            for (const im of imgs) byId[im.id] = im.dataUrl;
            set((s) => ({
              wallpaperUrl: wp.imageId ? byId[wp.imageId] : s.wallpaperUrl,
              galleryUrls: { ...s.galleryUrls, ...byId },
              iconImageUrls: { ...s.iconImageUrls, ...byId },
              ddayUrls: { ...s.ddayUrls, ...byId },
              stickerUrls: { ...s.stickerUrls, ...byId }
            }));
          } catch {
            if (Object.keys(sessionImages).length) {
              set((s) => ({
                wallpaperUrl: wp.imageId && sessionImages[wp.imageId] || s.wallpaperUrl,
                galleryUrls: { ...s.galleryUrls, ...sessionImages },
                iconImageUrls: { ...s.iconImageUrls, ...sessionImages },
                ddayUrls: { ...s.ddayUrls, ...sessionImages },
                stickerUrls: { ...s.stickerUrls, ...sessionImages }
              }));
            }
          }
        }
        if (epoch !== switchEpoch) return;
        const cur = get();
        const keep = /* @__PURE__ */ new Set([
          ...cur.wallpaper.imageId ? [cur.wallpaper.imageId] : [],
          ...cur.gallery.map((g) => g.imageId),
          ...Object.values(cur.iconImages),
          ...cur.ddays.map((d) => d.imageId).filter(Boolean),
          ...cur.stickers.map((k2) => k2.imageId).filter(Boolean)
        ]);
        try {
          await gcLobbyImages(keep);
        } catch {
        }
        if (epoch !== switchEpoch) return;
        try {
          await gcLobbyLogs(new Set(get().sessionLogs.map((l2) => l2.id)));
        } catch {
        }
        if (epoch !== switchEpoch) return;
        set({ loaded: true });
      },
      claimForAccount: (accountId) => {
        if (!accountId) return;
        claimQueue = claimQueue.then(async () => {
          const cur = get().ownerId;
          if (cur === accountId) {
            const m2 = readSwapMarker();
            let mediaGone = false;
            if (mediaCheckedFor !== accountId) {
              const verdict = await lobbyMediaMissing();
              if (verdict !== null) mediaCheckedFor = accountId;
              mediaGone = verdict === true;
            }
            const neverSeen = !readLobbyServerSeen(accountId) && lobbyLooksUndecorated(get());
            if (m2 && (m2.next === accountId || m2.prev === accountId) || readServerRestorePending() === accountId || mediaGone || neverSeen)
              await restoreArchiveIfAny(accountId, { mediaGone, serverRetry: neverSeen });
            return;
          }
          if (cur === void 0) {
            const rawAbsent = localStorage.getItem(LOBBY_PERSIST_KEY) === null;
            set({ ownerId: accountId });
            const m2 = readSwapMarker();
            if (rawAbsent || m2 && (m2.next === accountId || m2.prev === accountId) || lobbyLooksEmpty(get())) {
              await restoreArchiveIfAny(accountId, { wipeResidualMedia: true });
            }
            return;
          }
          if (useAuthStore.getState().account?.id !== accountId) return;
          await swapLobbyAccount(cur, accountId);
        }).then(async () => {
          if (useAuthStore.getState().account?.id !== accountId) return;
          if (readLobbyMusicSeen(accountId)) return;
          await restoreLobbyMusicIfAny(accountId);
        }).catch(() => {
        });
      },
      // 로비 설정 전체 초기화(레이아웃·꾸미기·메모·캘린더·갤러리). 플레이시간은 별도 버튼(resetPlaytime).
      reset: () => {
        const { gallery, wallpaper, iconImages, sessionLogs, ddays, stickers } = get();
        const orphanIds = [
          ...gallery.map((g) => g.imageId),
          ...wallpaper.imageId ? [wallpaper.imageId] : [],
          ...Object.values(iconImages),
          ...ddays.map((d) => d.imageId).filter(Boolean),
          ...stickers.map((k2) => k2.imageId).filter(Boolean)
        ];
        void Promise.all(orphanIds.map((id2) => deleteLobbyImage(id2).catch(() => {
        })));
        void Promise.all(sessionLogs.map((l2) => deleteLobbyLog(l2.id).catch(() => {
        })));
        set(emptyLobbyState());
      }
    }),
    {
      name: "orpg-lobby",
      version: 8,
      migrate: (persisted, version) => {
        const p2 = persisted ?? {};
        if (version < 2) {
          const colors = p2.colors ?? {};
          if (typeof p2.winTitleColor === "string" && p2.winTitleColor) colors.titleBg = p2.winTitleColor;
          if (typeof p2.winBodyColor === "string" && p2.winBodyColor) colors.bodyBg = p2.winBodyColor;
          p2.colors = colors;
          delete p2.winTitleColor;
          delete p2.winBodyColor;
          delete p2.mode;
        }
        if (version < 3 && Array.isArray(p2.gallery)) {
          for (const g of p2.gallery) {
            if (!Array.isArray(g.colors)) g.colors = [...GALLERY_DEFAULT_COLORS];
            delete g.color;
          }
        }
        if (version < 4) {
          const events = p2.calEvents ?? {};
          const notes = p2.calNotes;
          if (notes && typeof notes === "object") {
            for (const [k2, v2] of Object.entries(notes)) {
              if (typeof v2 === "string" && v2.trim() && !events[k2]) {
                events[k2] = [{ id: "ce-mig-" + k2, text: v2.trim().slice(0, 200), color: CAL_EVENT_COLORS[0] }];
              }
            }
          }
          p2.calEvents = events;
          delete p2.calNotes;
        }
        if (version < 5) {
          if (!Array.isArray(p2.stickers)) p2.stickers = [];
          if (typeof p2.stickerSeq !== "number") p2.stickerSeq = 0;
        }
        if (version < 6) {
          if (!p2.iconLabels || typeof p2.iconLabels !== "object") p2.iconLabels = {};
          if (!p2.iconSizes || typeof p2.iconSizes !== "object") p2.iconSizes = {};
          if (!p2.hiddenIcons || typeof p2.hiddenIcons !== "object") p2.hiddenIcons = {};
        }
        if (version < 7) {
          if (Array.isArray(p2.stickers)) {
            for (const k2 of p2.stickers)
              if (k2 && typeof k2 === "object" && typeof k2.rot !== "number") k2.rot = 0;
          }
        }
        if (version < 8) {
          if (!Array.isArray(p2.recentVisits)) p2.recentVisits = [];
        }
        return p2;
      },
      // 이미지 dataUrl·런타임 전용·편집 모드는 persist 제외(이미지는 IndexedDB, decorate 는 매 시작 false).
      partialize: (s) => ({
        // 최대화(max/restore)는 런타임 전용 — 매 시작 창모드. 위젯 7기본 필드만 저장한다.
        widgets: Object.fromEntries(
          Object.entries(s.widgets).map(([id2, w2]) => [
            id2,
            { open: w2.open, x: w2.x, y: w2.y, w: w2.w, h: w2.h, z: w2.z, min: w2.min }
          ])
        ),
        winSeq: s.winSeq,
        wallpaper: {
          kind: s.wallpaper.kind,
          color: s.wallpaper.color,
          imageId: s.wallpaper.imageId,
          fit: s.wallpaper.fit
        },
        colors: s.colors,
        memoText: s.memoText,
        memoColor: s.memoColor,
        calEvents: s.calEvents,
        gallery: s.gallery,
        ddays: s.ddays,
        iconImages: s.iconImages,
        iconPos: s.iconPos,
        iconEmojis: s.iconEmojis,
        iconLabels: s.iconLabels,
        iconSizes: s.iconSizes,
        hiddenIcons: s.hiddenIcons,
        sessionLogs: s.sessionLogs,
        stickers: s.stickers,
        stickerSeq: s.stickerSeq,
        playMs: s.playMs,
        recentVisits: s.recentVisits,
        ownerId: s.ownerId
      })
    }
  )
);
const LOBBY_PERSIST_KEY = "orpg-lobby";
const SWAP_MARKER_KEY = "orpg-lobby-swap";
function readSwapMarker() {
  try {
    const raw = localStorage.getItem(SWAP_MARKER_KEY);
    if (!raw) return null;
    const m2 = JSON.parse(raw);
    return typeof m2?.prev === "string" && typeof m2?.next === "string" ? m2 : null;
  } catch {
    return null;
  }
}
function writeSwapMarker(m2) {
  try {
    localStorage.setItem(SWAP_MARKER_KEY, JSON.stringify(m2));
  } catch {
  }
}
function clearSwapMarker() {
  try {
    localStorage.removeItem(SWAP_MARKER_KEY);
  } catch {
  }
}
let claimQueue = Promise.resolve();
let switchEpoch = 0;
function beginSwitch() {
  switchEpoch++;
  useLobbyStore.setState({
    switching: true,
    loaded: false,
    decorate: false,
    visitingId: null,
    visitingRoomId: null,
    wallpaperUrl: void 0,
    galleryUrls: {},
    iconImageUrls: {},
    ddayUrls: {},
    stickerUrls: {}
  });
  useLobbyMusicStore.getState().clearForAccountSwitch();
  restoredMusic = [];
  restoreHold = false;
}
async function applyArchive(archive) {
  await replaceAllLobbyMedia(archive.images ?? [], archive.tracks ?? [], archive.logs ?? []);
  if (archive.persistRaw) {
    localStorage.setItem(LOBBY_PERSIST_KEY, archive.persistRaw);
    await useLobbyStore.persist.rehydrate();
  } else {
    useLobbyStore.setState({ ...emptyLobbyState(), playMs: 0, playJoinTs: null });
  }
  try {
    await deleteAccountArchive(archive.accountId);
  } catch {
  }
}
function endSwitch(ownerId) {
  useLobbyStore.setState({
    ownerId,
    switching: false,
    loaded: false,
    decorate: false,
    visitingId: null,
    visitingRoomId: null,
    wallpaperUrl: void 0,
    galleryUrls: {},
    iconImageUrls: {},
    ddayUrls: {},
    stickerUrls: {}
  });
  void useLobbyMusicStore.getState().load();
  void useLobbyStore.getState().load();
}
async function settleSwapMarker(consumedPrevId) {
  const m2 = readSwapMarker();
  if (!m2) return;
  if (m2.prevRaw && m2.prev !== consumedPrevId) {
    try {
      const existing = await getAccountArchive(m2.prev);
      if (!existing) {
        await putAccountArchive({
          accountId: m2.prev,
          archivedAt: Date.now(),
          persistRaw: m2.prevRaw,
          images: [],
          tracks: [],
          logs: []
        });
      }
    } catch {
      return;
    }
  }
  clearSwapMarker();
}
async function swapLobbyAccount(prevId, nextId) {
  const priorMarker = readSwapMarker();
  const interrupted = !!priorMarker && priorMarker.prev === prevId;
  const persistRaw = localStorage.getItem(LOBBY_PERSIST_KEY);
  const activeWasEmpty = lobbyLooksEmpty(useLobbyStore.getState());
  if (!interrupted) writeSwapMarker({ prev: prevId, next: nextId, prevRaw: persistRaw });
  beginSwitch();
  useLobbyStore.setState({ ...emptyLobbyState(), playMs: 0, playJoinTs: null });
  if (!interrupted) {
    if (priorMarker && priorMarker.prev !== prevId && priorMarker.prevRaw) {
      try {
        const existing = await getAccountArchive(priorMarker.prev);
        if (!existing) {
          await putAccountArchive({
            accountId: priorMarker.prev,
            archivedAt: Date.now(),
            persistRaw: priorMarker.prevRaw,
            images: [],
            tracks: [],
            logs: []
          });
        }
      } catch {
      }
    }
    try {
      const restoreNeverLanded = !!priorMarker && priorMarker.next === prevId && activeWasEmpty;
      if (!(restoreNeverLanded && await getAccountArchive(prevId))) {
        const [images, tracks, logs] = await Promise.all([getAllLobbyImages(), getAllLobbyTracks(), getAllLobbyLogs()]);
        await putAccountArchive({ accountId: prevId, archivedAt: Date.now(), persistRaw, images, tracks, logs });
      }
    } catch {
    }
  } else if (priorMarker) {
    try {
      const existing = await getAccountArchive(prevId);
      const raw = priorMarker.prevRaw ?? persistRaw;
      if (!existing && raw !== null) {
        const [images, tracks, logs] = await Promise.all([getAllLobbyImages(), getAllLobbyTracks(), getAllLobbyLogs()]);
        await putAccountArchive({ accountId: prevId, archivedAt: Date.now(), persistRaw: raw, images, tracks, logs });
      }
    } catch {
    }
  }
  let established = false;
  let restoreFailed = false;
  try {
    const next = await getAccountArchive(nextId);
    if (next) {
      await applyArchive(next);
    } else {
      await replaceAllLobbyMedia([], [], []);
      const m2 = readSwapMarker();
      if (m2 && m2.prev === nextId && m2.prevRaw) {
        localStorage.setItem(LOBBY_PERSIST_KEY, m2.prevRaw);
        await useLobbyStore.persist.rehydrate();
      } else if (lobbyLooksEmpty(useLobbyStore.getState())) {
        const rr = await restoreFromServerIfAny(nextId);
        restoreFailed = rr === "error" || rr === "partial";
      }
    }
    established = true;
  } catch {
    const m2 = readSwapMarker();
    if (!m2 || m2.prev !== prevId || m2.next !== nextId) {
      writeSwapMarker({
        prev: prevId,
        next: nextId,
        prevRaw: m2 && m2.prev === prevId ? m2.prevRaw ?? persistRaw : void 0
      });
    }
    try {
      await replaceAllLobbyMedia([], [], []);
    } catch {
    }
  }
  if (established) await settleSwapMarker(nextId);
  if (restoreFailed) markServerRestorePending(nextId);
  endSwitch(nextId);
}
async function pullLobbyFromServer(accountId) {
  beginSwitch();
  try {
    return await restoreFromServerIfAny(accountId);
  } catch {
    return "error";
  } finally {
    endSwitch(accountId);
  }
}
async function lobbyMediaMissing() {
  const s = useLobbyStore.getState();
  const all = [
    s.wallpaper.imageId,
    ...s.gallery.map((g) => g.imageId),
    ...Object.values(s.iconImages),
    ...s.ddays.map((d) => d.imageId),
    ...s.stickers.map((k2) => k2.imageId)
  ];
  const ids = new Set(all.filter((x) => !!x));
  if (!ids.size) return null;
  try {
    const got = await getLobbyImages([...ids]);
    return got.length < ids.size;
  } catch {
    return null;
  }
}
const sessionImages = {};
let mediaCheckedFor = null;
let restoredMusic = [];
let restoreHold = false;
const SERVER_RESTORE_KEY = "orpg-lobby-restore-retry";
function markServerRestorePending(accountId) {
  try {
    localStorage.setItem(SERVER_RESTORE_KEY, accountId);
  } catch {
  }
  serverRestoreFailedFor = accountId;
}
function clearServerRestorePending() {
  try {
    localStorage.removeItem(SERVER_RESTORE_KEY);
  } catch {
  }
  serverRestoreFailedFor = null;
}
function readServerRestorePending() {
  if (serverRestoreFailedFor) return serverRestoreFailedFor;
  try {
    return localStorage.getItem(SERVER_RESTORE_KEY);
  } catch {
    return null;
  }
}
let serverRestoreFailedFor = null;
const LOBBY_SERVER_SEEN_KEY = "orpg-lobby-server-seen";
function markLobbyServerSeen(accountId) {
  if (!accountId) return;
  try {
    localStorage.setItem(LOBBY_SERVER_SEEN_KEY + ":" + accountId, "1");
  } catch {
  }
  serverSeenMem.add(accountId);
}
function readLobbyServerSeen(accountId) {
  if (serverSeenMem.has(accountId)) return true;
  try {
    return localStorage.getItem(LOBBY_SERVER_SEEN_KEY + ":" + accountId) !== null;
  } catch {
    return false;
  }
}
const serverSeenMem = /* @__PURE__ */ new Set();
const MUSIC_SEEN_KEY = "orpg-lobby-music-seen";
const musicSeenMem = /* @__PURE__ */ new Set();
function markLobbyMusicSeen(accountId) {
  if (!accountId) return;
  try {
    localStorage.setItem(MUSIC_SEEN_KEY + ":" + accountId, "1");
  } catch {
  }
  musicSeenMem.add(accountId);
}
function readLobbyMusicSeen(accountId) {
  if (musicSeenMem.has(accountId)) return true;
  try {
    return localStorage.getItem(MUSIC_SEEN_KEY + ":" + accountId) !== null;
  } catch {
    return false;
  }
}
const MUSIC_SHORT_KEY = "orpg-lobby-music-short";
const musicShortMem = /* @__PURE__ */ new Set();
function markMusicRestoreShort(accountId) {
  if (!accountId) return;
  musicShortMem.add(accountId);
  try {
    localStorage.setItem(MUSIC_SHORT_KEY + ":" + accountId, "1");
  } catch {
  }
}
function clearLobbyMusicShort(accountId) {
  if (!accountId) return;
  musicShortMem.delete(accountId);
  try {
    localStorage.removeItem(MUSIC_SHORT_KEY + ":" + accountId);
  } catch {
  }
}
function lobbyMusicPublishBlocked(accountId) {
  if (!accountId) return false;
  if (musicShortMem.has(accountId)) return true;
  try {
    return localStorage.getItem(MUSIC_SHORT_KEY + ":" + accountId) !== null;
  } catch {
    return false;
  }
}
const MUSIC_PUBLISHED_KEY = "orpg-lobby-music-pub";
function readPublishedMusicSig(accountId) {
  if (!accountId) return "";
  try {
    return localStorage.getItem(MUSIC_PUBLISHED_KEY + ":" + accountId) ?? "";
  } catch {
    return "";
  }
}
function writePublishedMusicSig(accountId, sig) {
  if (!accountId) return;
  try {
    localStorage.setItem(MUSIC_PUBLISHED_KEY + ":" + accountId, sig);
  } catch {
  }
}
function consumeLobbyPublishHold() {
  const hold = restoreHold;
  restoreHold = false;
  return hold;
}
function musicForPublish(local) {
  return local.length > 0 ? local : restoredMusic;
}
async function restoreLobbyMusicIfAny(accountId) {
  let landed = 0;
  let expected = 0;
  try {
    if (useLobbyMusicStore.getState().tracks.length > 0) return;
    const existing = await getAllLobbyTracks().catch(() => []);
    if (existing.length > 0) return;
    const tracks = await fetchLobbyMusic();
    if (!tracks || tracks.length === 0) return;
    expected = tracks.length;
    const now = Date.now();
    for (let i = 0; i < tracks.length; i++) {
      const t2 = tracks[i];
      if (!t2.src.startsWith("data:")) continue;
      try {
        await putLobbyTrack({
          id: "lt" + now.toString(36) + i.toString(36),
          title: t2.title || "무제",
          src: t2.src,
          cover: t2.cover,
          volume: t2.volume,
          // 곡별 음량 — 여기 안 적으면 서버에서 되받는 순간 전부 기본값으로 돌아간다
          createdAt: now + i
          // 추가순 = 목록 순서
        });
        landed++;
      } catch {
      }
    }
  } catch {
  } finally {
    if (expected > 0) {
      if (landed >= expected) clearLobbyMusicShort(accountId);
      else markMusicRestoreShort(accountId);
      if (landed > 0) markLobbyMusicSeen(accountId);
      try {
        useLobbyMusicStore.setState({ loaded: false });
        await useLobbyMusicStore.getState().load();
      } catch {
      }
    }
  }
}
async function pullLobbyMusicFromServer(accountId) {
  if (!accountId) return { status: "error" };
  const tracks = await fetchLobbyMusic();
  if (!tracks) return { status: "error" };
  if (tracks.length === 0) return { status: "empty" };
  const playable = tracks.filter((t2) => t2.src.startsWith("data:"));
  const dropped = tracks.length - playable.length;
  if (playable.length === 0) return { status: "error" };
  const now = Date.now();
  const oldIds = (await getAllLobbyTracks().catch(() => [])).map((t2) => t2.id);
  let landed = 0;
  for (let i = 0; i < playable.length; i++) {
    const t2 = playable[i];
    try {
      await putLobbyTrack({
        id: "lt" + now.toString(36) + i.toString(36),
        title: t2.title || "무제",
        src: t2.src,
        cover: t2.cover,
        volume: t2.volume,
        // 곡별 음량 — 자동 되받기(위)와 같은 규칙
        createdAt: now + i
        // 추가순 = 목록 순서
      });
      landed++;
    } catch {
    }
  }
  if (landed === 0) return { status: "error" };
  for (const id2 of oldIds) await deleteLobbyTrack(id2).catch(() => {
  });
  markLobbyMusicSeen(accountId);
  if (landed >= tracks.length) clearLobbyMusicShort(accountId);
  else markMusicRestoreShort(accountId);
  try {
    useLobbyMusicStore.setState({ loaded: false });
    await useLobbyMusicStore.getState().load();
    useLobbyMusicStore.setState({ currentId: null, playing: false, position: 0, duration: 0, seekReq: null });
  } catch {
  }
  return { status: "ok", landed, dropped };
}
async function restoreFromServerIfAny(accountId) {
  if (useAuthStore.getState().account?.role === "guest") return "empty";
  const got = await fetchLobbyResult(accountId);
  if (got.status === "error" || got.status === "locked") return "error";
  if (got.status === "none") return "empty";
  const snap2 = got.lobby;
  const isData = (s) => typeof s === "string" && s.startsWith("data:");
  const now = Date.now();
  let landed = 0;
  const inMemory = {};
  const putImg = async (dataUrl, prefix) => {
    const id2 = uid(prefix);
    try {
      await putLobbyImage({ id: id2, dataUrl, createdAt: now });
      landed++;
    } catch {
      inMemory[id2] = dataUrl;
      sessionImages[id2] = dataUrl;
    }
    return id2;
  };
  try {
    const patch = {};
    if (snap2.wallpaper) {
      const w2 = snap2.wallpaper;
      const fit = w2.fit === "contain" ? "contain" : "cover";
      patch.wallpaper = isData(w2.image) ? { kind: "image", color: w2.color || "", imageId: await putImg(w2.image, "lwp"), fit } : { kind: "solid", color: w2.color || "", fit };
    }
    if (snap2.colors) patch.colors = { ...snap2.colors };
    if (snap2.memoText) patch.memoText = snap2.memoText;
    if (snap2.calEvents && Object.keys(snap2.calEvents).length) {
      const cal = {};
      for (const [day, evs] of Object.entries(snap2.calEvents))
        cal[day] = (evs ?? []).map((e) => ({
          id: uid("ce"),
          text: e.text,
          color: e.color,
          repeat: e.repeat,
          repeatUntil: e.repeatUntil
        }));
      patch.calEvents = cal;
    }
    if (snap2.gallery?.length) {
      const items = [];
      for (const g of snap2.gallery) {
        items.push({
          id: uid("lg"),
          imageId: isData(g.image) ? await putImg(g.image, "lgi") : "",
          title: g.title || "",
          memo: g.memo || "",
          colors: Array.isArray(g.colors) ? g.colors.slice(0, 4) : [],
          frame: normalizeFrame(g.frame, "gallery")
          // 안 적으면 새 기기에서 그림 틀이 영영 사라진다
        });
      }
      if (items.length) patch.gallery = items;
    }
    if (snap2.ddays?.length) {
      const items = [];
      for (const d of snap2.ddays) {
        if (!d.date) continue;
        items.push({
          id: uid("dd"),
          imageId: isData(d.image) ? await putImg(d.image, "ddi") : "",
          title: d.title || "",
          emoji: d.emoji || "",
          mode: d.mode === "since" ? "since" : "until",
          date: d.date,
          frame: normalizeFrame(d.frame, "dday")
        });
      }
      if (items.length) patch.ddays = items;
    }
    if (snap2.iconImages && Object.keys(snap2.iconImages).length) {
      const icons = {};
      for (const [iconId, img] of Object.entries(snap2.iconImages))
        if (isData(img)) icons[iconId] = await putImg(img, "lic");
      patch.iconImages = icons;
    }
    if (snap2.iconPos) patch.iconPos = { ...snap2.iconPos };
    if (snap2.iconEmojis) patch.iconEmojis = { ...snap2.iconEmojis };
    if (snap2.iconLabels) patch.iconLabels = { ...snap2.iconLabels };
    if (snap2.iconSizes) patch.iconSizes = { ...snap2.iconSizes };
    if (snap2.hiddenIcons) patch.hiddenIcons = { ...snap2.hiddenIcons };
    if (snap2.stickers?.length) {
      const sk2 = [];
      for (const s of snap2.stickers) {
        if (!isData(s.image)) continue;
        sk2.push({
          id: uid("sk"),
          imageId: await putImg(s.image, "lst"),
          x: s.x,
          y: s.y,
          w: s.w,
          h: s.h,
          rot: typeof s.rot === "number" && isFinite(s.rot) ? s.rot : 0,
          border: !!s.border,
          borderColor: s.borderColor || "#ffffff",
          borderWidth: s.borderWidth || 3,
          shadow: s.shadow !== false,
          locked: false,
          z: sk2.length + 1
          // 배열 순서 = 겹침 순서(스냅샷 규약)
        });
      }
      if (sk2.length) {
        patch.stickers = sk2;
        patch.stickerSeq = sk2.length;
      }
    }
    if (snap2.widgets && Object.keys(snap2.widgets).length) {
      const wins = { ...defaultWidgets() };
      let maxZ = 1;
      for (const [key, w2] of Object.entries(snap2.widgets)) {
        if (!w2 || typeof w2 !== "object") continue;
        wins[key] = { open: !!w2.open, x: w2.x, y: w2.y, w: w2.w, h: w2.h, z: w2.z, min: !!w2.min };
        if (w2.z > maxZ) maxZ = w2.z;
      }
      patch.widgets = wins;
      patch.winSeq = maxZ + 1;
    }
    if (Object.keys(inMemory).length) {
      const cur = useLobbyStore.getState();
      const wall = patch.wallpaper?.imageId ?? cur.wallpaper.imageId;
      patch.wallpaperUrl = wall && inMemory[wall] || cur.wallpaperUrl;
      patch.galleryUrls = { ...cur.galleryUrls, ...inMemory };
      patch.iconImageUrls = { ...cur.iconImageUrls, ...inMemory };
      patch.ddayUrls = { ...cur.ddayUrls, ...inMemory };
      patch.stickerUrls = { ...cur.stickerUrls, ...inMemory };
    }
    useLobbyStore.setState(patch);
    clearServerRestorePending();
    restoredMusic = (snap2.music ?? []).map((m2) => ({ title: m2.title, cover: m2.cover }));
    restoreHold = true;
    markLobbyServerSeen(accountId);
    await restoreLobbyMusicIfAny(accountId);
    const expected = (snap2.wallpaper?.image ? 1 : 0) + Object.keys(snap2.iconImages ?? {}).length + (snap2.gallery ?? []).filter((g) => g.image).length + (snap2.ddays ?? []).filter((d) => d.image).length + (snap2.stickers ?? []).length;
    return landed < expected ? "partial" : "restored";
  } catch {
    return "error";
  }
}
async function restoreArchiveIfAny(accountId, opts) {
  const activeIsEmpty = lobbyLooksEmpty(useLobbyStore.getState()) || !!opts?.mediaGone;
  beginSwitch();
  let established = false;
  let restoreFailed = false;
  try {
    const archive = await getAccountArchive(accountId);
    if (archive && activeIsEmpty) {
      await applyArchive(archive);
    } else if (!archive) {
      const m2 = readSwapMarker();
      if (m2 && m2.prev === accountId && m2.prevRaw && activeIsEmpty) {
        localStorage.setItem(LOBBY_PERSIST_KEY, m2.prevRaw);
        await useLobbyStore.persist.rehydrate();
      } else {
        if (opts?.wipeResidualMedia) {
          await replaceAllLobbyMedia([], [], []);
        }
        if (activeIsEmpty || opts?.serverRetry) {
          const r2 = await restoreFromServerIfAny(accountId);
          restoreFailed = r2 === "error" || r2 === "partial";
        }
      }
    }
    if (archive && !activeIsEmpty && opts?.serverRetry) {
      const r2 = await restoreFromServerIfAny(accountId);
      restoreFailed = r2 === "error" || r2 === "partial";
    }
    established = true;
  } catch {
    if (!readSwapMarker()) writeSwapMarker({ prev: accountId, next: accountId });
  }
  if (established) await settleSwapMarker(accountId);
  if (restoreFailed) markServerRestorePending(accountId);
  endSwitch(accountId);
}
function lobbyRestorePending() {
  const s = useLobbyStore.getState();
  const owner = s.ownerId;
  if (owner && readServerRestorePending() === owner) {
    if (lobbyLooksUndecorated(s)) return true;
    clearServerRestorePending();
  }
  const m2 = readSwapMarker();
  return !!m2 && m2.next === owner;
}
function purgeLobbyForDeletedAccount(accountId) {
  claimQueue = claimQueue.then(async () => {
    try {
      await deleteAccountArchive(accountId);
    } catch {
    }
    const m2 = readSwapMarker();
    if (m2 && (m2.prev === accountId || m2.next === accountId)) await settleSwapMarker(accountId);
    if (useLobbyStore.getState().ownerId !== accountId) return;
    beginSwitch();
    try {
      await replaceAllLobbyMedia([], [], []);
    } catch {
    }
    useLobbyStore.setState({
      ...emptyLobbyState(),
      playMs: 0,
      playJoinTs: null,
      ownerId: void 0,
      switching: false
    });
    void useLobbyMusicStore.getState().load();
  }).catch(() => {
  });
}
let lastClaimedAccountId;
let lastRole;
useAuthStore.subscribe((s) => {
  const id2 = s.account?.id;
  if (id2) {
    if (id2 !== lastClaimedAccountId) {
      lastClaimedAccountId = id2;
      useLobbyStore.getState().claimForAccount(id2);
    }
  } else {
    lastClaimedAccountId = void 0;
    useLobbyStore.setState({ visitingId: null, visitingRoomId: null });
  }
  const role = s.account?.role;
  if (role === "guest" && lastRole !== "guest") useLobbyStore.getState().setDecorate(false);
  lastRole = role;
});
const SNAPSHOT_IMAGE_BUDGET = 9e6;
function lobbyImageRefCount(s) {
  return (s.wallpaper.imageId ? 1 : 0) + s.gallery.filter((g) => g.imageId).length + Object.values(s.iconImages).filter(Boolean).length + s.ddays.filter((d) => d.imageId).length + s.stickers.filter((k2) => k2.imageId).length;
}
function lobbyImagesMissing(s) {
  if (s.wallpaper.imageId && !s.wallpaperUrl) return true;
  for (const id2 of Object.values(s.iconImages)) if (id2 && !s.iconImageUrls[id2]) return true;
  for (const g of s.gallery) if (g.imageId && !s.galleryUrls[g.imageId]) return true;
  for (const d of s.ddays) if (d.imageId && !s.ddayUrls[d.imageId]) return true;
  for (const k2 of s.stickers) if (k2.imageId && !s.stickerUrls[k2.imageId]) return true;
  return false;
}
function buildLobbySnapshot(s, music) {
  let budget = SNAPSHOT_IMAGE_BUDGET;
  const take = (url2) => {
    if (url2 && url2.length <= budget) {
      budget -= url2.length;
      return url2;
    }
    return void 0;
  };
  const wallpaperImage = take(s.wallpaperUrl);
  const iconImages = {};
  for (const [k2, imgId] of Object.entries(s.iconImages)) {
    const url2 = take(s.iconImageUrls[imgId]);
    if (url2) iconImages[k2] = url2;
  }
  const galleryOut = s.gallery.map((g) => ({
    title: g.title,
    memo: g.memo,
    colors: g.colors,
    image: take(s.galleryUrls[g.imageId]),
    ...g.frame ? { frame: g.frame } : {}
  }));
  const ddaysOut = s.ddays.map((d) => {
    const img = d.imageId ? take(s.ddayUrls[d.imageId]) : void 0;
    const base = { title: d.title, emoji: d.emoji, mode: d.mode, date: d.date, ...d.frame ? { frame: d.frame } : {} };
    return img ? { ...base, image: img } : base;
  });
  const musicOut = music.map((t2) => {
    const cover = take(t2.cover);
    return cover ? { title: t2.title, cover } : { title: t2.title };
  });
  const calEventsOut = {};
  for (const [day, list2] of Object.entries(s.calEvents)) {
    if (Array.isArray(list2) && list2.length)
      calEventsOut[day] = list2.map((e) => ({ text: e.text, color: e.color, repeat: e.repeat, repeatUntil: e.repeatUntil }));
  }
  const widgetsOut = {};
  for (const [key, w2] of Object.entries(s.widgets)) {
    widgetsOut[key] = {
      open: w2.open,
      x: Math.round(w2.x),
      y: Math.round(w2.y),
      w: Math.round(w2.w),
      h: Math.round(w2.h),
      z: Math.round(w2.z),
      min: w2.min
    };
  }
  const stickersOut = [...s.stickers].sort((a, b) => a.z - b.z).map((k2) => {
    const image = take(s.stickerUrls[k2.imageId]);
    return image ? { x: k2.x, y: k2.y, w: k2.w, h: k2.h, rot: k2.rot, border: k2.border, borderColor: k2.borderColor, borderWidth: k2.borderWidth, shadow: k2.shadow, image } : null;
  }).filter((k2) => k2 !== null);
  return {
    colors: { ...s.colors },
    wallpaper: {
      // 실제 포함되는 이미지 유무로 kind 를 정직하게 — 단색+이미지가 공존할 수 있어 둘 다 보낸다(색=여백, 이미지=오버레이).
      kind: wallpaperImage ? "image" : "solid",
      color: s.wallpaper.color,
      fit: s.wallpaper.fit ?? "cover",
      image: wallpaperImage
    },
    memoText: s.memoText,
    gallery: galleryOut,
    music: musicOut,
    ddays: ddaysOut,
    calEvents: calEventsOut,
    iconImages,
    iconPos: s.iconPos,
    iconEmojis: { ...s.iconEmojis },
    iconLabels: { ...s.iconLabels },
    iconSizes: { ...s.iconSizes },
    hiddenIcons: { ...s.hiddenIcons },
    stickers: stickersOut,
    widgets: widgetsOut,
    updatedAt: Date.now()
  };
}
const useLobbyStore$1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  CAL_EVENT_COLORS,
  CAL_REPEAT_LABEL,
  GALLERY_DEFAULT_COLORS,
  ICON_LABEL_MAX,
  ICON_SIZE_DEFAULT,
  ICON_SIZE_MAX,
  ICON_SIZE_MIN,
  LOBBY_COLOR_VARS,
  RECENT_VISIT_MAX,
  buildLobbySnapshot,
  clearLobbyMusicShort,
  consumeLobbyPublishHold,
  lobbyImageRefCount,
  lobbyImagesMissing,
  lobbyMusicPublishBlocked,
  lobbyRestorePending,
  markLobbyMusicSeen,
  markLobbyServerSeen,
  musicForPublish,
  pullLobbyFromServer,
  pullLobbyMusicFromServer,
  purgeLobbyForDeletedAccount,
  readPublishedMusicSig,
  snapshotLooksBlank,
  useLobbyStore,
  writePublishedMusicSig
}, Symbol.toStringTag, { value: "Module" }));
let seq$1 = 0;
const useDialogStore = create((set, get) => {
  const closePrev = () => {
    const cur = get().dialog;
    if (cur) cur.resolve(false, "dismiss");
  };
  return {
    dialog: null,
    open: (opts) => new Promise((resolve) => {
      closePrev();
      set({
        dialog: {
          ...opts,
          kind: "prompt",
          id: ++seq$1,
          resolve: (ok2, value2) => resolve(ok2 ? value2 ?? "" : null)
        }
      });
    }),
    confirm: (opts) => new Promise((resolve) => {
      closePrev();
      set({ dialog: { ...opts, kind: "confirm", id: ++seq$1, resolve: (ok2) => resolve(ok2) } });
    }),
    confirmDismiss: (opts) => new Promise((resolve) => {
      closePrev();
      set({
        dialog: {
          ...opts,
          kind: "confirm",
          id: ++seq$1,
          // 취소 버튼은 false, 배경/ESC 닫힘은 'dismissed' — 둘의 뜻이 다른 대화상자만 이 길을 쓴다.
          resolve: (ok2, value2) => resolve(ok2 ? true : value2 === "dismiss" ? "dismissed" : false)
        }
      });
    }),
    alert: (opts) => new Promise((resolve) => {
      closePrev();
      set({ dialog: { ...opts, kind: "alert", id: ++seq$1, resolve: () => resolve() } });
    }),
    submit: (ok2, value2) => {
      const cur = get().dialog;
      if (cur) cur.resolve(ok2, value2);
      set({ dialog: null });
    }
  };
});
function promptText(opts) {
  return useDialogStore.getState().open(opts);
}
function confirmDialog(opts) {
  return useDialogStore.getState().confirm(typeof opts === "string" ? { message: opts } : opts);
}
function confirmDismissDialog(opts) {
  return useDialogStore.getState().confirmDismiss(opts);
}
function alertDialog(opts) {
  return useDialogStore.getState().alert(typeof opts === "string" ? { message: opts } : opts);
}
function readableText(hex) {
  const m2 = /^#?([0-9a-fA-F]{6})$/.exec(hex.trim());
  if (!m2) return "";
  const n2 = parseInt(m2[1], 16);
  const r2 = n2 >> 16 & 255;
  const g = n2 >> 8 & 255;
  const b = n2 & 255;
  const L2 = (0.299 * r2 + 0.587 * g + 0.114 * b) / 255;
  return L2 > 0.58 ? "#14171e" : "#eef1f7";
}
const gradCss = (g) => g && g.from && g.to ? `linear-gradient(${g.angle ?? 180}deg, ${g.from}, ${g.to})` : "";
function computeSheetVars(ap) {
  const a = ap ?? {};
  const color = a.color ?? "";
  const bg2 = a.bg ?? "";
  const text = a.text ?? "";
  const num = a.num ?? "";
  const effectiveText = text || (bg2 ? readableText(bg2) : "");
  const vars = {};
  if (color) vars["--sheet"] = color;
  if (bg2) vars["--sheet-bg-user"] = bg2;
  if (effectiveText) vars["--sheet-text-user"] = effectiveText;
  if (a.accentText) vars["--sheet-accent-text"] = a.accentText;
  if (a.bar) vars["--sheet-bar"] = a.bar;
  if (a.title) vars["--sheet-title"] = a.title;
  if (num) vars["--sheet-num"] = num;
  if (a.check) vars["--sheet-check"] = a.check;
  if (a.orn) vars["--sheet-orn"] = a.orn;
  if (a.border) vars["--sheet-border"] = a.border;
  if (a.eyebrowColor) vars["--sheet-eyebrow"] = a.eyebrowColor;
  if (a.bgImage) vars["--sheet-bg-image"] = `url("${a.bgImage}")`;
  if (a.tab) vars["--sheet-tab"] = a.tab;
  if (a.field) vars["--sheet-field"] = a.field;
  if (a.card) vars["--sheet-card"] = a.card;
  if (a.headTop) vars["--sheet-head-top"] = a.headTop;
  if (a.headBottom) vars["--sheet-head-bottom"] = a.headBottom;
  if (a.tabActive) vars["--sheet-tab-active"] = a.tabActive;
  if (a.section) vars["--sheet-section"] = a.section;
  const fills = [
    ["--sheet-bg-fill", a.bgGrad],
    ["--sheet-head-fill", a.headGrad],
    ["--sheet-tab-fill", a.tabGrad],
    ["--sheet-card-fill", a.cardGrad],
    ["--sheet-bar-fill", a.barGrad]
  ];
  for (const [name, g] of fills) {
    const css = gradCss(g);
    if (css) vars[name] = css;
  }
  const numColor = num || color;
  if (numColor) vars["--sheet-num-text"] = readableText(numColor);
  return {
    vars,
    customText: !!effectiveText,
    customBar: !!(a.bar || a.barGrad),
    solid: (a.style ?? "gradient") === "solid"
  };
}
function logRendererError(info) {
  try {
    const w2 = window;
    w2.api?.logError?.(info);
  } catch {
  }
  console.error("[renderer]", info.source ?? "", info.message, info.stack ?? "");
}
function canOpenLogFolder() {
  const w2 = window;
  return !!w2.api?.openLogs;
}
function openLogFolder() {
  try {
    const w2 = window;
    w2.api?.openLogs?.();
  } catch {
  }
}
function Icon({
  name,
  size = 20,
  fill = false,
  weight = 400,
  className,
  style,
  title: title2
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: "material-symbols-outlined" + (className ? " " + className : ""),
      style: {
        fontSize: size,
        lineHeight: 1,
        verticalAlign: "middle",
        fontVariationSettings: `'FILL' ${fill ? 1 : 0}, 'wght' ${weight}, 'GRAD' 0, 'opsz' ${size}`,
        ...style
      },
      title: title2,
      "aria-hidden": title2 ? void 0 : "true",
      children: name
    }
  );
}
function BoxIcon({
  size = 17,
  className,
  style
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      height: size,
      width: size,
      viewBox: "0 -960 960 960",
      fill: "currentColor",
      "aria-hidden": true,
      className,
      style: { flex: "none", ...style },
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M440-183v-274L200-596v274l240 139Zm80 0 240-139v-274L520-457v274Zm-40-343 237-137-237-137-237 137 237 137ZM160-252q-19-11-29.5-29T120-321v-318q0-22 10.5-40t29.5-29l280-161q19-11 40-11t40 11l280 161q19 11 29.5 29t10.5 40v318q0 22-10.5 40T800-252L520-91q-19 11-40 11t-40-11L160-252Zm320-228Z" })
    }
  );
}
function Login({ onBack, defaultUsername } = {}) {
  const login = useAuthStore((s) => s.login);
  const signup = useAuthStore((s) => s.signup);
  const loading = useAuthStore((s) => s.loading);
  const error = useAuthStore((s) => s.error);
  const clearError = useAuthStore((s) => s.clearError);
  const [mode, setMode] = reactExports.useState("login");
  const [username, setUsername] = reactExports.useState(defaultUsername ?? "");
  const [password, setPassword] = reactExports.useState("");
  const [autoLogin, setAutoLogin] = reactExports.useState(() => isAutoLoginEnabled());
  async function submit() {
    if (loading || !username.trim() || !password) return;
    const ok2 = mode === "login" ? await login(username, password) : await signup(username, password);
    if (ok2) {
      if (mode === "login" && autoLogin) {
        void enableAutoLogin({ server: getServerUrl(), username: username.trim(), password });
      } else {
        void clearAutoLogin();
      }
    }
  }
  function toggleAutoLogin(on2) {
    setAutoLogin(on2);
    if (!on2) void clearAutoLogin();
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lobby", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "auth-card card", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "connect-logo", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(BoxIcon, { size: 36, className: "connect-logo-ic" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "logo", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: "타코야키" }),
        "박스"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "connect-tagline connect-tagline-cta", children: "몰입도를 높이는 비주얼 노벨 역극과 TRPG 세션을 친구들과 함께." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: SRV_LINE, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: SRV_PILL, title: getServerUrl(), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { name: "public", size: 12 }),
      " ",
      getServerUrl().replace(/^https?:\/\//, "")
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "auth-tabs", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          className: "auth-tab" + (mode === "login" ? " on" : ""),
          onClick: () => {
            setMode("login");
            clearError();
          },
          children: "로그인"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          className: "auth-tab" + (mode === "signup" ? " on" : ""),
          onClick: () => {
            setMode("signup");
            clearError();
          },
          children: "회원가입"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "field", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { children: "아이디" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          className: "input",
          value: username,
          onChange: (e) => setUsername(e.target.value),
          placeholder: "아이디 (2자 이상)",
          autoFocus: true,
          onKeyDown: (e) => {
            if (e.key === "Enter") void submit();
          }
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "field", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { children: "비밀번호" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          className: "input",
          type: "password",
          value: password,
          onChange: (e) => setPassword(e.target.value),
          placeholder: "비밀번호 (4자 이상)",
          onKeyDown: (e) => {
            if (e.key === "Enter") void submit();
          }
        }
      )
    ] }),
    mode === "login" && isAutoLoginSupported() && /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "auth-check", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          type: "checkbox",
          checked: autoLogin,
          onChange: (e) => toggleAutoLogin(e.target.checked)
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "자동 로그인" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        className: "btn pri",
        style: { width: "100%", justifyContent: "center" },
        onClick: () => void submit(),
        disabled: loading,
        children: loading ? "처리 중…" : mode === "login" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { name: "login", size: 16 }),
          " 로그인"
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { name: "person_add", size: 16 }),
          " 회원가입"
        ] })
      }
    ),
    error && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hint", style: { color: "var(--danger, #ef6f8e)" }, children: [
      "⚠ ",
      error
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "auth-foot", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: 14 }, children: [
      onBack && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "auth-srv", onClick: onBack, title: "서버 연결(메인) 화면으로 돌아갑니다", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { name: "arrow_back", size: 13 }),
        " 처음 화면으로"
      ] }),
      canOpenLogFolder() && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "auth-srv", onClick: openLogFolder, title: "오류 로그(orpg-main.log)가 저장된 폴더를 엽니다", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { name: "description", size: 13 }),
        " 로그 폴더 열기"
      ] })
    ] }) })
  ] }) });
}
const SRV_LINE = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 8,
  flexWrap: "wrap",
  marginBottom: 2
};
const SRV_PILL = {
  display: "inline-flex",
  alignItems: "center",
  gap: 5,
  fontSize: 11.5,
  fontWeight: 700,
  color: "var(--tx2, #aeb6cc)",
  background: "rgba(120,130,150,0.14)",
  padding: "3px 10px",
  borderRadius: 999,
  maxWidth: 360,
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap"
};
function ServerConnect({ onReady }) {
  const [server, setServer] = reactExports.useState(() => getServerUrl() || webDefaultServerUrl());
  const input = reactExports.useRef(null);
  reactExports.useEffect(() => {
    const id2 = requestAnimationFrame(() => input.current?.focus());
    return () => cancelAnimationFrame(id2);
  }, []);
  function proceed() {
    const raw = server.trim();
    if (!raw) return;
    const isLocal = /^(localhost|127\.|192\.168\.|10\.|172\.(1[6-9]|2[0-9]|3[01])\.|100\.(6[4-9]|[7-9][0-9]|1[01][0-9]|12[0-7])\.|\[)/i.test(
      raw
    ) || /^[^/:]+\.local(:\d+)?(\/|$)/i.test(raw);
    const u2 = /^https?:\/\//i.test(raw) ? raw : (isLocal ? "http://" : "https://") + raw;
    setServer(u2);
    setServerUrl(u2);
    onReady();
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lobby", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "auth-card card connect-card", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "connect-logo", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(BoxIcon, { size: 44, className: "connect-logo-ic" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "logo", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: "타코야키" }),
        "박스"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "connect-tagline connect-tagline-cta", children: "몰입도를 높이는 비주얼 노벨 역극과 TRPG 세션을 친구들과 함께." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "field", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { children: "서버 주소" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          ref: input,
          className: "input",
          value: server,
          onChange: (e) => setServer(e.target.value),
          placeholder: "예: https://your-server.up.railway.app",
          onKeyDown: (e) => {
            if (e.key === "Enter") proceed();
          }
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        className: "btn pri",
        style: { width: "100%", justifyContent: "center" },
        onClick: proceed,
        disabled: !server.trim(),
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { name: "login", size: 16 }),
          " 접속"
        ]
      }
    ),
    canOpenLogFolder() && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "auth-foot", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "auth-srv", onClick: openLogFolder, title: "오류 로그(orpg-main.log)가 저장된 폴더를 엽니다", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { name: "description", size: 13 }),
      " 로그 폴더 열기"
    ] }) })
  ] }) });
}
let lastField = null;
function isTextField(el2) {
  if (!el2) return false;
  if (el2.isContentEditable) return true;
  if (el2.tagName === "TEXTAREA") return true;
  if (el2.tagName === "INPUT") {
    const t2 = el2.type;
    return !["file", "checkbox", "radio", "button", "submit", "reset", "color", "range", "image"].includes(t2);
  }
  return false;
}
function restoreFieldFocus() {
  if (lastField && !lastField.isConnected) lastField = null;
  const target = document.querySelector("[data-map-text-input]") ?? (lastField && lastField.isConnected ? lastField : document.querySelector("[data-chat-input]"));
  target?.focus();
}
function reviveImeFocus(el2) {
  if (!el2 || !el2.isConnected) return;
  const field = el2;
  const start = typeof field.selectionStart === "number" ? field.selectionStart : null;
  const end = typeof field.selectionEnd === "number" ? field.selectionEnd : null;
  field.blur();
  requestAnimationFrame(() => {
    if (!field.isConnected) return;
    field.focus();
    if (start != null && end != null) {
      field.setSelectionRange?.(start, end);
    }
  });
}
function installFocusGuard() {
  const onFocusIn = (e) => {
    const t2 = e.target;
    if (!t2) return;
    if (t2.closest("[data-bgm-host]")) {
      t2.blur?.();
      restoreFieldFocus();
      return;
    }
    if (isTextField(t2)) lastField = t2;
  };
  const onWinFocus = () => {
    setTimeout(() => {
      const a = document.activeElement;
      const lost = !a || a === document.body || a.tagName === "INPUT" && a.type === "file" || !!a.closest("[data-bgm-host]");
      if (lost) restoreFieldFocus();
    }, 0);
  };
  document.addEventListener("focusin", onFocusIn);
  window.addEventListener("focus", onWinFocus);
  return () => {
    document.removeEventListener("focusin", onFocusIn);
    window.removeEventListener("focus", onWinFocus);
  };
}
function DialogHost() {
  const dialog = useDialogStore((s) => s.dialog);
  const submit = useDialogStore((s) => s.submit);
  const [val, setVal] = reactExports.useState("");
  const fieldRef = reactExports.useRef(null);
  const okRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (!dialog) return;
    if (dialog.kind === "prompt") setVal(dialog.defaultValue ?? "");
    const id2 = requestAnimationFrame(() => {
      if (dialog.kind === "prompt") {
        const el2 = fieldRef.current;
        if (el2) {
          el2.focus();
          el2.select();
        }
      } else {
        okRef.current?.focus();
      }
    });
    return () => cancelAnimationFrame(id2);
  }, [dialog]);
  reactExports.useEffect(() => {
    if (!dialog) restoreFieldFocus();
  }, [dialog]);
  if (!dialog) return null;
  const isPrompt = dialog.kind === "prompt";
  const isAlert = dialog.kind === "alert";
  const ok2 = () => submit(true, isPrompt ? val : void 0);
  const cancel = () => submit(false);
  const dismiss = () => submit(false, "dismiss");
  const icon = isPrompt ? "edit" : isAlert ? "info" : "help";
  const title2 = dialog.title ?? (isPrompt ? "입력" : isAlert ? "알림" : "확인");
  const hasIntro = !!dialog.label || !!dialog.message;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "backdrop", style: { zIndex: 8e3 }, onClick: dismiss }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "modal", style: { width: 400, maxWidth: "92vw", padding: 18, zIndex: 8001 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, marginBottom: hasIntro ? 8 : 12 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { name: icon, size: 18 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("b", { style: { fontSize: 15 }, children: title2 })
      ] }),
      dialog.message && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { marginBottom: 4, lineHeight: 1.6, whiteSpace: "pre-line", fontSize: 13.5 }, children: dialog.message }),
      dialog.label && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "muted small", style: { marginBottom: 8, lineHeight: 1.5, whiteSpace: "pre-line" }, children: dialog.label }),
      isPrompt && (dialog.multiline ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "textarea",
        {
          ref: (el2) => fieldRef.current = el2,
          className: "input",
          rows: 4,
          value: val,
          placeholder: dialog.placeholder,
          onChange: (e) => setVal(e.target.value),
          onKeyDown: (e) => {
            if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) ok2();
            if (e.key === "Escape") dismiss();
          },
          style: { width: "100%", resize: "vertical", fontFamily: "inherit", lineHeight: 1.5 }
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          ref: (el2) => fieldRef.current = el2,
          className: "input",
          value: val,
          placeholder: dialog.placeholder,
          onChange: (e) => setVal(e.target.value),
          onKeyDown: (e) => {
            if (e.key === "Enter") ok2();
            if (e.key === "Escape") dismiss();
          },
          style: { width: "100%" }
        }
      )),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 16 }, children: [
        !isAlert && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn", onClick: cancel, children: dialog.cancelText ?? "취소" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            ref: okRef,
            className: "btn pri",
            onClick: ok2,
            onKeyDown: (e) => {
              if (e.key === "Escape") dismiss();
            },
            style: dialog.tone === "danger" ? {
              background: "var(--danger, #d9534f)",
              borderColor: "var(--danger, #d9534f)",
              color: "#fff"
            } : void 0,
            children: dialog.okText ?? "확인"
          }
        )
      ] })
    ] })
  ] });
}
function BusyOverlay() {
  const busy = useUIStore((s) => s.busy);
  if (!busy) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "busy-overlay", role: "status", "aria-live": "polite", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "busy-card", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "busy-spinner", "aria-hidden": true }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: busy })
  ] }) });
}
function ImageLightbox() {
  const src = useUIStore((s) => s.lightbox);
  const close = useUIStore((s) => s.setLightbox);
  const [zoomed, setZoomed] = reactExports.useState(false);
  reactExports.useEffect(() => {
    setZoomed(false);
  }, [src]);
  reactExports.useEffect(() => {
    if (!src) return;
    const onKey = (e) => {
      if (e.key === "Escape") close(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [src, close]);
  if (!src) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "img-lightbox" + (zoomed ? " zoomed" : ""), onClick: () => close(null), children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "img",
      {
        className: "img-lightbox-img",
        src,
        alt: "",
        referrerPolicy: "no-referrer",
        title: zoomed ? "클릭하면 화면에 맞추기" : "클릭하면 원본 크기로 보기",
        onClick: (e) => {
          e.stopPropagation();
          setZoomed((z2) => !z2);
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "img-lightbox-close iconbtn", title: "닫기 (ESC)", onClick: () => close(null), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { name: "close", size: 18 }) })
  ] });
}
const DB_NAME$3 = "orpg-portraits";
const STORE$1 = "blobs";
const VERSION$2 = 1;
function hasPortraitDb() {
  return typeof indexedDB !== "undefined";
}
let dbPromise$2 = null;
function openDb$2() {
  if (dbPromise$2) return dbPromise$2;
  const p2 = new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME$3, VERSION$2);
    req.onupgradeneeded = () => {
      const db2 = req.result;
      if (!db2.objectStoreNames.contains(STORE$1)) db2.createObjectStore(STORE$1, { keyPath: "key" });
    };
    req.onsuccess = () => {
      const db2 = req.result;
      db2.onclose = () => {
        if (dbPromise$2 === p2) dbPromise$2 = null;
      };
      db2.onversionchange = () => {
        db2.close();
        if (dbPromise$2 === p2) dbPromise$2 = null;
      };
      resolve(db2);
    };
    req.onerror = () => reject(req.error ?? new Error("IndexedDB(portraits) 열기 실패"));
  });
  dbPromise$2 = p2;
  p2.catch(() => {
    if (dbPromise$2 === p2) dbPromise$2 = null;
  });
  return p2;
}
async function putPortrait(key, dataUrl) {
  if (!hasPortraitDb()) return;
  const db2 = await openDb$2();
  await new Promise((resolve, reject) => {
    const req = db2.transaction(STORE$1, "readwrite").objectStore(STORE$1).put({ key, dataUrl });
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}
async function getPortraits(keys) {
  const out = /* @__PURE__ */ new Map();
  if (!hasPortraitDb() || keys.length === 0) return out;
  const db2 = await openDb$2();
  await new Promise((resolve, reject) => {
    const tx = db2.transaction(STORE$1, "readonly");
    const os = tx.objectStore(STORE$1);
    for (const k2 of keys) {
      const req = os.get(k2);
      req.onsuccess = () => {
        const r2 = req.result;
        if (r2) out.set(r2.key, r2.dataUrl);
      };
    }
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error);
  });
  return out;
}
async function getAllPortraits() {
  if (!hasPortraitDb()) return [];
  const db2 = await openDb$2();
  return new Promise((resolve, reject) => {
    const req = db2.transaction(STORE$1, "readonly").objectStore(STORE$1).getAll();
    req.onsuccess = () => resolve(req.result ?? []);
    req.onerror = () => reject(req.error);
  });
}
async function replaceAllPortraits(rows) {
  if (!hasPortraitDb()) return;
  const db2 = await openDb$2();
  await new Promise((resolve, reject) => {
    const tx = db2.transaction(STORE$1, "readwrite");
    const os = tx.objectStore(STORE$1);
    os.clear();
    for (const r2 of rows) if (r2 && typeof r2.key === "string" && typeof r2.dataUrl === "string") os.put(r2);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error);
  });
}
async function gcPortraits(keep) {
  if (!hasPortraitDb()) return;
  const db2 = await openDb$2();
  await new Promise((resolve, reject) => {
    const tx = db2.transaction(STORE$1, "readwrite");
    const os = tx.objectStore(STORE$1);
    const req = os.getAllKeys();
    req.onsuccess = () => {
      for (const k2 of req.result) {
        if (typeof k2 === "string" && !keep.has(k2)) os.delete(k2);
      }
    };
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error);
  });
}
const REF_PREFIX$1 = "idb:";
function keyForDataUrl(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `${s.length.toString(36)}_${(h >>> 0).toString(36)}`;
}
function mapPortraits(state, fn) {
  if (!state || typeof state !== "object") return state;
  const s = state;
  if (!s.characters || typeof s.characters !== "object") return state;
  const characters = {};
  for (const [id2, c] of Object.entries(s.characters)) characters[id2] = mapCharacter(c, fn);
  return { ...s, characters };
}
function mapCharacter(c, fn) {
  if (!c || typeof c !== "object") return c;
  const ch2 = c;
  const p2 = ch2.portrait;
  if (!p2 || typeof p2 !== "object") return c;
  return {
    ...ch2,
    portrait: {
      ...p2,
      headshot: fn(p2.headshot),
      standings: Array.isArray(p2.standings) ? p2.standings.map(fn) : p2.standings,
      headshots: Array.isArray(p2.headshots) ? p2.headshots.map(fn) : p2.headshots
    }
  };
}
function slimPortraits(state, put) {
  const keys = /* @__PURE__ */ new Set();
  const toRef = (v2) => {
    if (typeof v2 === "string" && v2.startsWith("data:")) {
      const key = keyForDataUrl(v2);
      keys.add(key);
      put(key, v2);
      return REF_PREFIX$1 + key;
    }
    return v2;
  };
  return { state: mapPortraits(state, toRef), keys };
}
function inflatePortraits(state, source) {
  const fromRef = (v2) => {
    if (typeof v2 === "string" && v2.startsWith(REF_PREFIX$1)) return source.get(v2.slice(REF_PREFIX$1.length)) ?? "";
    return v2;
  };
  return mapPortraits(state, fromRef);
}
function collectPortraitRefs(state) {
  const out = /* @__PURE__ */ new Set();
  mapPortraits(state, (v2) => {
    if (typeof v2 === "string" && v2.startsWith(REF_PREFIX$1)) out.add(v2.slice(REF_PREFIX$1.length));
    return v2;
  });
  return Array.from(out);
}
let timer = null;
const pending = /* @__PURE__ */ new Map();
function flush() {
  if (timer) {
    clearTimeout(timer);
    timer = null;
  }
  for (const [k2, v2] of pending) {
    try {
      localStorage.setItem(k2, v2);
    } catch {
    }
  }
  pending.clear();
}
function writeLocalDebounced(name, value2, delay = 600) {
  pending.set(name, value2);
  if (timer) clearTimeout(timer);
  timer = setTimeout(flush, delay);
}
if (typeof window !== "undefined") {
  const onHide = () => {
    if (pending.size) flush();
  };
  window.addEventListener("pagehide", onHide);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") onHide();
  });
}
const stored = /* @__PURE__ */ new Set();
const portraitStorage = {
  async getItem(name) {
    let raw = null;
    try {
      raw = localStorage.getItem(name);
    } catch {
      return null;
    }
    if (raw == null) return null;
    let env;
    try {
      env = JSON.parse(raw);
    } catch {
      return null;
    }
    if (!hasPortraitDb()) return env;
    const refs = collectPortraitRefs(env.state);
    if (refs.length === 0) return env;
    const map = await getPortraits(refs);
    for (const k2 of map.keys()) stored.add(k2);
    return { ...env, state: inflatePortraits(env.state, map) };
  },
  async setItem(name, value2) {
    if (!hasPortraitDb()) {
      writeLocalDebounced(name, JSON.stringify(value2));
      return;
    }
    const news = [];
    const seen2 = /* @__PURE__ */ new Set();
    const sink = (key, dataUrl) => {
      if (stored.has(key) || seen2.has(key)) return;
      seen2.add(key);
      news.push([key, dataUrl]);
    };
    const { state, keys } = slimPortraits(value2.state, sink);
    for (const [k2, v2] of news) {
      try {
        await putPortrait(k2, v2);
        stored.add(k2);
      } catch {
      }
    }
    writeLocalDebounced(name, JSON.stringify({ ...value2, state }));
    gcPortraits(keys).catch(() => {
    });
  },
  removeItem(name) {
    pending.delete(name);
    try {
      localStorage.removeItem(name);
    } catch {
    }
    stored.clear();
    gcPortraits(/* @__PURE__ */ new Set()).catch(() => {
    });
  }
};
function rsCharacteristics(rs) {
  return (rs?.characteristics ?? []).map((c) => ({ key: c.key, ko: c.label }));
}
function rsBuildSkills(rs, c) {
  return (rs?.skills ?? []).map((s) => {
    const base = s.baseFormula === "EDU" ? c.EDU : s.baseFormula === "DEX_HALF" ? Math.floor(c.DEX / 2) : s.base;
    return { name: s.name, base, value: base };
  });
}
function rsMadness(rs) {
  const byId = {};
  for (const t2 of rs?.tables ?? []) byId[t2.id] = t2.entries;
  return {
    realtimeTemp: byId.realtimeTemp ?? [],
    realtimeIndef: byId.realtimeIndef ?? [],
    summary: byId.summary ?? []
  };
}
const BASIC_RULESET = {
  id: "basic",
  name: "기본",
  version: 1,
  kind: "basic",
  // eyebrow 문구 없음(빈 값이면 카드 상단 라벨 숨김).
  systemLabel: "",
  characteristics: [],
  skills: [],
  // 기본 시트는 자유 자원 트래커를 쓰므로 고정 자원 없음(사용자가 추가).
  resources: [],
  // 룰 없는 단순 판정의 기본 문구 — 사용자가 커스텀 가능.
  levels: [
    { id: "success", ko: "성공", word: "SUCCESS", script: "Success" },
    { id: "fail", ko: "실패", word: "FAIL", script: "Fail" }
  ],
  cardFeatures: { thresholdTrack: false, san: false, push: false, luck: false }
};
const BUILTIN_RULESETS = [BASIC_RULESET];
const CANON_THRESHOLD = {
  critical: { atMost: 1 },
  extreme: { div: 5 },
  hard: { div: 2 },
  regular: { div: 1 },
  fail: { fail: true },
  fumble: { atLeast: 96 }
};
const DEFAULT_CARD_PROFILE = {
  id: "custom",
  name: "내 카드 문구",
  version: 1,
  kind: "basic",
  systemLabel: "",
  levels: [
    { id: "critical", ko: "대성공", word: "CRITICAL", script: "Critical", threshold: { atMost: 1 } },
    { id: "extreme", ko: "상급 성공", word: "SUPERB", script: "Superb", threshold: { div: 5 } },
    { id: "hard", ko: "중급 성공", word: "GREAT", script: "Great", threshold: { div: 2 } },
    { id: "regular", ko: "성공", word: "SUCCESS", script: "Success", threshold: { div: 1 } },
    { id: "fail", ko: "실패", word: "FAIL", script: "Fail", threshold: { fail: true } },
    { id: "fumble", ko: "대실패", word: "FUMBLE", script: "Fumble", threshold: { atLeast: 96 } }
  ]
};
function withThresholds(levels) {
  if (!levels) return levels;
  return levels.map((l2) => l2.threshold ? l2 : CANON_THRESHOLD[l2.id] ? { ...l2, threshold: CANON_THRESHOLD[l2.id] } : l2);
}
const useRulesetStore = create()(
  persist(
    (set) => ({
      imported: [],
      cardProfile: DEFAULT_CARD_PROFILE,
      activeRulesetId: "basic",
      addRuleset: (r2) => set((s) => ({ imported: [...s.imported.filter((x) => x.id !== r2.id), { ...r2, external: true }] })),
      removeRuleset: (id2) => set((s) => ({
        imported: s.imported.filter((x) => x.id !== id2),
        activeRulesetId: s.activeRulesetId === id2 ? "basic" : s.activeRulesetId
      })),
      setActiveRuleset: (id2) => set({ activeRulesetId: id2 }),
      setCardProfile: (patch) => set((s) => ({ cardProfile: { ...s.cardProfile, ...patch, id: "custom" } }))
    }),
    {
      name: "orpg-ruleset",
      version: 1,
      // 구버전(임계 없는) 카드 프로필을 표준 임계로 백필 — 모든 단계가 임계를 갖도록(부분 임계로 판정이 깨지지 않게).
      migrate: (persisted, _ver) => {
        const s = persisted;
        if (s?.cardProfile?.levels) s.cardProfile = { ...s.cardProfile, levels: withThresholds(s.cardProfile.levels) };
        return s;
      },
      partialize: (s) => ({ imported: s.imported, activeRulesetId: s.activeRulesetId, cardProfile: s.cardProfile })
    }
  )
);
function allRulesets(s) {
  const externalIds = new Set(s.imported.map((r2) => r2.id));
  const list2 = [...s.imported, ...BUILTIN_RULESETS.filter((r2) => !externalIds.has(r2.id))];
  if (s.cardProfile) list2.push(s.cardProfile);
  return list2;
}
function resolveRuleset(s, id2) {
  if (!id2) return void 0;
  if (id2 === "custom") return s.cardProfile;
  return s.imported.find((r2) => r2.id === id2) ?? BUILTIN_RULESETS.find((r2) => r2.id === id2);
}
function kindOf(s, rulesetId) {
  const rs = resolveRuleset(s, rulesetId ?? "coc7e");
  if (rs) return rs.kind;
  const id2 = rulesetId ?? "";
  if (id2.startsWith("insane")) return "insane";
  if (id2 === "basic") return "basic";
  return "coc";
}
function characterSheetKind(s, c) {
  if (!c) return "basic";
  const rs = resolveRuleset(s, c.rulesetId);
  if (rs) return rs.kind;
  if (c.sheetKind) return c.sheetKind;
  return kindOf(s, c.rulesetId);
}
function activeRuleset(s) {
  return resolveRuleset(s, s.activeRulesetId);
}
function customRollOpts(rulesetId) {
  const s = useRulesetStore.getState();
  const profile = rulesetId ? resolveRuleset(s, rulesetId) : activeRuleset(s);
  if (!profile) return void 0;
  const levels = profile.levels?.some((l2) => l2.threshold) ? profile.levels : void 0;
  const dice = profile.check?.dice;
  const compare = profile.check?.compare;
  if (!levels && !dice && !compare) return void 0;
  return { levels, dice, compare };
}
const MAX_STANDINGS = 48;
const DEFAULT_NEW_RULESET = "basic";
function rulesetKind(id2) {
  return kindOf(useRulesetStore.getState(), id2);
}
function charKind(c) {
  return characterSheetKind(useRulesetStore.getState(), c);
}
function cocSkills(rulesetId, c) {
  return rsBuildSkills(resolveRuleset(useRulesetStore.getState(), rulesetId ?? "coc7e"), c);
}
const SKILL_RENAME = {
  신용도: "재력",
  "운전(자동차)": "자동차 운전",
  "사격(소총/산탄총)": "사격(라/산)",
  모국어: "언어(모국어)",
  외국어: "언어(외국어)",
  "도서관 이용": "자료조사",
  "자물쇠 따기": "열쇠공",
  의학: "의료",
  던지기: "투척",
  생존: "생존술"
};
const DESTANDARDIZED = /* @__PURE__ */ new Set(["과학", "생존술", "언어(외국어)", "예술/공예", "조종"]);
function ensureStandardSkills(c) {
  const rulesetId = c.rulesetId ?? "coc7e";
  const rs = resolveRuleset(useRulesetStore.getState(), rulesetId);
  const sheetKind = rs ? rs.kind === "custom" ? "custom" : void 0 : c.sheetKind;
  const kind = rs ? rs.kind : charKind({ rulesetId, sheetKind });
  if (kind !== "coc") return { ...c, rulesetId, sheetKind };
  const renamed = c.skills.map((s) => SKILL_RENAME[s.name] ? { ...s, name: SKILL_RENAME[s.name] } : s);
  const pruned = renamed.filter(
    (s) => !(DESTANDARDIZED.has(s.name) && !s.custom && !s.checked && s.value === s.base)
  );
  const seen2 = /* @__PURE__ */ new Set();
  const deduped = pruned.filter((s) => seen2.has(s.name) ? false : (seen2.add(s.name), true));
  const missing = cocSkills(rulesetId, c.characteristics).filter((s) => !seen2.has(s.name));
  const status = { ...c.status, sanStart: c.status?.sanStart ?? c.characteristics?.POW ?? c.status?.san ?? 0 };
  return { ...c, rulesetId, sheetKind, status, skills: [...deduped, ...missing] };
}
const newId = () => globalThis.crypto?.randomUUID?.() ?? `c${Date.now()}_${Math.random().toString(36).slice(2)}`;
function emptyBackground() {
  return {
    personalDescription: "",
    ideology: "",
    significantPeople: "",
    meaningfulLocations: "",
    treasuredPossessions: "",
    traits: "",
    injuriesScars: "",
    phobiasManias: "",
    arcaneTomesSpells: "",
    encounters: ""
  };
}
function makeCocBlank(name, rulesetId) {
  const characteristics = { STR: 50, CON: 50, SIZ: 50, DEX: 50, APP: 50, INT: 50, POW: 50, EDU: 50 };
  return {
    id: newId(),
    rulesetId,
    info: { name, player: "", occupation: "", age: "", gender: "", residence: "", birthplace: "" },
    characteristics,
    status: {
      hp: 10,
      mp: 10,
      san: 50,
      sanStart: 50,
      luck: 50,
      majorWound: false,
      dying: false,
      tempInsane: false,
      indefInsane: false
    },
    skills: cocSkills(rulesetId, characteristics),
    weapons: [
      { name: "비무장", skill: 25, damage: "1d3 + DB", range: "접촉", attacks: "1", ammo: "없음", malfunction: "없음" }
    ],
    background: emptyBackground(),
    portrait: { standings: [], currentExpression: 0 },
    assets: { spendingLevel: "", cash: "", assets: "", creditRating: 0 },
    visibility: "private",
    color: "#7c9cff"
  };
}
function makeBasicBlank(name, rulesetId) {
  return {
    id: newId(),
    rulesetId,
    info: { name, player: "", occupation: "", age: "", gender: "", residence: "", birthplace: "" },
    characteristics: { STR: 50, CON: 50, SIZ: 50, DEX: 50, APP: 50, INT: 50, POW: 50, EDU: 50 },
    status: {
      hp: 10,
      mp: 10,
      san: 0,
      sanStart: 0,
      luck: 0,
      majorWound: false,
      dying: false,
      tempInsane: false,
      indefInsane: false
    },
    skills: [],
    weapons: [],
    background: emptyBackground(),
    portrait: { standings: [], currentExpression: 0 },
    assets: { spendingLevel: "", cash: "", assets: "", creditRating: 0 },
    visibility: "private",
    color: "#7c9cff",
    customRolls: [{ id: newId(), label: "판정", expr: "1d100" }]
  };
}
function makeBlankCharacter(name, rulesetId = DEFAULT_NEW_RULESET) {
  const kind = rulesetKind(rulesetId);
  const coc = kind === "coc";
  const nm = name ?? (coc ? "새 탐사자" : "새 캐릭터");
  const blank = coc ? makeCocBlank(nm, rulesetId) : makeBasicBlank(nm, rulesetId);
  return kind === "custom" ? { ...blank, sheetKind: "custom" } : blank;
}
function isSampleNabi(c) {
  return c?.id === "pc-sample" && c?.info?.name === "나비" && c?.info?.player === "나비_플레이어";
}
function isPristineBlank(c) {
  if (!c) return false;
  if (charKind(c) !== "coc") {
    if (c.info?.name !== "새 캐릭터" || c.info.occupation || c.info.player) return false;
    if (c.portrait?.headshot || (c.portrait?.standings?.length ?? 0) > 0) return false;
    const cr = c.customRolls ?? [];
    if (cr.length !== 1 || cr[0].label !== "판정" || cr[0].expr !== "1d100") return false;
    if (c.secret) return false;
    if (c.extra && Object.keys(c.extra).length) return false;
    if (Object.values(c.background ?? {}).some((v2) => v2)) return false;
    return true;
  }
  if (c?.info?.name !== "새 탐사자" || c.info.occupation || c.info.player) return false;
  if (c.portrait?.headshot || (c.portrait?.standings?.length ?? 0) > 0) return false;
  const ch2 = c.characteristics;
  if (!ch2 || Object.values(ch2).some((v2) => v2 !== 50)) return false;
  if (c.skills?.some((s) => s.checked || s.custom && s.value > 0)) return false;
  return true;
}
function dedupePristineBlanks(chars2, activeId) {
  const pristine = chars2.filter(isPristineBlank);
  if (pristine.length <= 1) return { kept: chars2, removedIds: [] };
  const keepId = activeId && pristine.some((c) => c.id === activeId) ? activeId : pristine[0].id;
  const removed = new Set(pristine.filter((c) => c.id !== keepId).map((c) => c.id));
  return { kept: chars2.filter((c) => !removed.has(c.id)), removedIds: [...removed] };
}
function sanitizeWeapons(raw) {
  if (!Array.isArray(raw)) return [];
  const str = (v2) => typeof v2 === "string" ? v2 : "";
  return raw.filter((w2) => !!w2 && typeof w2 === "object").map((w2) => ({
    name: str(w2.name),
    skill: typeof w2.skill === "number" && Number.isFinite(w2.skill) ? w2.skill : 0,
    skillRef: typeof w2.skillRef === "string" ? w2.skillRef : void 0,
    damage: str(w2.damage),
    range: str(w2.range),
    attacks: str(w2.attacks),
    ammo: str(w2.ammo),
    malfunction: str(w2.malfunction)
  }));
}
function sanitizeCustomRolls(raw) {
  if (!Array.isArray(raw)) return [];
  return raw.filter((r2) => !!r2 && typeof r2 === "object").map((r2) => ({
    id: typeof r2.id === "string" && r2.id ? r2.id : newId(),
    label: typeof r2.label === "string" ? r2.label : "",
    expr: typeof r2.expr === "string" ? r2.expr : ""
  }));
}
function coerceImportedCharacter(raw) {
  const src = raw && typeof raw === "object" ? raw : null;
  if (!src) return null;
  const obj = src.character && typeof src.character === "object" ? src.character : src;
  if (!obj.characteristics || typeof obj.characteristics !== "object") return null;
  const base = makeBlankCharacter(void 0, typeof obj.rulesetId === "string" ? obj.rulesetId : "coc7e");
  const portrait = obj.portrait ?? {};
  const merged = {
    ...base,
    ...obj,
    id: newId(),
    // 항상 새 id — 기존 캐릭터를 덮어쓰지 않고 별개로 추가
    info: { ...base.info, ...obj.info ?? {} },
    characteristics: { ...base.characteristics, ...obj.characteristics },
    status: { ...base.status, ...obj.status ?? {} },
    background: { ...base.background, ...obj.background ?? {} },
    portrait: {
      ...base.portrait,
      ...portrait,
      standings: Array.isArray(portrait.standings) ? portrait.standings.filter((s) => typeof s === "string") : [],
      currentExpression: typeof portrait.currentExpression === "number" ? portrait.currentExpression : 0,
      // 스탠딩 대사 백필 — 누락 시 빈 배열(import 때 대사 전소 방지).
      lines: Array.isArray(portrait.lines) ? portrait.lines.filter((s) => typeof s === "string") : []
    },
    assets: { ...base.assets, ...obj.assets ?? {} },
    skills: Array.isArray(obj.skills) ? obj.skills : base.skills,
    weapons: obj.weapons !== void 0 ? sanitizeWeapons(obj.weapons) : base.weapons,
    customRolls: obj.customRolls !== void 0 ? sanitizeCustomRolls(obj.customRolls) : base.customRolls,
    sheet: obj.sheet && typeof obj.sheet === "object" ? obj.sheet : void 0
  };
  return ensureStandardSkills(merged);
}
function normalizeCommand(raw) {
  return (raw ?? "").trim().replace(/^\/+/, "").toLowerCase();
}
function findStandingByCommand(portrait, cmd) {
  const want = normalizeCommand(cmd);
  if (!want) return -1;
  const commands = portrait.commands ?? [];
  for (let i = 0; i < portrait.standings.length; i++) {
    if (normalizeCommand(commands[i] ?? "") === want) return i;
  }
  return -1;
}
const activeCharacter = (s) => s.characters[s.activeCharacterId] ?? Object.values(s.characters)[0];
const charEdits = {
  updateCharacteristic: (c, key, value2) => ({
    ...c,
    characteristics: { ...c.characteristics, [key]: value2 }
  }),
  updateStatus: (c, patch) => ({
    ...c,
    status: { ...c.status, ...patch }
  }),
  updateSkillValue: (c, name, value2) => ({
    ...c,
    skills: c.skills.map((sk2) => sk2.name === name ? { ...sk2, value: value2 } : sk2)
  }),
  toggleSkillCheck: (c, name) => ({
    ...c,
    skills: c.skills.map((sk2) => sk2.name === name ? { ...sk2, checked: !sk2.checked } : sk2)
  }),
  updateInfo: (c, patch) => ({
    ...c,
    info: { ...c.info, ...patch }
  }),
  updateBackground: (c, patch) => ({
    ...c,
    background: { ...c.background, ...patch }
  }),
  updateAssets: (c, patch) => ({
    ...c,
    assets: { ...c.assets, ...patch }
  }),
  addSkill: (c, name) => {
    const n2 = name.trim();
    if (!n2 || c.skills.some((sk2) => sk2.name === n2)) return c;
    return { ...c, skills: [...c.skills, { name: n2, base: 0, value: 0, custom: true }] };
  },
  removeSkill: (c, name) => ({
    ...c,
    skills: c.skills.filter((sk2) => sk2.name !== name)
  }),
  addWeapon: (c) => ({
    ...c,
    weapons: [
      ...c.weapons,
      { name: "새 무기", skill: 0, damage: "1d3", range: "접촉", attacks: "1", ammo: "없음", malfunction: "없음" }
    ]
  }),
  updateWeapon: (c, index2, patch) => ({
    ...c,
    weapons: c.weapons.map((w2, i) => i === index2 ? { ...w2, ...patch } : w2)
  }),
  removeWeapon: (c, index2) => ({
    ...c,
    weapons: c.weapons.filter((_, i) => i !== index2)
  }),
  addCustomRoll: (c) => ({
    ...c,
    customRolls: [...c.customRolls ?? [], { id: newId(), label: "새 굴림", expr: "1d100" }]
  }),
  updateCustomRoll: (c, id2, patch) => ({
    ...c,
    customRolls: (c.customRolls ?? []).map((r2) => r2.id === id2 ? { ...r2, ...patch } : r2)
  }),
  removeCustomRoll: (c, id2) => ({
    ...c,
    customRolls: (c.customRolls ?? []).filter((r2) => r2.id !== id2)
  }),
  updateSheet: (c, patch) => ({
    ...c,
    sheet: { ...c.sheet, ...patch }
  }),
  updateSecret: (c, secret) => ({ ...c, secret }),
  updateExtra: (c, patch) => ({
    ...c,
    extra: { ...c.extra, ...patch }
  }),
  setHeadshot: (c, url2) => ({
    ...c,
    portrait: { ...c.portrait, headshot: url2 }
  }),
  setExpression: (c, index2) => {
    const max2 = Math.max(0, c.portrait.standings.length - 1);
    return { ...c, portrait: { ...c.portrait, currentExpression: Math.max(0, Math.min(index2, max2)) } };
  },
  // 스탠딩 편집 — GM 원격 편집(onPatch) 경로용. 아래 스토어 액션과 동일 로직을 순수함수로.
  addStanding: (c, url2) => {
    if (c.portrait.standings.length >= MAX_STANDINGS) return c;
    const standings = [...c.portrait.standings, url2];
    const headshots = [...c.portrait.headshots ?? []];
    while (headshots.length < standings.length) headshots.push("");
    const commands = [...c.portrait.commands ?? []];
    while (commands.length < standings.length) commands.push("");
    return { ...c, portrait: { ...c.portrait, standings, headshots, commands } };
  },
  removeStanding: (c, index2) => {
    const standings = c.portrait.standings.filter((_, i) => i !== index2);
    const headshots = (c.portrait.headshots ?? []).filter((_, i) => i !== index2);
    const commands = (c.portrait.commands ?? []).filter((_, i) => i !== index2);
    const standingAdjust = Array.isArray(c.portrait.standingAdjust) ? c.portrait.standingAdjust.filter((_, i) => i !== index2) : c.portrait.standingAdjust;
    const currentExpression = Math.max(0, Math.min(c.portrait.currentExpression, standings.length - 1));
    return { ...c, portrait: { ...c.portrait, standings, headshots, commands, standingAdjust, currentExpression } };
  },
  setStandingHeadshot: (c, index2, url2) => {
    const headshots = [...c.portrait.headshots ?? []];
    while (headshots.length < c.portrait.standings.length) headshots.push("");
    if (index2 < 0 || index2 >= c.portrait.standings.length) return c;
    headshots[index2] = url2 ?? "";
    return { ...c, portrait: { ...c.portrait, headshots } };
  },
  setStandingCommand: (c, index2, command) => {
    const commands = [...c.portrait.commands ?? []];
    while (commands.length < c.portrait.standings.length) commands.push("");
    if (index2 < 0 || index2 >= c.portrait.standings.length) return c;
    commands[index2] = (command ?? "").trim().replace(/^\/+/, "");
    return { ...c, portrait: { ...c.portrait, commands } };
  },
  setStandingHeight: (c, height) => {
    const h = typeof height === "number" && Number.isFinite(height) ? Math.min(4e3, Math.max(10, Math.round(height))) : void 0;
    return { ...c, portrait: { ...c.portrait, standingHeight: h } };
  }
};
const useCharacterStore = create()(
  persist(
    (set) => {
      const edit = (fn) => set((s) => {
        const cur = s.characters[s.activeCharacterId];
        return cur ? { characters: { ...s.characters, [s.activeCharacterId]: fn(cur) } } : {};
      });
      const first = makeBlankCharacter();
      return {
        characters: { [first.id]: first },
        activeCharacterId: first.id,
        speakingAs: null,
        // 기본 = 오너 프로필
        addCharacter: (name, rulesetId) => {
          const c = makeBlankCharacter(name, rulesetId);
          set((s) => ({ characters: { ...s.characters, [c.id]: c }, activeCharacterId: c.id }));
          return c.id;
        },
        selectCharacter: (id2) => set((s) => s.characters[id2] ? { activeCharacterId: id2 } : {}),
        removeCharacter: (id2) => set((s) => {
          const ids = Object.keys(s.characters);
          if (!s.characters[id2] || ids.length <= 1) return {};
          const characters = { ...s.characters };
          delete characters[id2];
          const activeCharacterId = s.activeCharacterId === id2 ? Object.keys(characters)[0] : s.activeCharacterId;
          const speakingAs = s.speakingAs === id2 ? null : s.speakingAs;
          return { characters, activeCharacterId, speakingAs };
        }),
        // 같은 값이면 set 을 아예 부르지 않는다 — 빈 객체를 돌려줘도 구독자는 깨어나고(zustand 는
        // 반환 객체가 새것이면 알린다), 그때마다 프레즌스 재발행이 예약돼 진행 중이던 발행이
        // 순번 가드에 걸려 버려진다(착용이 서버에 반영 안 되는 원인).
        setSpeakingAs: (id2) => set((s) => {
          const next = id2 && s.characters[id2] ? id2 : null;
          return s.speakingAs === next ? s : { speakingAs: next };
        }),
        setLibrary: (records) => set((s) => {
          const characters = {};
          for (const c of records) {
            if (c && typeof c.id === "string" && c.id) characters[c.id] = ensureStandardSkills(c);
          }
          const ids = Object.keys(characters);
          if (ids.length === 0) return {};
          const activeCharacterId = characters[s.activeCharacterId] ? s.activeCharacterId : ids[0];
          const speakingAs = s.speakingAs && characters[s.speakingAs] ? s.speakingAs : null;
          return { characters, activeCharacterId, speakingAs };
        }),
        setCharacter: (character) => set((s) => ({ characters: { ...s.characters, [s.activeCharacterId]: character } })),
        upsertCharacter: (c) => set(
          (s) => c && typeof c.id === "string" && c.id ? { characters: { ...s.characters, [c.id]: ensureStandardSkills(c) } } : {}
        ),
        updateCharacteristic: (key, value2) => edit((c) => ({ ...c, characteristics: { ...c.characteristics, [key]: value2 } })),
        updateStatus: (patch) => edit((c) => ({ ...c, status: { ...c.status, ...patch } })),
        spendLuck: (amount) => edit((c) => ({
          ...c,
          status: { ...c.status, luck: Math.max(0, c.status.luck - Math.max(0, amount)) }
        })),
        updateSkillValue: (name, value2) => edit((c) => ({ ...c, skills: c.skills.map((sk2) => sk2.name === name ? { ...sk2, value: value2 } : sk2) })),
        toggleSkillCheck: (name) => edit((c) => ({
          ...c,
          skills: c.skills.map((sk2) => sk2.name === name ? { ...sk2, checked: !sk2.checked } : sk2)
        })),
        updateInfo: (patch) => edit((c) => ({ ...c, info: { ...c.info, ...patch } })),
        updateBackground: (patch) => edit((c) => ({ ...c, background: { ...c.background, ...patch } })),
        updateAssets: (patch) => edit((c) => ({ ...c, assets: { ...c.assets, ...patch } })),
        addSkill: (name) => edit((c) => {
          const n2 = name.trim();
          if (!n2 || c.skills.some((sk2) => sk2.name === n2)) return c;
          return { ...c, skills: [...c.skills, { name: n2, base: 0, value: 0, custom: true }] };
        }),
        removeSkill: (name) => edit((c) => ({ ...c, skills: c.skills.filter((sk2) => sk2.name !== name) })),
        addWeapon: () => edit((c) => ({
          ...c,
          weapons: [
            ...c.weapons,
            {
              name: "새 무기",
              skill: 0,
              damage: "1d3",
              range: "접촉",
              attacks: "1",
              ammo: "없음",
              malfunction: "없음"
            }
          ]
        })),
        updateWeapon: (index2, patch) => edit((c) => ({ ...c, weapons: c.weapons.map((w2, i) => i === index2 ? { ...w2, ...patch } : w2) })),
        removeWeapon: (index2) => edit((c) => ({ ...c, weapons: c.weapons.filter((_, i) => i !== index2) })),
        addCustomRoll: () => edit((c) => charEdits.addCustomRoll(c)),
        updateCustomRoll: (id2, patch) => edit((c) => charEdits.updateCustomRoll(c, id2, patch)),
        removeCustomRoll: (id2) => edit((c) => charEdits.removeCustomRoll(c, id2)),
        setVisibility: (visibility) => edit((c) => ({ ...c, visibility })),
        updateSheet: (patch) => edit((c) => ({ ...c, sheet: { ...c.sheet, ...patch } })),
        updateSecret: (secret) => edit((c) => ({ ...c, secret })),
        updateExtra: (patch) => edit((c) => charEdits.updateExtra(c, patch)),
        setHeadshot: (url2) => edit((c) => ({ ...c, portrait: { ...c.portrait, headshot: url2 } })),
        addStanding: (url2) => edit((c) => {
          if (c.portrait.standings.length >= MAX_STANDINGS) return c;
          const standings = [...c.portrait.standings, url2];
          const headshots = [...c.portrait.headshots ?? []];
          while (headshots.length < standings.length) headshots.push("");
          const commands = [...c.portrait.commands ?? []];
          while (commands.length < standings.length) commands.push("");
          return {
            ...c,
            portrait: { ...c.portrait, standings, headshots, commands }
          };
        }),
        removeStanding: (index2) => edit((c) => {
          const standings = c.portrait.standings.filter((_, i) => i !== index2);
          const headshots = (c.portrait.headshots ?? []).filter((_, i) => i !== index2);
          const commands = (c.portrait.commands ?? []).filter((_, i) => i !== index2);
          const standingAdjust = Array.isArray(c.portrait.standingAdjust) ? c.portrait.standingAdjust.filter((_, i) => i !== index2) : c.portrait.standingAdjust;
          const currentExpression = Math.max(
            0,
            Math.min(c.portrait.currentExpression, standings.length - 1)
          );
          return { ...c, portrait: { ...c.portrait, standings, headshots, commands, standingAdjust, currentExpression } };
        }),
        setStandingHeadshot: (index2, url2) => edit((c) => {
          const headshots = [...c.portrait.headshots ?? []];
          while (headshots.length < c.portrait.standings.length) headshots.push("");
          if (index2 < 0 || index2 >= c.portrait.standings.length) return c;
          headshots[index2] = url2 ?? "";
          return { ...c, portrait: { ...c.portrait, headshots } };
        }),
        setStandingCommand: (index2, command) => edit((c) => {
          const commands = [...c.portrait.commands ?? []];
          while (commands.length < c.portrait.standings.length) commands.push("");
          if (index2 < 0 || index2 >= c.portrait.standings.length) return c;
          commands[index2] = (command ?? "").trim().replace(/^\/+/, "");
          return { ...c, portrait: { ...c.portrait, commands } };
        }),
        setStandingHeight: (height) => edit((c) => charEdits.setStandingHeight(c, height)),
        setExpression: (index2) => edit((c) => {
          const max2 = Math.max(0, c.portrait.standings.length - 1);
          return { ...c, portrait: { ...c.portrait, currentExpression: Math.max(0, Math.min(index2, max2)) } };
        }),
        setExpressionById: (id2, index2) => set((s) => {
          const c = s.characters[id2];
          if (!c) return {};
          const max2 = Math.max(0, c.portrait.standings.length - 1);
          const currentExpression = Math.max(0, Math.min(index2, max2));
          if (currentExpression === c.portrait.currentExpression) return {};
          return {
            characters: { ...s.characters, [id2]: { ...c, portrait: { ...c.portrait, currentExpression } } }
          };
        }),
        setLinesById: (id2, lines) => set((s) => {
          const c = s.characters[id2];
          if (!c) return {};
          return { characters: { ...s.characters, [id2]: { ...c, portrait: { ...c.portrait, lines } } } };
        })
      };
    },
    {
      name: "orpg-character",
      // 두상·스탠딩 이미지는 IndexedDB 로 오프로드(원본 무손실 보존 · localStorage 용량 한계 회피).
      // 메모리상 캐릭터는 그대로 data URL 이라 네트워크·렌더링은 불변.
      storage: portraitStorage,
      partialize: (s) => ({
        characters: s.characters,
        activeCharacterId: s.activeCharacterId,
        speakingAs: s.speakingAs
      }),
      // 영속 복원: (1) 다중 구조면 각 캐릭터 기능셋 보정, (2) 단일 {character} 구조면 다중으로 이관.
      merge: (persisted, current) => {
        const p2 = persisted ?? {};
        if (p2.characters && typeof p2.characters === "object" && Object.keys(p2.characters).length > 0) {
          const characters = {};
          for (const [id2, c] of Object.entries(p2.characters)) {
            if (isSampleNabi({ ...c, id: id2 })) continue;
            characters[id2] = ensureStandardSkills({ ...c, id: id2 });
          }
          let ids = Object.keys(characters);
          if (ids.length === 0) {
            const blank = makeBlankCharacter();
            return {
              ...current,
              characters: { [blank.id]: blank },
              activeCharacterId: blank.id,
              speakingAs: null
            };
          }
          const { removedIds } = dedupePristineBlanks(Object.values(characters), p2.activeCharacterId);
          if (removedIds.length) {
            for (const id2 of removedIds) delete characters[id2];
            ids = Object.keys(characters);
          }
          const activeCharacterId = p2.activeCharacterId && characters[p2.activeCharacterId] ? p2.activeCharacterId : ids[0];
          const speakingAs = p2.speakingAs && characters[p2.speakingAs] ? p2.speakingAs : null;
          return { ...current, characters, activeCharacterId, speakingAs };
        }
        if (p2.character) {
          if (isSampleNabi(p2.character)) return current;
          const c = ensureStandardSkills(p2.character);
          return { ...current, characters: { [c.id]: c }, activeCharacterId: c.id };
        }
        return current;
      }
    }
  )
);
function tabKeyOf(channel, groupId) {
  return channel === "group" && groupId ? groupId : channel;
}
const ALL_TAGS = /* @__PURE__ */ new Set([
  "b",
  "i",
  "u",
  "s",
  "color",
  "bg",
  "size",
  "ruby",
  "center",
  "right",
  "left",
  "box",
  "bubble",
  "bar",
  "img",
  "dim",
  "roll",
  "css",
  "font"
]);
const VALUE_TAGS = /* @__PURE__ */ new Set(["color", "bg", "size", "ruby", "box", "bubble", "bar", "img", "roll", "css", "font"]);
// tk: [font=이름] — 방에 등록한 글꼴 이름(따옴표·꺾쇠 등은 거절)
function __tkFontName(v) {
  if (!v) return void 0;
  const t2 = String(v).trim();
  return t2 && t2.length <= 40 && !/["'<>;\\{}()&]/.test(t2) ? t2 : void 0;
}
const VOID_TAGS = /* @__PURE__ */ new Set(["bar", "img", "roll"]);
const MAX_NODES = 2e3;
const MAX_DEPTH = 24;
const MAX_VALUE = 2048;
const MAX_IMG_VALUE = 4 * 1024 * 1024;
const TAG_RE = /\[(\/?)([a-z]+)(?:=([^\]]*))?\]/g;
const INLINE_DELIMS = [
  { open: "***", close: "***", tags: ["b", "i"] },
  { open: "**", close: "**", tags: ["b"] },
  { open: "*", close: "*", tags: ["i"] },
  { open: "(", close: ")", tags: ["dim"], keep: true }
  // (행동지문) — 옅은 기울임, 괄호 유지
];
const INLINE_MD_DEPTH = 8;
function findClose(text, d, from) {
  if (d.open === d.close) return text.indexOf(d.close, from);
  let depth = 0;
  for (let i = from; i < text.length; i++) {
    if (text.startsWith(d.open, i)) {
      depth++;
      i += d.open.length - 1;
    } else if (text.startsWith(d.close, i)) {
      if (depth === 0) return i;
      depth--;
      i += d.close.length - 1;
    }
  }
  return -1;
}
function parseInlineMd(text, depth = 0, dimParens = true) {
  if (!text) return [];
  if (depth > INLINE_MD_DEPTH) return [{ type: "text", text }];
  let at = -1;
  let chosen = null;
  for (const d of INLINE_DELIMS) {
    if (!dimParens && d.keep) continue;
    const idx = text.indexOf(d.open);
    if (idx === -1) continue;
    if (at === -1 || idx < at || idx === at && d.open.length > (chosen?.open.length ?? 0)) {
      at = idx;
      chosen = d;
    }
  }
  if (at === -1 || !chosen) return [{ type: "text", text }];
  const contentStart = at + chosen.open.length;
  const close = findClose(text, chosen, contentStart);
  if (close === -1 || close === contentStart) {
    return [
      { type: "text", text: text.slice(0, contentStart) },
      ...parseInlineMd(text.slice(contentStart), depth, dimParens)
    ];
  }
  const before = text.slice(0, at);
  const inner = text.slice(contentStart, close);
  const after = text.slice(close + chosen.close.length);
  let wrapped = parseInlineMd(inner, depth + 1, dimParens);
  if (chosen.keep) wrapped = [{ type: "text", text: chosen.open }, ...wrapped, { type: "text", text: chosen.close }];
  for (let i = chosen.tags.length - 1; i >= 0; i--) wrapped = [{ type: "el", tag: chosen.tags[i], children: wrapped }];
  const out = [];
  if (before) out.push({ type: "text", text: before });
  out.push(...wrapped);
  out.push(...parseInlineMd(after, depth, dimParens));
  return out;
}
function countNodes(n2) {
  return n2.type === "text" ? 1 : 1 + n2.children.reduce((a, c) => a + countNodes(c), 0);
}
function parseMarkup(src, opts) {
  const dimParens = opts?.dimParens !== false;
  const root = [];
  const stack = [];
  let nodeCount = 0;
  let lastIndex = 0;
  const current = () => stack.length ? stack[stack.length - 1].node.children : root;
  const pushText = (text) => {
    if (!text) return;
    const arr = current();
    const last = arr[arr.length - 1];
    if (last && last.type === "text") last.text += text;
    else {
      arr.push({ type: "text", text });
      nodeCount++;
    }
  };
  const pushInline = (text) => {
    if (!text) return;
    for (const node of parseInlineMd(text, 0, dimParens)) {
      if (nodeCount > MAX_NODES) break;
      if (node.type === "text") pushText(node.text);
      else {
        current().push(node);
        nodeCount += countNodes(node);
      }
    }
  };
  TAG_RE.lastIndex = 0;
  let m2;
  while (m2 = TAG_RE.exec(src)) {
    if (nodeCount > MAX_NODES) break;
    const [raw, closing, name, value2] = m2;
    if (m2.index > lastIndex) pushInline(src.slice(lastIndex, m2.index));
    lastIndex = TAG_RE.lastIndex;
    if (!ALL_TAGS.has(name)) {
      pushText(raw);
      continue;
    }
    const tag = name;
    if (closing) {
      for (let i = stack.length - 1; i >= 0; i--) {
        if (stack[i].tag === tag) {
          stack.length = i;
          break;
        }
      }
    } else {
      if (stack.length >= MAX_DEPTH) {
        pushText(raw);
        continue;
      }
      const node = { type: "el", tag, children: [] };
      if (value2 !== void 0 && VALUE_TAGS.has(tag))
        node.value = value2.slice(0, tag === "img" ? MAX_IMG_VALUE : MAX_VALUE);
      current().push(node);
      nodeCount++;
      if (!VOID_TAGS.has(tag)) stack.push({ tag, node });
    }
  }
  if (src.length > lastIndex) pushInline(src.slice(lastIndex));
  return root;
}
const NAMED_COLORS = /* @__PURE__ */ new Set([
  "red",
  "orange",
  "yellow",
  "green",
  "blue",
  "purple",
  "pink",
  "cyan",
  "magenta",
  "white",
  "black",
  "gray",
  "grey",
  "brown",
  "teal",
  "navy",
  "gold",
  "silver",
  "crimson",
  "tomato",
  "salmon",
  "khaki",
  "violet",
  "indigo",
  "lime",
  "olive",
  "maroon",
  "coral",
  "turquoise",
  "skyblue",
  "darkred",
  "darkblue",
  "darkgreen"
]);
function safeColor(v2) {
  if (!v2) return void 0;
  const s = v2.trim().toLowerCase();
  if (/^#[0-9a-f]{3}$/.test(s) || /^#[0-9a-f]{6}$/.test(s)) return s;
  if (NAMED_COLORS.has(s)) return s;
  return void 0;
}
function safeSize(v2) {
  if (!v2) return void 0;
  const n2 = parseInt(v2, 10);
  if (!Number.isFinite(n2)) return void 0;
  return Math.max(8, Math.min(48, n2));
}
const CSS_PROPS = /* @__PURE__ */ new Set([
  "color",
  "background",
  "background-color",
  "background-image",
  "border",
  "border-color",
  "border-style",
  "border-width",
  "border-radius",
  "border-top",
  "border-bottom",
  "border-left",
  "border-right",
  "padding",
  "margin",
  "font-family",
  "font-size",
  "font-weight",
  "font-style",
  "font-variant",
  "letter-spacing",
  "word-spacing",
  "line-height",
  "text-align",
  "text-decoration",
  "text-shadow",
  "text-transform",
  "box-shadow",
  "opacity",
  "filter",
  "display",
  "width",
  "max-width",
  "min-width",
  "height",
  "max-height",
  "min-height",
  "vertical-align",
  "white-space",
  "writing-mode",
  "text-orientation"
]);
const CSS_VALUE_BAD = /url\(|expression|javascript:|@import|[<>\\]|\/\*/i;
function safeCssDecls(v2) {
  if (!v2) return void 0;
  const out = [];
  for (const chunk of v2.split(";")) {
    const i = chunk.indexOf(":");
    if (i < 0) continue;
    const prop = chunk.slice(0, i).trim().toLowerCase();
    const val = chunk.slice(i + 1).trim();
    if (!CSS_PROPS.has(prop) || !val || val.length > 200) continue;
    if (CSS_VALUE_BAD.test(val)) continue;
    out.push(`${prop}:${val.replace(/!\s*important/gi, "").trim()}`);
    if (out.length >= 16) break;
  }
  return out.length ? out.join(";") : void 0;
}
function safeImgUrl(v2) {
  if (!v2) return void 0;
  const s = v2.trim();
  if (/^https?:\/\//i.test(s)) return s;
  if (/^data:image\/(png|apng|jpeg|jpg|gif|webp|avif|bmp);/i.test(s)) return s;
  return void 0;
}
function escHtml(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function nodesToHtml(nodes) {
  return nodes.map((n2) => {
    if (n2.type === "text") return escHtml(n2.text).replace(/\n/g, "<br/>");
    const kids = nodesToHtml(n2.children);
    switch (n2.tag) {
      case "b":
        return `<strong>${kids}</strong>`;
      case "i":
        return `<em>${kids}</em>`;
      case "u":
        return `<u>${kids}</u>`;
      case "s":
        return `<s>${kids}</s>`;
      case "dim":
        return `<span style="font-style:italic;opacity:0.72">${kids}</span>`;
      case "color": {
        const c = safeColor(n2.value);
        return c ? `<span style="color:${c}">${kids}</span>` : kids;
      }
      case "bg": {
        const c = safeColor(n2.value);
        return c ? `<span style="background:${c};padding:0 2px;border-radius:3px">${kids}</span>` : kids;
      }
      case "size": {
        const s = safeSize(n2.value);
        return s ? `<span style="font-size:${s}px">${kids}</span>` : kids;
      }
      case "font": {
        const f = __tkFontName(n2.value);
        return f ? `<span style="font-family:'${f}',var(--font-ui)">${kids}</span>` : kids;
      }
      case "ruby":
        return `<ruby>${kids}<rt>${escHtml((n2.value ?? "").slice(0, 50))}</rt></ruby>`;
      case "center":
      case "right":
      case "left":
        return `<div style="text-align:${n2.tag}">${kids}</div>`;
      case "box": {
        const c = safeColor(n2.value);
        return `<div style="border:1px solid #c9c9c9;border-radius:3px;padding:3px 7px;${c ? `background:${c};` : ""}">${kids}</div>`;
      }
      case "bubble": {
        const c = safeColor(n2.value);
        return `<span style="display:inline-block;border-radius:16px;padding:8px 15px;background:${c || "#ececec"}">${kids}</span>`;
      }
      case "bar":
        return "";
      case "img": {
        const u2 = safeImgUrl(n2.value);
        return u2 ? `<img src="${escHtml(u2)}" alt="" style="max-width:320px;max-height:240px;vertical-align:middle"/>` : "";
      }
      case "roll": {
        const [val, ...rest] = (n2.value ?? "").split("|");
        const tip = rest.join("|");
        return `<span class="inline-roll" title="${escHtml(tip)}">${escHtml(val)}</span>`;
      }
      default:
        return kids;
    }
  }).join("");
}
function markupToHtml(src) {
  return nodesToHtml(parseMarkup(src || ""));
}
function rgbToHex(v2) {
  if (!v2) return void 0;
  const s = v2.trim().toLowerCase();
  if (/^#[0-9a-f]{3}$/.test(s) || /^#[0-9a-f]{6}$/.test(s)) return s;
  const m2 = s.match(/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/);
  if (!m2) return void 0;
  const h = (n2) => Math.max(0, Math.min(255, parseInt(n2, 10))).toString(16).padStart(2, "0");
  return `#${h(m2[1])}${h(m2[2])}${h(m2[3])}`;
}
function htmlToMarkup(root) {
  const serializeNode = (node, atEnd) => {
    if (node.nodeType === 3) return (node.textContent ?? "").replace(/ /g, " ");
    if (node.nodeType !== 1) return "";
    const el2 = node;
    const tag = el2.tagName.toLowerCase();
    if (tag === "br") return "\n";
    if (tag === "img") {
      const src = el2.getAttribute("src") ?? "";
      return src ? `[img=${src}]` : "";
    }
    if (tag === "ruby") {
      const reading = el2.querySelector("rt")?.textContent ?? "";
      const clone = el2.cloneNode(true);
      clone.querySelectorAll("rt, rp").forEach((n2) => n2.remove());
      const base = serializeChildren(clone, false);
      return reading ? `[ruby=${reading}]${base}[/ruby]` : base;
    }
    let inner = serializeChildren(el2, isBlock(el2) || atEnd);
    if (!inner) return "";
    const st = el2.style;
    const fs = parseInt(st.fontSize || "", 10);
    if (Number.isFinite(fs) && fs > 0) inner = `[size=${fs}]${inner}[/size]`;
    const col = rgbToHex(st.color);
    if (col) inner = `[color=${col}]${inner}[/color]`;
    const bgc = rgbToHex(st.backgroundColor);
    if (bgc) inner = `[bg=${bgc}]${inner}[/bg]`;
    const fw = st.fontWeight;
    if (tag === "b" || tag === "strong" || fw === "bold" || (parseInt(fw || "", 10) || 0) >= 600) inner = `[b]${inner}[/b]`;
    if (tag === "i" || tag === "em" || st.fontStyle === "italic") inner = `[i]${inner}[/i]`;
    const deco = `${st.textDecorationLine || ""} ${st.textDecoration || ""}`;
    if (tag === "u" || deco.includes("underline")) inner = `[u]${inner}[/u]`;
    if (tag === "s" || tag === "strike" || tag === "del" || deco.includes("line-through")) inner = `[s]${inner}[/s]`;
    {
      const ff = (st.fontFamily || (tag === "font" && el2.getAttribute("face")) || "").split(",")[0].trim().replace(/^["']|["']$/g, "");
      const rf = window.__tkRoomFontsState && window.__tkRoomFontsState.fonts || [];
      if (ff && __tkFontName(ff) && rf.some((x) => x.name === ff)) inner = `[font=${ff}]${inner}[/font]`;
    }
    const al2 = st.textAlign;
    if (al2 === "center") inner = `[center]${inner}[/center]`;
    else if (al2 === "right") inner = `[right]${inner}[/right]`;
    else if (al2 === "left") inner = `[left]${inner}[/left]`;
    return inner;
  };
  const childrenOf = (node) => {
    const out = [];
    const list2 = node.childNodes;
    for (let i = 0; i < list2.length; i++) out.push(list2[i]);
    return out;
  };
  const isTag = (node, ...names) => node.nodeType === 1 && names.includes(node.tagName.toLowerCase());
  const isBlock = (node) => isTag(node, "div", "p");
  const rendersBlock = (node, out) => {
    if (!out || node.nodeType !== 1) return false;
    const al2 = node.style?.textAlign;
    return al2 === "center" || al2 === "right" || al2 === "left";
  };
  const serializeChildren = (node, atEnd) => {
    const kids = childrenOf(node);
    if (atEnd && kids.length && isTag(kids[kids.length - 1], "br")) kids.pop();
    let s = "";
    let prevBlock = false;
    let prevRendersBlock = false;
    for (let i = 0; i < kids.length; i++) {
      const out = serializeNode(kids[i], atEnd && i === kids.length - 1);
      const block = isBlock(kids[i]);
      const rendered = rendersBlock(kids[i], out);
      if (i > 0 && (block || prevBlock) && !rendered && !prevRendersBlock) s += "\n";
      s += out;
      prevBlock = block;
      prevRendersBlock = rendered;
    }
    return s;
  };
  return serializeChildren(root, true).replace(/\n+$/, "");
}
const MACRO_RE = /\?\{([^|}]*)(?:\|([^}]*))?\}/g;
function extractPrompts(template) {
  const out = [];
  const seen2 = /* @__PURE__ */ new Set();
  MACRO_RE.lastIndex = 0;
  let m2;
  while (m2 = MACRO_RE.exec(template)) {
    const label = (m2[1] ?? "").trim();
    if (!label || seen2.has(label)) continue;
    seen2.add(label);
    out.push({ label, def: (m2[2] ?? "").trim() });
  }
  return out;
}
function expandMacro(template, values) {
  return template.replace(MACRO_RE, (_full, label, def) => {
    const key = (label ?? "").trim();
    const v2 = values[key];
    return v2 !== void 0 && v2 !== "" ? v2 : (def ?? "").trim();
  });
}
const EMPTY_FMT = {
  b: false,
  i: false,
  u: false,
  s: false,
  color: "",
  bg: "",
  size: 0,
  align: "",
  bubble: false,
  plain: false
};
function fmtActive(f2) {
  return f2.b || f2.i || f2.u || f2.s || !!f2.color || !!f2.bg || !!f2.size || !!f2.align || f2.bubble || f2.plain;
}
function applyFormatting(text, f2, isScript) {
  let t2 = text;
  if (f2.b) t2 = `[b]${t2}[/b]`;
  if (f2.i) t2 = `[i]${t2}[/i]`;
  if (f2.u) t2 = `[u]${t2}[/u]`;
  if (f2.s) t2 = `[s]${t2}[/s]`;
  if (f2.size) t2 = `[size=${f2.size}]${t2}[/size]`;
  if (f2.color) t2 = `[color=${f2.color}]${t2}[/color]`;
  if (f2.bubble) t2 = f2.bg ? `[bubble=${f2.bg}]${t2}[/bubble]` : `[bubble]${t2}[/bubble]`;
  else if (f2.bg) t2 = isScript ? `[box=${f2.bg}]${t2}[/box]` : `[bg=${f2.bg}]${t2}[/bg]`;
  else if (isScript && f2.plain) t2 = `[box]${t2}[/box]`;
  if (f2.align && !(isScript && f2.align === "center")) t2 = `[${f2.align}]${t2}[/${f2.align}]`;
  return t2;
}
const SUCCESS_LABEL = {
  critical: "대성공",
  extreme: "극단적 성공",
  hard: "어려운 성공",
  regular: "일반 성공",
  fail: "실패",
  fumble: "펌블"
};
const defaultRng = Math.random;
function levelFor(roll, target, levels) {
  for (const l2 of levels) {
    const t2 = l2.threshold;
    if (!t2 || t2.atMost == null && t2.atLeast == null) continue;
    if ((t2.atMost == null || roll <= t2.atMost) && (t2.atLeast == null || roll >= t2.atLeast)) return l2.id;
  }
  if (levels.some((l2) => l2.threshold?.rel)) {
    let best2;
    for (const l2 of levels) {
      const t2 = l2.threshold;
      const rel = t2?.rel ?? (t2?.div != null ? "lte" : void 0);
      if (!t2 || !rel) continue;
      const div = t2.div && t2.div > 0 ? t2.div : 1;
      const base = Math.floor(target / div);
      const hit = rel === "lte" ? roll <= base : rel === "lt" ? roll < base : rel === "gte" ? roll >= base : roll > base;
      if (!hit) continue;
      const up = rel === "gte" || rel === "gt";
      if (!best2 || up === best2.up && (up ? base > best2.base : base < best2.base)) best2 = { id: l2.id, base, up };
    }
    if (best2) return best2.id;
    return levels.find((l2) => l2.threshold?.fail)?.id ?? levels[levels.length - 1]?.id ?? "fail";
  }
  if (roll > target) {
    const failL = levels.find((l2) => l2.threshold?.fail);
    if (failL) return failL.id;
  }
  let best;
  for (const l2 of levels) {
    const div = l2.threshold?.div;
    if (div == null || div <= 0) continue;
    if (roll <= Math.floor(target / div) && (!best || div > best.div)) best = { id: l2.id, div };
  }
  return best?.id ?? levels.find((l2) => l2.threshold?.fail)?.id ?? levels[levels.length - 1]?.id ?? "fail";
}
function successLevel(roll, target, levels, compare) {
  if (levels && levels.some((l2) => l2.threshold)) return levelFor(roll, target, levels);
  if (compare === "gte") return roll >= target ? "regular" : "fail";
  if (roll === 1) return "critical";
  const fumbleMin = target < 50 ? 96 : 100;
  if (roll >= fumbleMin) return "fumble";
  if (roll > target) return "fail";
  if (roll <= Math.floor(target / 5)) return "extreme";
  if (roll <= Math.floor(target / 2)) return "hard";
  return "regular";
}
function bakeLabels(level, levels) {
  const l2 = levels?.find((x) => x.id === level);
  return {
    label: l2?.ko ?? SUCCESS_LABEL[level] ?? level,
    word: l2?.word,
    script: l2?.script
  };
}
function rollD100(rng) {
  const v2 = Math.floor(rng() * 10) * 10 + Math.floor(rng() * 10);
  return v2 === 0 ? 100 : v2;
}
const MAX_BONUS_DICE = 2;
function isRollableDice(expr) {
  return /^[0-9dkhl+\-*/() ]+$/i.test(expr) && /d[1-9]/i.test(expr);
}
function rollCheck(target, opts = {}) {
  const rng = opts.rng ?? defaultRng;
  const cmp = opts.compare === "gte" ? ">=" : "<=";
  const dice = (opts.dice ?? "").trim();
  if (dice && !/^1?d100$/i.test(dice) && isRollableDice(dice)) {
    const r2 = rollExpr(dice, rng);
    const level2 = successLevel(r2.total, target, opts.levels, opts.compare);
    const baked2 = bakeLabels(level2, opts.levels);
    return {
      kind: "check",
      command: opts.command ?? `${dice}${cmp}${target}`,
      roll: r2.total,
      rolls: r2.rolls.length > 1 ? r2.rolls : void 0,
      target,
      level: level2,
      label: baked2.label,
      word: baked2.word,
      script: baked2.script,
      push: opts.push || void 0
    };
  }
  const bonus = Math.max(-MAX_BONUS_DICE, Math.min(MAX_BONUS_DICE, Math.trunc(opts.bonus ?? 0)));
  const units = Math.floor(rng() * 10);
  const tensCount = 1 + Math.abs(bonus);
  const candidates = [];
  for (let i = 0; i < tensCount; i++) {
    const v2 = Math.floor(rng() * 10) * 10 + units;
    candidates.push(v2 === 0 ? 100 : v2);
  }
  let roll;
  if (bonus > 0) roll = Math.min(...candidates);
  else if (bonus < 0) roll = Math.max(...candidates);
  else roll = candidates[0];
  const level = successLevel(roll, target, opts.levels, opts.compare);
  const baked = bakeLabels(level, opts.levels);
  return {
    kind: "check",
    command: opts.command ?? `CC${cmp}${target}`,
    roll,
    rolls: candidates.length > 1 ? candidates : void 0,
    target,
    level,
    label: baked.label,
    word: baked.word,
    script: baked.script,
    bonus: bonus !== 0 ? bonus : void 0,
    push: opts.push || void 0
  };
}
function rollExpr(expr, rng = defaultRng) {
  const s = expr.replace(/\s+/g, "");
  const rolls = [];
  let pos = 0;
  let nonAdditive = false;
  const peek = () => s[pos] ?? "";
  function readInt() {
    const start = pos;
    while (pos < s.length && s[pos] >= "0" && s[pos] <= "9") pos++;
    return pos === start ? null : parseInt(s.slice(start, pos), 10);
  }
  function rollDice(count, sides, mode, keep) {
    const n2 = Math.max(0, Math.min(1e3, count));
    const sd2 = sides < 1 ? 1 : sides;
    const results = [];
    for (let i = 0; i < n2; i++) results.push(1 + Math.floor(rng() * sd2));
    let kept = results;
    if (mode) {
      nonAdditive = true;
      const sorted = [...results].sort((a, b) => a - b);
      const k2 = Math.max(0, Math.min(n2, keep));
      if (mode === "kh") kept = sorted.slice(n2 - k2);
      else if (mode === "kl") kept = sorted.slice(0, k2);
      else if (mode === "dh") kept = sorted.slice(0, n2 - k2);
      else if (mode === "dl") kept = sorted.slice(k2);
    }
    for (const r2 of kept) rolls.push(r2);
    return kept.reduce((a, b) => a + b, 0);
  }
  function parseFactor() {
    const ch2 = peek();
    if (ch2 === "+") {
      pos++;
      return parseFactor();
    }
    if (ch2 === "-") {
      pos++;
      return -parseFactor();
    }
    if (ch2 === "(") {
      pos++;
      const v2 = parseExpr();
      if (peek() === ")") pos++;
      return v2;
    }
    const n2 = readInt();
    if (peek() === "d" || peek() === "D") {
      pos++;
      const sides = readInt() ?? 0;
      let mode = null;
      let keep = 0;
      const two = s.slice(pos, pos + 2).toLowerCase();
      if (two === "kh" || two === "kl" || two === "dh" || two === "dl") {
        pos += 2;
        mode = two;
        keep = readInt() ?? 1;
      }
      return rollDice(n2 ?? 1, sides, mode, keep);
    }
    return n2 ?? 0;
  }
  function parseTerm() {
    let v2 = parseFactor();
    for (; ; ) {
      const op = peek();
      if (op !== "*" && op !== "/") break;
      pos++;
      nonAdditive = true;
      const r2 = parseFactor();
      v2 = op === "*" ? v2 * r2 : r2 === 0 ? 0 : v2 / r2;
    }
    return v2;
  }
  function parseExpr() {
    let v2 = parseTerm();
    for (; ; ) {
      const op = peek();
      if (op !== "+" && op !== "-") break;
      pos++;
      const r2 = parseTerm();
      v2 = op === "+" ? v2 + r2 : v2 - r2;
    }
    return v2;
  }
  let total = parseExpr();
  total = Math.round(total * 1e6) / 1e6;
  const sumRolls = rolls.reduce((a, b) => a + b, 0);
  const modifier = nonAdditive ? 0 : total - sumRolls;
  return { rolls, modifier, total };
}
function rollSum(expr, opts = {}) {
  const { rolls, modifier, total } = rollExpr(expr, opts.rng ?? defaultRng);
  return { kind: "sum", command: opts.command ?? expr, expr, rolls, modifier, total };
}
function resolveInlineRolls(text, rng = defaultRng) {
  if (!text.includes("[[")) return text;
  return text.replace(/\[\[([^[\]]{1,60})\]\]/g, (full, raw) => {
    const expr = raw.trim();
    if (!/^[\d\s+\-*/dDkKhHlL()]+$/.test(expr) || !/\d*d[1-9]\d*/i.test(expr)) return full;
    const { rolls, modifier, total } = rollExpr(expr, rng);
    if (!rolls.length) return full;
    const sumRolls = rolls.reduce((a, b) => a + b, 0);
    const useBreakdown = sumRolls + modifier === total && (rolls.length > 1 || modifier !== 0);
    const detail = rolls.join("+") + (modifier ? (modifier > 0 ? "+" : "") + modifier : "");
    const tip = (useBreakdown ? `${expr} → ${detail} = ${total}` : `${expr} → ${total}`).replace(/[\]|]/g, "");
    return `[roll=${total}|${tip}]`;
  });
}
function levelIsFailure(level, levels) {
  if (levels?.some((l2) => l2.threshold)) {
    if (!levels.some((l2) => l2.threshold?.fail)) return void 0;
    return !!levels.find((l2) => l2.id === level)?.threshold?.fail;
  }
  return level === "fail" || level === "fumble";
}
function rollSan(target, lossExpr, opts = {}) {
  const rng = opts.rng ?? defaultRng;
  const dice = (opts.dice ?? "").trim();
  const judgeRoll = dice && !/^1?d100$/i.test(dice) && isRollableDice(dice) ? rollExpr(dice, rng) : null;
  const roll = judgeRoll ? judgeRoll.total : rollD100(rng);
  const level = successLevel(roll, target, opts.levels, opts.compare);
  const failed = levelIsFailure(level, opts.levels);
  const success = failed !== void 0 ? !failed : opts.compare === "gte" ? roll >= target : roll <= target || roll === 1;
  const [sExpr, fExpr] = lossExpr.split("/");
  const expr = success ? sExpr : fExpr ?? sExpr;
  const lossRoll = rollExpr(expr, rng);
  const loss = lossRoll.total;
  const baked = bakeLabels(level, opts.levels);
  return {
    kind: "san",
    command: opts.command ?? `SC ${lossExpr}${opts.compare === "gte" ? ">=" : "<="}${target}`,
    roll,
    ...judgeRoll && judgeRoll.rolls.length > 1 ? { rolls: judgeRoll.rolls } : {},
    target,
    level,
    success,
    loss,
    ...lossRoll.rolls.length ? { lossRolls: lossRoll.rolls } : {},
    lossExpr,
    word: baked.word,
    script: baked.script
  };
}
const LEVEL_RANK = {
  critical: 5,
  extreme: 4,
  hard: 3,
  regular: 2,
  fail: 1,
  fumble: 0
};
function isSuccessLevel(l2) {
  return l2 !== "fail" && l2 !== "fumble";
}
function rollOpposed(targetA, targetB, opts = {}) {
  const rng = opts.rng ?? defaultRng;
  const rollA = rollD100(rng);
  const rollB = rollD100(rng);
  const a = { roll: rollA, target: targetA, level: successLevel(rollA, targetA) };
  const b = { roll: rollB, target: targetB, level: successLevel(rollB, targetB) };
  const sa2 = isSuccessLevel(a.level);
  const sb2 = isSuccessLevel(b.level);
  let winner;
  if (sa2 && !sb2) winner = "a";
  else if (sb2 && !sa2) winner = "b";
  else if (!sa2 && !sb2) winner = "draw";
  else if (LEVEL_RANK[a.level] !== LEVEL_RANK[b.level]) winner = LEVEL_RANK[a.level] > LEVEL_RANK[b.level] ? "a" : "b";
  else if (targetA !== targetB) winner = targetA > targetB ? "a" : "b";
  else winner = "draw";
  return { kind: "opposed", command: opts.command ?? `CBR(${targetA},${targetB})`, a, b, winner };
}
function parseCommand(input, opts = {}) {
  const s = input.trim();
  const direct = parseBareCommand(s, s, opts);
  if (direct) return direct;
  if (!/[)）]$/.test(s)) return null;
  for (let i = 1; i < s.length - 1; i++) {
    const ch2 = s[i];
    if (ch2 !== "(" && ch2 !== "（") continue;
    const body = s.slice(0, i).trim();
    if (!body) continue;
    const label = s.slice(i + 1, s.length - 1).trim();
    if (!label || label.length > 60 || !balancedParens(label)) continue;
    const r2 = parseBareCommand(body, s, opts);
    if (r2) {
      if (r2.kind !== "opposed") r2.name = label;
      return r2;
    }
  }
  return null;
}
function balancedParens(t2) {
  let depth = 0;
  for (const c of t2) {
    if (c === "(" || c === "（") depth++;
    else if (c === ")" || c === "）") {
      depth--;
      if (depth < 0) return false;
    }
  }
  return depth === 0;
}
function cmpOf(sign, fallback) {
  return sign === ">=" ? "gte" : sign === "<=" ? "lte" : fallback;
}
function parseBareCommand(s, command, opts) {
  const rng = opts.rng ?? defaultRng;
  const levels = opts.levels;
  const { dice, compare } = opts;
  let m2 = s.match(/^(?:SC|SAN)\s+([0-9d+\-/]+)\s*(<=|>=)\s*(\d+)$/i);
  if (m2) return rollSan(parseInt(m2[3], 10), m2[1], { rng, levels, dice, compare: cmpOf(m2[2], compare), command });
  m2 = s.match(/^(?:CBR|대결)\s*\(\s*(\d+)\s*,\s*(\d+)\s*\)$/i);
  if (m2) return rollOpposed(parseInt(m2[1], 10), parseInt(m2[2], 10), { rng, command });
  m2 = s.match(/^대결\s+(\d+)\s+vs\s+(\d+)$/i);
  if (m2) return rollOpposed(parseInt(m2[1], 10), parseInt(m2[2], 10), { rng, command });
  m2 = s.match(/^(?:밀어붙이기|push)\s+(?:CC|1d100)\s*([+-]\d+)?\s*(<=|>=)\s*(\d+)$/i);
  if (m2)
    return rollCheck(parseInt(m2[3], 10), {
      bonus: m2[1] ? parseInt(m2[1], 10) : 0,
      push: true,
      rng,
      levels,
      dice,
      compare: cmpOf(m2[2], compare),
      command
    });
  m2 = s.match(/^(?:CC|1d100)\s*([+-]\d+)?\s*(<=|>=)\s*(\d+)$/i);
  if (m2)
    return rollCheck(parseInt(m2[3], 10), {
      bonus: m2[1] ? parseInt(m2[1], 10) : 0,
      rng,
      levels,
      dice,
      compare: cmpOf(m2[2], compare),
      command
    });
  if (/d[1-9]/i.test(s) && /^[0-9dkhl+\-*/() ]+$/i.test(s)) return rollSum(s, { rng, command });
  return null;
}
let ctx = null;
const gains = /* @__PURE__ */ new WeakMap();
let resumeHooked = false;
function needsWebAudioVolume() {
  return isIOS() && !isElectron();
}
function canRouteThroughGain(src) {
  if (!src) return false;
  if (src.startsWith("data:") || src.startsWith("blob:")) return true;
  try {
    return new URL(src, window.location.href).origin === window.location.origin;
  } catch {
    return false;
  }
}
function ensureCtx() {
  if (ctx) return ctx;
  try {
    const AC = window.AudioContext ?? window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  } catch {
    return null;
  }
  if (!resumeHooked) {
    resumeHooked = true;
    const resume = () => {
      if (ctx && ctx.state !== "running") void ctx.resume().catch(() => {
      });
    };
    window.addEventListener("pointerdown", resume);
    document.addEventListener("visibilitychange", resume);
  }
  return ctx;
}
function setElementVolume(el2, v2, opts) {
  const vol = Math.max(0, Math.min(1, v2));
  if (!needsWebAudioVolume()) {
    el2.volume = vol;
    return;
  }
  let g = gains.get(el2);
  if (g === void 0) {
    const c = ensureCtx();
    if (!c) {
      el2.volume = vol;
      return;
    }
    if (!(opts?.allowCross || canRouteThroughGain(el2.currentSrc || el2.src))) {
      el2.volume = vol;
      return;
    }
    try {
      const srcNode = c.createMediaElementSource(el2);
      const gain = c.createGain();
      srcNode.connect(gain);
      gain.connect(c.destination);
      g = { src: srcNode, gain };
      gains.set(el2, g);
    } catch {
      gains.set(el2, null);
      el2.volume = vol;
      return;
    }
  }
  if (g) {
    el2.volume = 1;
    try {
      g.gain.gain.setTargetAtTime(vol, ctx.currentTime, 0.01);
    } catch {
      g.gain.gain.value = vol;
    }
  } else {
    el2.volume = vol;
  }
}
function releaseElementAudio(el2) {
  const g = gains.get(el2);
  gains.delete(el2);
  if (!g) return;
  try {
    g.src.disconnect();
  } catch {
  }
  try {
    g.gain.disconnect();
  } catch {
  }
}
function resumeAudioContext() {
  if (!needsWebAudioVolume()) return;
  const c = ensureCtx();
  if (c && c.state !== "running") void c.resume().catch(() => {
  });
}
const s03 = "" + new URL("s03-Di17TN8j.mp3", import.meta.url).href;
const s04 = "" + new URL("s04-Cy-9fkDT.mp3", import.meta.url).href;
const s05 = "" + new URL("s05-CC1F4-Id.mp3", import.meta.url).href;
const s06 = "" + new URL("s06-CzxTsqlN.mp3", import.meta.url).href;
const s07 = "" + new URL("s07-BvTObY67.mp3", import.meta.url).href;
const s17 = "" + new URL("s17-B-zC46ov.mp3", import.meta.url).href;
const s21 = "" + new URL("s21-CQSjL5sg.mp3", import.meta.url).href;
const diceCritical = "" + new URL("dice-critical-sJUdRm6J.mp3", import.meta.url).href;
const diceExtreme = "" + new URL("dice-extreme-BdcgDcvf.mp3", import.meta.url).href;
const diceHard = "" + new URL("dice-hard-EihuO0ZF.mp3", import.meta.url).href;
const diceRegular = "" + new URL("dice-regular-1Q8h1tqy.mp3", import.meta.url).href;
const diceFail = "" + new URL("dice-fail-Dz3JxfNf.mp3", import.meta.url).href;
const diceFumble = "" + new URL("dice-fumble-D4h79iqI.mp3", import.meta.url).href;
const diceRoll = "" + new URL("dice-roll-E_31aYlJ.mp3", import.meta.url).href;
const notifySfx = "" + new URL("notify-DCxt5a_V.mp3", import.meta.url).href;
const messageBgSfx = "" + new URL("notify-DCxt5a_V.mp3", import.meta.url).href;
const saveSfx = "" + new URL("save-Co4aQX9o.mp3", import.meta.url).href;
const btnShort = "data:audio/mpeg;base64,//vQZAAABsd6xPUlIAIAAA0goAABMi4pQ9nOAADEgCG/ACAApDNUQ0MpKBnBGuRkYrFZOGxQgQICAKCgUEgbeQAgSJhcNpAmTpCgUEjFo0DGTIxWK3kAXFZO3Oc/5o0c/UEAoFYrbpAKBQgh/NGRisVyCgJgmTt7CFoxQKEDGeCgoBMEwTBMNisnb2c7mjIxWjnc0aMVisneoKxWKxWFwTBMnUAOBsNo9qCBAGxWT6oKBQwuFAQFAoFAoQYuKCRiEECBi0CBBCHmuRhgUIGIQgxCa6MVitHOkAJgmCYJgmAMDYJhsMEkP4QhDf//6hOfhCEM8IQhCEIICdG0AfbzURLiAAAEQKoEoVCGDDwagExxUgGOFWcfCBh4KobjArM2HY2pBQKSDCgdMYhlsBhqBHFVmCRUYjCA4BAQETEYqM63sQgAVj5h0DmLQSFAIcRDxlc7GBwiOj2SK0iwQBQ0AoHRrAyxMaFExACjGIIuZZ0AcC0bFYA4ALTMKhwmDZhQBmAAmUBBLUuPAvypt1d380hFooAkwgKDQEKwc5wMebUyX1MICURA0ICKV5dNsTJE6IJdcwiOguEjFYGMBB8VAYGGohCTOYlLqaU3oYU3gJxHEq9e1+5Q1hAEpS3dlqV4CE5hwOGBwbWpo1VhlTFSlripmcP627L4k/DLIDftk7gIhGDAGWANMFti+q5UrUJyHQaB8RoKbHGYmMrVNNxR7J+WWNWH4m5e/cclj8UKYooEQsFAuBQgCqxKzvinymkwpOJQFlKVNLEaKNTU9zet5c/K7L3XiE5FK9uL3LFjPtrmf///////6qzWlRKtU1ftkEkc55YZhyjdJsMFf///////xn7M1Wu2Pz5+XddmQcwYwgwYQcQQhUPBiKBSMqlXNudQzKI7lu7ty+jHtd+f7/eX9Nn96e9qXf5icKf3pQoDrAAAPOQIzaQAwdBQBl2VcqrFrmHTrfNeTCSqbVhBgcMGIwQYAYHBgmgkGAaCGYZwypksGpmkNredxzbhjqhAGCUEeYMoDBgPA1hg0JgtAWmA4AWlzDWD9Rm3N0sOyZTVyZA3UGAFmBYFmYVYnhgtgdGA+AUr6MtdknYZSVIgGLV//v/70mRBgApsf0XHc8AAbkzX+eGMAB9N5SXu6bfBdJ/gsDCPwF1NGnKfqjWinSIgEh0KYwIwCkzojFe3NctX6m6atL9ztrPlmDE0jAVBBAQGKgrXnad7KliLkmAsALT1rd2W75Sxl2aOmf4GgAjQBMC1dVt0Grr8SK1lKfszt7FhtiJZM7IgJX5x/Vyxbu2GhZZZS6/25cjTtP8+08XqjWqaXZ2t7uMcvduw7+GdKtmRZUyykj3Vpa2dTPW7ymjfZc/+XMt01NamnfheXc3hd2l7VLYCwEUPd5Vu3bu6n43RQAhTZ2ZbjWlUappdMWMYCRQERBlQjKyLidDZ2kjEh5J0yK6WEqIac60BmX/ORgBzk8+o3J5JcWahfLIGl4f7luxZpn8OLmhnlfL3hKd+3mUMnlUnLvWKOvKdYnMQQOItP8HMmQEMnDSXNsHAYVXgEDOMFUjbgyHRezSMKjwVGZngAB4Wfawx2CeDmMsOuWI7ErcGRp3JQvZi5cARAq02+9qQ4OBAwTAcyqgM/uacxYC4wPAsDAOBAIMGQMbG8kpkG6PGRS6PRqDWUwU/NmVCIWcY+pxR2e/9mw6IYJpLNWlt4YY7wp2eGDAGQikwCHvs1Pzz5TUuMsuRrKRalcmn38V2bo2gHdzGA3lvXaq+jLinGoqDPGZu1IlEozaj4MKoGy2L37VXkcqM6prsxbr7pM6i7sH+lSbokRmqarVxpK+TxT1LWwpeboKDurV+CcJx06zFSzB6pSecccpjNTYEKQdZdn03JwLUXkVJK/1Kb9QgRC/+xSZ0oqwJtvnqqTWUocI+LlHpDHmprSMxVzL7nTL6Usb5lVZZmxUbOkU//iY52p4pDVypXvTt5yG0ylpYYDXCJlJIeWePDhVo+digsKgUAZZSojePFRgRU4sLAFKduij6qgWW5gA6onIyZrIJjMGI0pxFoXYgieij+unDS8oDT5MBAgIIxhwLstVWKoLCwwMOoc2w+Tz0dMpmAECsWD5iYDmJxkTB5BWEMpd5pdZjqdLOHLGgXksC1ppTdxAKjJImBQmVK+Ehfp+WJOw1R5VzSBPdliQN1n8O08cnn3BkTzZLu+/dWUzcbbeba+8Vp8ny//vSZEeACXF7w+uYZtBkiogMDCOKJhH1Da5h78nBNB+wMI4RlFDKHstQ2+zI1Fjn4OM87KWkqRh+Y65JkLBy5I3XdVuFZoErZk7C/WmtGbi7kNMGeGo9LfvPDkw38ZU3gJYKzFnafhVSmjCaKrKSX34Ci1HCb0qfqHoai0Jd2pBEWm5ZV2y18smEaMxM31COsCZcgYkzl5i0cGIMTSBRRS9qhw5OKMe/Rl/2aSwtU1xumdmjkWrduO0+zOzCJKLu6GBGIxQMsq226TKaMhNeujeY/sM4qMjsLcackVNEiZ0CxCN759F8qklhRc/OnMtShGTejEcv3NzQxidYcWpSm1sR9jtnn37meV9cuqKNn2CNUWEhoiAzISUaePJkhRvqUxI4XqX6EWBtuSUO+ayNk4KQjBoDMShkxKHTCYpMAgkBA8wKBQKAwEDCygYBC3A0AFLXUXgwRuCcgQE38FDkVDn5H8DsZYFypottBpMMHPgZWtRgaCyIMI40haCj7EVoM1L6RBcNA0Rki/WLh10ZVSF213v2iwkKq9TagRSMZWCOo0Ry32Xwo1EWyodlHoKWOW+C8SKWD9aUwspMuItZ6l2H2Tk9BjIYEpM5qaBqFMndq8UkOhPiMEGUhOFCXdSzK83UWkzdYlQhBeTc9Kl7ONwRyZPE5DmL6ZxezJQofbWrTDNFHrCtSSBdrg/05ehcVQ+hMyHsDA0NzlmeE3KZkboNm1ygv37+IsXZHWIiHODkzSsUCltWeVkhv3t9w40tNwZIMLMJ7LiTvc0gQ5fW0fwY8TTrOpLKNQhAJCVVlQ0pU67qIhUtwW8tE6Am0xmOip5PovHIoRMS8gPy2UjhghNky7vI84U/TksWwjWc2khebApWJs/sJMm/Zho5z2q6u2qxKz7GOSe0sR3IXSf9MlfJXKGkD1Cok6mgc7Quzlt9/vbemdXUYrUENFZ4iH2/2aJAkQNkDRQ1hmQxJcyKyJpZEABNBzMUzHO2TtM4RMqDbI5sAyi8SKTjK3MSuV52mdJMZdyQyYymKYqYqYqgKElIllsZUqV04SplTNOhmxQv8u1gbwhxYk8QYOIFKDlAyjhCpAAoDiS1UwlcT4ly5Q14nx7/+9JkPYCnXmfFew9OqHIOd6kMQ5RTsY7Xphkt4IaAXXQAiASU8PUhwtw4i5L6sIMyO1CiTJZjRTAqFMCopJZCEyITbIWBIEjVIhEGYskTSyIVCoAolVJYxkmFRUKkSJpYVIlxUia6yJE0sQkrKpKQs2zUlmparn/+5LrIlc2ORj5f/+4+Nx/9Sk07+sO/LPEQaWCoaAF1SBRQWMa5MfVjGpMVWoKX3EoewZ/Cl+axjXJaJYGTGux9JuLGNY1AbKTNSZQQ5ex3Xsa9oJyboYc14KVYZ7XDM1NVhlwzJuk22pf8PVS4az9S5hv9VUp6kzGslVasP+Gqlxer+qmpeFhqHTY/7YL0GAKTtutsQARgTCeYL1jZwdnDjzKxG7WokRR6CcbNf7JxpVoIki4uFkQY4sy4co0UKdnqThIoCPi6ulVkk6uSqxUPHF2J1dKpJTq6ismUUfH/5KKqU2HsoiEscXQNwTUbchWXYezKMMlGUZISIZOqTzc2MllauoohCNDRdBOCax0oICd3pODyUhGi6B+ek00p5uSiskDhr6xTizNbOsWAA1sn//V/////X/+Ki3F+tuLC7MV8X1iokfFm8V4sLu4qTEFNRTMuOTkuNaqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqg==";
const btnPositive = "" + new URL("btn-positive-D3t6EVgS.mp3", import.meta.url).href;
const btnPop = "" + new URL("btn-pop-yIAzIq1F.mp3", import.meta.url).href;
const btnDone = "" + new URL("btn-done-eqFSNNrU.mp3", import.meta.url).href;
const FILES$1 = {
  button: btnShort,
  // 일반 버튼 클릭(짧은 버튼음)
  send: btnPositive,
  // 채팅 전송(긍정적인 버튼음)
  error: s03,
  open: s04,
  leave: s05,
  enter: s06,
  focus: s07,
  hit: s17,
  miss: s21,
  roll: diceRoll,
  critical: diceCritical,
  extreme: diceExtreme,
  hard: diceHard,
  regular: diceRegular,
  fail: diceFail,
  fumble: diceFumble,
  notify: notifySfx,
  message: messageBgSfx,
  save: saveSfx,
  toggle: btnPop,
  done: btnDone
};
const SFX_LIST = [
  { key: "button", label: "일반 버튼" },
  { key: "send", label: "채팅 전송" },
  { key: "toggle", label: "토글 (비밀·음소거 등)" },
  { key: "open", label: "시트·핸드아웃 열람" },
  { key: "enter", label: "입장" },
  { key: "leave", label: "퇴장" },
  { key: "focus", label: "핸드아웃 강제 포커스" },
  { key: "notify", label: "귓속말·알림" },
  { key: "message", label: "백그라운드 새 메시지" },
  { key: "save", label: "저장 성공" },
  { key: "done", label: "동작 완료" },
  { key: "error", label: "오류·잘못된 동작" },
  { key: "roll", label: "주사위 굴림 (합산)" },
  { key: "critical", label: "판정: 대성공" },
  { key: "extreme", label: "판정: 극단적 성공" },
  { key: "hard", label: "판정: 어려운 성공" },
  { key: "regular", label: "판정: 성공" },
  { key: "fail", label: "판정: 실패" },
  { key: "fumble", label: "판정: 펌블" },
  { key: "hit", label: "공격 성공" },
  { key: "miss", label: "공격 실패" }
];
function diceSfx(dice) {
  if (dice.kind === "opposed") {
    if (dice.a.level === "critical" || dice.b.level === "critical") return "critical";
    if (dice.a.level === "fumble" || dice.b.level === "fumble") return "fumble";
    return "roll";
  }
  if (dice.kind === "sum") return dice.judge ? dice.judge.level : "roll";
  if (dice.kind === "san")
    return dice.level === "critical" ? "critical" : dice.level === "fumble" ? "fumble" : dice.success ? "regular" : "fail";
  const LEVEL_SFX = /* @__PURE__ */ new Set(["critical", "extreme", "hard", "regular", "fail", "fumble"]);
  return "level" in dice && LEVEL_SFX.has(dice.level) ? dice.level : "roll";
}
const SFX_COOLDOWN_MS = 70;
const sfxLastAt = {};
const sfxAudio = {};
function getSfxAudio(name, src) {
  const cached = sfxAudio[name];
  if (cached && cached.src === src) return cached.el;
  const el2 = new Audio(src);
  sfxAudio[name] = { el: el2, src };
  return el2;
}
function sfxGain(trim, master) {
  const t2 = typeof trim === "number" && isFinite(trim) ? Math.max(0, Math.min(1, trim)) : 1;
  const m2 = typeof master === "number" && isFinite(master) ? Math.max(0, Math.min(1, master)) : 0;
  return t2 * m2;
}
function playSfx(name, opts) {
  const st = useUIStore.getState();
  if (!st.soundOn) return;
  if (!opts?.force && (name === "notify" || name === "message") && !st.notifSoundOn) return;
  const src = st.sfxCustom?.[name] || FILES$1[name];
  if (!src) return;
  const now = typeof performance !== "undefined" ? performance.now() : Date.now();
  const last = sfxLastAt[name];
  if (last !== void 0 && now - last < SFX_COOLDOWN_MS) return;
  sfxLastAt[name] = now;
  const vol = sfxGain(st.sfxVolume?.[name], st.volume);
  try {
    const audio = getSfxAudio(name, src);
    audio.muted = false;
    setElementVolume(audio, vol);
    try {
      audio.currentTime = 0;
    } catch {
    }
    void audio.play().catch(() => {
    });
  } catch {
  }
}
function unlockSfxPool() {
  const st = useUIStore.getState();
  for (const name of Object.keys(FILES$1)) {
    try {
      const src = st.sfxCustom?.[name] || FILES$1[name];
      if (!src) continue;
      const a = getSfxAudio(name, src);
      a.muted = true;
      void a.play().then(() => {
        if (a.muted) {
          a.pause();
          a.currentTime = 0;
          a.muted = false;
        }
      }).catch(() => {
        a.muted = false;
      });
    } catch {
    }
  }
}
const SOUND_POOL_SIZE = 4;
const soundPool = [];
let soundPoolIdx = 0;
function getPoolAudio() {
  if (soundPool.length < SOUND_POOL_SIZE) {
    const el22 = new Audio();
    soundPool.push(el22);
    return el22;
  }
  const el2 = soundPool[soundPoolIdx];
  soundPoolIdx = (soundPoolIdx + 1) % SOUND_POOL_SIZE;
  return el2;
}
function unlockSoundPool() {
  if (!needsWebAudioVolume()) return;
  while (soundPool.length < SOUND_POOL_SIZE) soundPool.push(new Audio());
  for (const a of soundPool) {
    try {
      a.muted = true;
      void a.play().then(() => {
        if (a.muted) {
          a.pause();
          a.muted = false;
        }
      }).catch(() => {
        a.muted = false;
      });
    } catch {
    }
  }
}
function playSound(src) {
  if (!src) return;
  const st = useUIStore.getState();
  if (!st.soundOn) return;
  try {
    const usePool = needsWebAudioVolume() && canRouteThroughGain(src);
    const el2 = usePool ? getPoolAudio() : new Audio(src);
    if (usePool) {
      el2.muted = false;
      el2.src = src;
    }
    setElementVolume(el2, st.volume);
    void el2.play().catch(() => {
    });
  } catch {
  }
}
const liveRollIds = /* @__PURE__ */ new Set();
const LIVE_MS = 5e3;
function markLiveRoll(id2) {
  liveRollIds.add(id2);
  setTimeout(() => liveRollIds.delete(id2), LIVE_MS);
}
function isLiveRoll(id2) {
  return liveRollIds.has(id2);
}
const DB_NAME$2 = "orpg-chatlog";
const MSGS = "messages";
const IMAGES = "images";
const VERSION$1 = 1;
const REF_PREFIX = "idb:";
const IMAGE_FIELDS = ["avatar", "standing"];
function hasChatDb() {
  return typeof indexedDB !== "undefined";
}
let dbPromise$1 = null;
function openDb$1() {
  if (dbPromise$1) return dbPromise$1;
  const p2 = new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME$2, VERSION$1);
    req.onupgradeneeded = () => {
      const db2 = req.result;
      if (!db2.objectStoreNames.contains(MSGS)) {
        const os = db2.createObjectStore(MSGS, { keyPath: "seq", autoIncrement: true });
        os.createIndex("id", "m.id", { unique: false });
      }
      if (!db2.objectStoreNames.contains(IMAGES)) db2.createObjectStore(IMAGES, { keyPath: "key" });
    };
    req.onsuccess = () => {
      const db2 = req.result;
      db2.onclose = () => {
        if (dbPromise$1 === p2) dbPromise$1 = null;
      };
      db2.onversionchange = () => {
        db2.close();
        if (dbPromise$1 === p2) dbPromise$1 = null;
      };
      resolve(db2);
    };
    req.onerror = () => reject(req.error ?? new Error("IndexedDB(chatlog) 열기 실패"));
  });
  dbPromise$1 = p2;
  p2.catch(() => {
    if (dbPromise$1 === p2) dbPromise$1 = null;
  });
  return p2;
}
function slim(m2, put) {
  let copy = null;
  for (const f2 of IMAGE_FIELDS) {
    const v2 = m2[f2];
    if (typeof v2 !== "string" || !v2.startsWith("data:")) continue;
    const key = keyForDataUrl(v2);
    put(key, v2);
    copy = copy ?? { ...m2 };
    copy[f2] = REF_PREFIX + key;
  }
  return copy ?? m2;
}
function inflate(m2, source) {
  let copy = null;
  for (const f2 of IMAGE_FIELDS) {
    const v2 = m2[f2];
    if (typeof v2 !== "string" || !v2.startsWith(REF_PREFIX)) continue;
    copy = copy ?? { ...m2 };
    const hit = source.get(v2.slice(REF_PREFIX.length));
    if (hit) {
      copy[f2] = hit;
      continue;
    }
    delete copy[f2];
    if (f2 === "standing") delete copy.standingHeight;
  }
  return copy ?? m2;
}
async function loadImages(db2, keys) {
  const out = /* @__PURE__ */ new Map();
  if (!keys.size) return out;
  await new Promise((resolve, reject) => {
    const tx = db2.transaction(IMAGES, "readonly");
    const os = tx.objectStore(IMAGES);
    for (const k2 of keys) {
      const req = os.get(k2);
      req.onsuccess = () => {
        const r2 = req.result;
        if (r2 && typeof r2.dataUrl === "string") out.set(r2.key, r2.dataUrl);
      };
    }
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error);
  });
  return out;
}
async function rowsToMessages(db2, rows) {
  const keys = /* @__PURE__ */ new Set();
  for (const r2 of rows) {
    for (const f2 of IMAGE_FIELDS) {
      const v2 = r2.m?.[f2];
      if (typeof v2 === "string" && v2.startsWith(REF_PREFIX)) keys.add(v2.slice(REF_PREFIX.length));
    }
  }
  const images = await loadImages(db2, keys);
  return rows.map((r2) => inflate(r2.m, images));
}
async function appendChatLog(messages) {
  if (!hasChatDb() || !messages.length) return;
  const db2 = await openDb$1();
  const images = /* @__PURE__ */ new Map();
  const slimmed = messages.map((m2) => slim(m2, (k2, v2) => images.set(k2, v2)));
  await new Promise((resolve, reject) => {
    const tx = db2.transaction([MSGS, IMAGES], "readwrite");
    const io = tx.objectStore(IMAGES);
    for (const [key, dataUrl] of images) io.put({ key, dataUrl });
    const mo = tx.objectStore(MSGS);
    for (const m2 of slimmed) mo.put({ m: m2 });
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error);
  });
}
function scan(db2, range, limit) {
  return new Promise((resolve, reject) => {
    const rows = [];
    const req = db2.transaction(MSGS, "readonly").objectStore(MSGS).openCursor(range, "prev");
    req.onsuccess = () => {
      const cur = req.result;
      if (!cur || rows.length >= limit) {
        rows.reverse();
        resolve(rows);
        return;
      }
      rows.push(cur.value);
      cur.continue();
    };
    req.onerror = () => reject(req.error);
  });
}
function hasBefore(db2, seq2) {
  return new Promise((resolve, reject) => {
    const req = db2.transaction(MSGS, "readonly").objectStore(MSGS).openKeyCursor(IDBKeyRange.upperBound(seq2, true), "prev");
    req.onsuccess = () => resolve(!!req.result);
    req.onerror = () => reject(req.error);
  });
}
async function readChatLogTail(limit) {
  if (!hasChatDb()) return { messages: [], first: null, more: false };
  const db2 = await openDb$1();
  const rows = await scan(db2, null, limit);
  if (!rows.length) return { messages: [], first: null, more: false };
  const first = rows[0].seq;
  return { messages: await rowsToMessages(db2, rows), first, more: await hasBefore(db2, first) };
}
async function readChatLogBefore(seq2, limit) {
  if (!hasChatDb()) return { messages: [], first: null, more: false };
  const db2 = await openDb$1();
  const rows = await scan(db2, IDBKeyRange.upperBound(seq2, true), limit);
  if (!rows.length) return { messages: [], first: null, more: false };
  const first = rows[0].seq;
  return { messages: await rowsToMessages(db2, rows), first, more: await hasBefore(db2, first) };
}
async function editChatLog(id2, text) {
  if (!hasChatDb()) return;
  const db2 = await openDb$1();
  await new Promise((resolve, reject) => {
    const tx = db2.transaction(MSGS, "readwrite");
    const os = tx.objectStore(MSGS);
    const req = os.index("id").openCursor(IDBKeyRange.only(id2));
    req.onsuccess = () => {
      const cur = req.result;
      if (!cur) return;
      const row2 = cur.value;
      cur.update({ ...row2, m: { ...row2.m, text, edited: true } });
      cur.continue();
    };
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error);
  });
}
async function deleteChatLog(id2) {
  if (!hasChatDb()) return;
  const db2 = await openDb$1();
  await new Promise((resolve, reject) => {
    const tx = db2.transaction(MSGS, "readwrite");
    const req = tx.objectStore(MSGS).index("id").openCursor(IDBKeyRange.only(id2));
    req.onsuccess = () => {
      const cur = req.result;
      if (!cur) return;
      cur.delete();
      cur.continue();
    };
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error);
  });
}
async function clearChatLog() {
  if (!hasChatDb()) return;
  const db2 = await openDb$1();
  await new Promise((resolve, reject) => {
    const tx = db2.transaction([MSGS, IMAGES], "readwrite");
    tx.objectStore(MSGS).clear();
    tx.objectStore(IMAGES).clear();
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error);
  });
}
let seq = 0;
const genId$5 = () => `m${Date.now()}_${seq++}`;
let chatDbWarned = false;
const tabKey = tabKeyOf;
const RUNTIME_CHAT_LIMIT = 2e4;
const OLDER_CHAT_PAGE = 200;
function capMessages(arr) {
  return arr.length > RUNTIME_CHAT_LIMIT ? arr.slice(arr.length - RUNTIME_CHAT_LIMIT) : arr;
}
const OLDER_RUNTIME_LIMIT = 6e4;
function shiftOlder(s, dropped) {
  let older = [...s.older, ...dropped];
  let { olderCursor, olderDone } = s;
  if (older.length > OLDER_RUNTIME_LIMIT) {
    older = older.slice(older.length - OLDER_RUNTIME_LIMIT);
    olderCursor = null;
    olderDone = false;
  }
  return { older, olderCursor, olderDone };
}
function stripForPersist(m2) {
  if (m2.avatar === void 0 && m2.standing === void 0) return m2;
  const copy = { ...m2 };
  delete copy.avatar;
  delete copy.standing;
  delete copy.standingHeight;
  return copy;
}
function debouncedLocalStorage(delay = 800) {
  let timer2 = null;
  const pending2 = /* @__PURE__ */ new Map();
  const flush2 = () => {
    if (timer2) {
      clearTimeout(timer2);
      timer2 = null;
    }
    for (const [k2, v2] of pending2) {
      try {
        localStorage.setItem(k2, v2);
      } catch {
      }
    }
    pending2.clear();
  };
  if (typeof window !== "undefined") {
    const onHide = () => {
      if (pending2.size) flush2();
    };
    window.addEventListener("pagehide", onHide);
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden") onHide();
    });
  }
  return {
    getItem: (name) => {
      try {
        return localStorage.getItem(name);
      } catch {
        return null;
      }
    },
    setItem: (name, value2) => {
      pending2.set(name, value2);
      if (timer2) clearTimeout(timer2);
      timer2 = setTimeout(flush2, delay);
    },
    removeItem: (name) => {
      pending2.delete(name);
      try {
        localStorage.removeItem(name);
      } catch {
      }
    }
  };
}
const initialMessages = [
  { id: "sys0", time: Date.now(), channel: "main", kind: "system", text: "세션을 시작합니다." }
];
const LOCAL_HYDRATE_LIMIT = 2e3;
const useChatStore = create()(
  persist(
    (set, get) => ({
      messages: initialMessages,
      older: [],
      olderCursor: null,
      olderDone: false,
      hasArchive: false,
      serverArchive: false,
      olderBusy: false,
      historyEpoch: 0,
      activeChannel: "main",
      activeGroupId: "",
      channels: [],
      channelOrder: [],
      unread: {},
      detached: {},
      npcMode: false,
      npcName: "",
      scriptMode: false,
      fmt: EMPTY_FMT,
      activeMacroId: null,
      activeMacroText: null,
      transport: null,
      add: (m2) => {
        const msg = { ...m2, id: genId$5(), time: Date.now() };
        if (!get().transport)
          void appendChatLog([msg]).catch(() => {
            if (chatDbWarned) return;
            chatDbWarned = true;
            void alertDialog({
              title: "대화 기록 실패",
              message: "이 기기의 기록장에 대화를 저장하지 못했습니다.\n저장 공간이 부족하면 앞으로 오가는 대화가 남지 않을 수 있습니다. 여유 공간을 확인해 주세요."
            });
          });
        set((s) => {
          const key = tabKey(msg.channel, msg.groupId);
          const active2 = tabKey(s.activeChannel, s.activeGroupId);
          const next = [...s.messages, msg];
          const capped = capMessages(next);
          const dropped = next.length > capped.length ? next.slice(0, next.length - capped.length) : [];
          return {
            messages: capped,
            ...dropped.length ? shiftOlder(s, dropped) : {},
            unread: msg.kind !== "system" && key !== active2 ? { ...s.unread, [key]: true } : s.unread
          };
        });
        if (msg.dice) {
          markLiveRoll(msg.id);
          playSfx(diceSfx(msg.dice));
        } else if (msg.madness) {
          markLiveRoll(msg.id);
          playSfx("fumble");
        }
      },
      addRemote: (m2) => {
        if (get().messages.some((x) => x.id === m2.id)) return;
        set((s) => {
          const key = tabKey(m2.channel, m2.groupId);
          const active2 = tabKey(s.activeChannel, s.activeGroupId);
          const next = [...s.messages, m2];
          const capped = capMessages(next);
          const dropped = next.length > capped.length ? next.slice(0, next.length - capped.length) : [];
          return {
            messages: capped,
            ...dropped.length ? shiftOlder(s, dropped) : {},
            // 세션 도중에 상한을 넘어선 사람에게도 '보관된 이전 대화 불러오기'가 뜨게 여기서 켠다.
            // 보관소가 없는 구버전 서버에서는 켜지 않는다 — 눌러도 답이 없는 버튼이 된다.
            hasArchive: s.hasArchive || s.serverArchive && dropped.length > 0,
            unread: m2.kind !== "system" && key !== active2 ? { ...s.unread, [key]: true } : s.unread
          };
        });
        if (m2.dice) {
          markLiveRoll(m2.id);
          playSfx(diceSfx(m2.dice));
        } else if (m2.madness) {
          markLiveRoll(m2.id);
          playSfx("fumble");
        }
      },
      // 입장 시 서버 히스토리로 교체 — 삭제 표시(deleted)된 메시지는 거르고, 화면 몫을 넘는 앞부분은
      // 버리지 않고 지난 대화 줄기로 옮긴다(보관이 밀려 부풀어 온 스냅샷이라도 받은 대화는 다 남긴다).
      // historyEpoch 를 올려 '전체 교체'를 알린다(VN 무대가 리플레이 없이 재기준화).
      loadRemote: (messages) => set((s) => {
        const alive = messages.filter((m2) => !m2.deleted);
        const capped = capMessages(alive);
        return {
          messages: capped,
          older: alive.length > capped.length ? alive.slice(0, alive.length - capped.length) : [],
          olderCursor: null,
          olderDone: false,
          hasArchive: false,
          // serverArchive 는 여기서 건드리지 않는다 — 방 기록이 아니라 서버의 능력이라, 입장할 때
          // (setServerArchive) 갱신된다. 여기서 지우면 '채팅 비우기' 브로드캐스트(loadRemote([]))가
          // 같은 서버를 구버전으로 오인하게 만든다.
          olderBusy: false,
          historyEpoch: s.historyEpoch + 1
        };
      }),
      setHasArchive: (hasArchive) => set({ hasArchive }),
      setServerArchive: (serverArchive) => set({ serverArchive }),
      setOlderBusy: (olderBusy) => set({ olderBusy }),
      applyLocalLog: (messages, from, first, more) => set((s) => {
        if (s.transport || s.historyEpoch > 0 || !messages.length) return {};
        const known = new Set(messages.map((m2) => m2.id));
        const extra = [...from, ...s.messages].filter((m2) => {
          if (known.has(m2.id)) return false;
          known.add(m2.id);
          return true;
        });
        const merged = [...messages, ...extra].sort((a, b) => a.time - b.time);
        return {
          messages: capMessages(merged),
          older: [],
          olderCursor: first !== null ? { seq: first } : null,
          olderDone: !more,
          hasArchive: more
        };
      }),
      prependOlder: (messages, cursor) => set((s) => {
        const have = /* @__PURE__ */ new Set();
        for (const m2 of s.older) have.add(m2.id);
        for (const m2 of s.messages) have.add(m2.id);
        const fresh = [];
        for (const m2 of messages) {
          if (m2.deleted || have.has(m2.id)) continue;
          have.add(m2.id);
          fresh.push(m2);
        }
        return {
          older: fresh.length ? [...fresh, ...s.older] : s.older,
          olderCursor: cursor,
          olderDone: cursor === null
        };
      }),
      setNpcMode: (npcMode) => set({ npcMode }),
      setNpcName: (npcName) => set({ npcName }),
      // 서식을 사람이 손으로 바꾸면 매크로 활성 표시는 저절로 풀린다 — 화면에는 매크로가 켜졌다고
      // 떠 있는데 서식은 딴 것인 상태를 만들지 않으려는 것. 매크로 적용은 이 길이 아니라 applyMacroFmt 로 간다.
      setScriptMode: (scriptMode) => set({ scriptMode, activeMacroId: null, activeMacroText: null }),
      setFmt: (next) => set((s) => ({
        fmt: typeof next === "function" ? next(s.fmt) : next,
        activeMacroId: null,
        activeMacroText: null
      })),
      // 넣어 준 글은 여기서 비운다 — 앞서 켰던 매크로의 글이 남아 있으면, 글 없는 매크로를 끌 때
      // 엉뚱하게 입력칸까지 비워진다. 실제로 넣은 뒤 noteMacroText 로 다시 적는다.
      applyMacroFmt: (id2, fmt, scriptMode) => set({ fmt, scriptMode, activeMacroId: id2, activeMacroText: null }),
      // 활성이 이미 다른 매크로로 넘어갔으면 적지 않는다 — 남의 글을 자기 것으로 알고 해제 때 지워 버린다.
      noteMacroText: (id2, text) => set((s) => s.activeMacroId === id2 ? { activeMacroText: text } : {}),
      // ⚠ 거둘 일이 없으면 set 자체를 부르지 않는다 — 이 길은 글자 하나 칠 때마다 지나가므로,
      //    빈 set 이라도 매번 돌면 이 스토어를 보고 있는 모든 화면에 헛걸음을 시킨다.
      noteInputText: (text) => {
        const s = get();
        if (!s.activeMacroId || s.activeMacroText === null) return;
        if (text === s.activeMacroText) return;
        if (text.trim()) return;
        set({ activeMacroId: null, activeMacroText: null });
      },
      forgetMacro: (id2) => set((s) => s.activeMacroId === id2 ? { activeMacroId: null, activeMacroText: null } : {}),
      setDetached: (key, on2) => set((s) => {
        const next = { ...s.detached };
        if (on2) next[key] = true;
        else delete next[key];
        return { detached: next };
      }),
      setChannel: (activeChannel) => set((s) => ({ activeChannel, unread: { ...s.unread, [activeChannel]: false } })),
      setGroup: (id2) => set((s) => ({ activeChannel: "group", activeGroupId: id2, unread: { ...s.unread, [id2]: false } })),
      applyChannels: (channels) => set((s) => {
        const list2 = channels ?? [];
        const stillThere = s.activeChannel !== "group" || list2.some((c) => c.id === s.activeGroupId);
        return stillThere ? { channels: list2 } : { channels: list2, activeChannel: "main", activeGroupId: "" };
      }),
      setChannelOrder: (channelOrder) => set({ channelOrder }),
      createGroup: (name, members) => get().transport?.createGroup(name, members),
      removeGroup: (id2) => get().transport?.removeGroup(id2),
      setTransport: (transport) => set({ transport }),
      send: (input, author, opts = {}) => {
        const text = input.trim();
        if (!text) return;
        const channel = opts.channel ?? get().activeChannel;
        const groupId = channel === "group" ? opts.groupId ?? get().activeGroupId : void 0;
        if (channel === "group" && !groupId) return;
        if (!opts.script && !opts.npcName) {
          const custom = customRollOpts(opts.rulesetId);
          if (custom) {
            const dice2 = parseCommand(text, custom);
            if (dice2) {
              get().roll({ kind: "dice", dice: dice2 }, author, {
                channel,
                to: opts.to,
                groupId,
                secret: opts.secret,
                charId: opts.charId
              });
              return;
            }
          }
        }
        const transport = get().transport;
        if (transport) {
          transport.send({
            channel,
            text: input,
            narration: opts.narration,
            to: opts.to,
            groupId,
            secret: opts.secret,
            script: opts.script,
            npcName: opts.npcName,
            // GM 1회성 NPC — 서버가 GM 검증 후 author 스탬프
            charId: opts.charId
            // 창(패널)별 화자 — 서버가 보관대에서 본인 것만 찾아 각인
          });
          return;
        }
        const npc = opts.npcName ? true : void 0;
        const dice = opts.script ? null : parseCommand(text, customRollOpts(opts.rulesetId));
        if (dice) {
          get().add({
            channel,
            kind: "dice",
            author: author.name,
            color: author.color,
            avatar: author.avatar,
            nameColor: author.nameColor,
            charId: npc ? void 0 : opts.charId,
            // 오프라인도 화자 각인 규칙을 서버와 맞춘다
            dice,
            to: opts.to,
            groupId,
            secret: opts.secret,
            npc
          });
        } else {
          get().add({
            channel,
            kind: opts.script ? "script" : opts.narration ? "narration" : "speech",
            author: author.name,
            color: author.color,
            avatar: author.avatar,
            nameColor: author.nameColor,
            charId: npc ? void 0 : opts.charId,
            standing: author.standing,
            // 발화 당시 무대 스탠딩 동결(오프라인)
            standingHeight: author.standingHeight,
            // 그림과 같은 시점의 높이(따로 놀면 무대가 늘었다 줄었다 한다)
            text: resolveInlineRolls(text),
            // 인라인 굴림 [[1d100]] 1회 해석 — 오프라인 경로
            to: opts.to,
            groupId,
            secret: opts.secret,
            npc
          });
        }
      },
      roll: (payload, author, opts = {}) => {
        let channel = opts.channel ?? get().activeChannel;
        if (channel === "whisper" && !opts.to) channel = "main";
        const groupId = channel === "group" ? opts.groupId ?? get().activeGroupId : void 0;
        if (channel === "group" && !groupId) return;
        const transport = get().transport;
        if (transport) {
          transport.roll({
            channel,
            kind: payload.kind,
            dice: payload.dice,
            madness: payload.madness,
            to: opts.to,
            groupId,
            secret: opts.secret,
            charId: opts.charId
          });
          return;
        }
        get().add({
          channel,
          kind: payload.kind,
          author: author.name,
          color: author.color,
          avatar: author.avatar,
          nameColor: author.nameColor,
          charId: opts.charId,
          dice: payload.dice,
          madness: payload.madness,
          to: opts.to,
          groupId,
          secret: opts.secret
        });
      },
      editMessage: (id2, text) => {
        const t2 = text.trim();
        if (!t2) return;
        const transport = get().transport;
        if (transport) {
          transport.editMessage(id2, t2);
          return;
        }
        get().applyEdit(id2, t2);
      },
      deleteMessage: (id2) => {
        const transport = get().transport;
        if (transport) {
          transport.deleteMessage(id2);
          return;
        }
        get().applyDelete(id2);
      },
      // 되읽어 둔 보관 대화에도 함께 반영한다 — 한 줄기로 보여 주는 이상 한쪽만 고쳐지면 안 된다.
      applyEdit: (id2, text) => {
        if (!get().transport) void editChatLog(id2, text).catch(() => {
        });
        set((s) => {
          const patch = (m2) => m2.id === id2 ? { ...m2, text, edited: true } : m2;
          return {
            messages: s.messages.map(patch),
            older: s.older.some((m2) => m2.id === id2) ? s.older.map(patch) : s.older
          };
        });
      },
      // 삭제는 목록에서 완전 제거(툼스톤 없음).
      applyDelete: (id2) => {
        if (!get().transport) void deleteChatLog(id2).catch(() => {
        });
        set((s) => ({
          messages: s.messages.filter((m2) => m2.id !== id2),
          older: s.older.some((m2) => m2.id === id2) ? s.older.filter((m2) => m2.id !== id2) : s.older
        }));
      },
      clear: () => {
        if (!get().transport) void clearChatLog().catch(() => {
        });
        set({
          messages: [],
          older: [],
          olderCursor: null,
          olderDone: false,
          hasArchive: false,
          olderBusy: false
        });
      }
    }),
    {
      name: "orpg-chat",
      // 디바운스 + 경량화(두상 제거·최근 N개)로 기록 — 켜자마자 화면을 채우기 위한 빠른 사본이다.
      // 세션방의 원본은 서버, 혼자 쓰는 세션의 원본은 로컬 기록장(lib/chatDb)이다.
      storage: createJSONStorage(() => debouncedLocalStorage()),
      partialize: (s) => ({
        messages: s.messages.slice(-300).map(stripForPersist),
        activeChannel: s.activeChannel,
        activeGroupId: s.activeGroupId,
        channelOrder: s.channelOrder
      })
    }
  )
);
function sheetRollTarget() {
  const s = useChatStore.getState();
  if (s.activeChannel === "group")
    return s.activeGroupId ? { channel: "group", groupId: s.activeGroupId } : { channel: "main" };
  if (s.activeChannel === "whisper") return { channel: "main" };
  return { channel: s.activeChannel };
}
async function hydrateLocalChat() {
  if (!hasChatDb()) return;
  const before = useChatStore.getState();
  if (before.transport || before.historyEpoch > 0) return;
  const snapshot = before.messages;
  try {
    const page = await readChatLogTail(LOCAL_HYDRATE_LIMIT);
    if (page.messages.length)
      useChatStore.getState().applyLocalLog(page.messages, snapshot, page.first, page.more);
  } catch {
  }
}
async function loadOlderLocalChat() {
  const s = useChatStore.getState();
  const cur = s.olderCursor;
  if (s.olderDone || !cur || !("seq" in cur)) return 0;
  const epoch = s.historyEpoch;
  const page = await readChatLogBefore(cur.seq, OLDER_CHAT_PAGE);
  const now = useChatStore.getState();
  if (now.historyEpoch !== epoch || now.transport) return 0;
  const before = now.older.length;
  now.prependOlder(page.messages, page.first !== null && page.more ? { seq: page.first } : null);
  return useChatStore.getState().older.length - before;
}
const PopoutContext = reactExports.createContext(null);
const usePopoutStore = create((set) => ({
  popped: {},
  markOpen: (id2) => set((s) => ({ popped: { ...s.popped, [id2]: true } })),
  markClosed: (id2) => set((s) => {
    const popped = { ...s.popped };
    delete popped[id2];
    return { popped };
  })
}));
function beginPanelDrag(e, start, onMove, clamp2, scale = 1) {
  const px = e.clientX;
  const py = e.clientY;
  const k2 = scale > 0 ? scale : 1;
  const owner = e.pointerId;
  const mine = (ev) => owner === void 0 || ev.pointerId === owner;
  const move = (ev) => {
    if (!mine(ev)) return;
    const rx = start.x + (ev.clientX - px) / k2;
    const ry = start.y + (ev.clientY - py) / k2;
    const c = clamp2 ? clamp2(rx, ry) : {
      x: Math.max(0, Math.min(window.innerWidth / k2 - 60, rx)),
      y: Math.max(0, Math.min(window.innerHeight / k2 - 30, ry))
    };
    onMove(Math.round(c.x), Math.round(c.y));
  };
  const up = (ev) => {
    if (!mine(ev)) return;
    window.removeEventListener("pointermove", move);
    window.removeEventListener("pointerup", up);
    window.removeEventListener("pointercancel", up);
  };
  window.addEventListener("pointermove", move);
  window.addEventListener("pointerup", up);
  window.addEventListener("pointercancel", up);
}
const META$2 = {
  sheet: { label: "캐릭터 시트", icon: "badge" },
  characters: { label: "캐릭터 관리", icon: "recent_actors" },
  handout: { label: "핸드아웃", icon: "description" },
  combat: { label: "전투", icon: "swords" },
  participants: { label: "참가자", icon: "groups" },
  library: { label: "라이브러리", icon: "photo_library" },
  bgm: { label: "BGM", icon: "library_music" },
  profile: { label: "프로필", icon: "account_circle" },
  sheetview: { label: "시트 열람", icon: "visibility" },
  decor: { label: "채팅 꾸미기", icon: "palette" },
  bookmarks: { label: "꾸미기 북마크", icon: "bookmarks" },
  choice: { label: "선택지", icon: "quiz" },
  madness: { label: "광기 표", icon: "neurology" },
  deck: { label: "덱", icon: "style" }
};
const CHAT_TAB_LABELS = {
  main: "메인",
  ooc: "사담",
  whisper: "귓속말"
};
const APP_LEVEL_WINDOWS = /* @__PURE__ */ new Set(["profile"]);
function WindowDock() {
  const windows = useUIStore((s) => s.windows);
  const screen2 = useUIStore((s) => s.screen);
  const toggleMin = useUIStore((s) => s.toggleMinWindow);
  const closeWindow = useUIStore((s) => s.closeWindow);
  const dockPos = useUIStore((s) => s.dockPos);
  const setDockPos = useUIStore((s) => s.setDockPos);
  const characters = useCharacterStore((s) => s.characters);
  const channels = useChatStore((s) => s.channels);
  const iconLabels = useLobbyStore((s) => s.iconLabels);
  const popped = usePopoutStore((s) => s.popped);
  const dockRef = reactExports.useRef(null);
  const mins = Object.keys(windows).filter(
    (k2) => windows[k2]?.min && !popped[k2] && (screen2 === "room" || APP_LEVEL_WINDOWS.has(k2))
  );
  const poppedIds = Object.keys(popped).filter((k2) => popped[k2]);
  if (mins.length === 0 && poppedIds.length === 0) return null;
  const redock = (k2) => void __vitePreload(() => import("./popout-tS9LwmkN.js"), true ? __vite__mapDeps([0,1,2,3,4,5,6,7,8]) : void 0, import.meta.url).then((m2) => m2.closePanelPopout(k2));
  const metaFor = (k2) => {
    if (k2.startsWith("sheet:")) return { label: characters[k2.slice(6)]?.info.name || "캐릭터 시트", icon: "badge" };
    if (k2.startsWith("chat:")) {
      const rest = k2.slice(5);
      if (rest.startsWith("group:")) {
        const id2 = rest.slice(6);
        return { label: channels.find((c) => c.id === id2)?.name || "그룹 채널", icon: "forum" };
      }
      return { label: CHAT_TAB_LABELS[rest] ?? "채팅", icon: "forum" };
    }
    const meta = META$2[k2] ?? { label: k2, icon: "web_asset" };
    const custom = iconLabels[k2]?.trim();
    return custom ? { ...meta, label: custom } : meta;
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "fwin-dock",
      ref: dockRef,
      style: dockPos ? { left: dockPos.x, top: dockPos.y, bottom: "auto", transform: "none" } : void 0,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            className: "fwin-dock-grip",
            title: "드래그하여 독 위치 이동",
            onPointerDown: (e) => {
              const r2 = dockRef.current?.getBoundingClientRect();
              if (r2) beginPanelDrag(e, { x: r2.left, y: r2.top }, (x, y2) => setDockPos({ x, y: y2 }));
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { name: "drag_indicator", size: 15 })
          }
        ),
        mins.map((k2) => {
          const m2 = metaFor(k2);
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fwin-dock-item", title: `${m2.label} 복원`, onClick: () => toggleMin(k2), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { name: m2.icon, size: 15 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: m2.label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                className: "fwin-dock-x",
                title: "닫기",
                onClick: (e) => {
                  e.stopPropagation();
                  closeWindow(k2);
                },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { name: "close", size: 13 })
              }
            )
          ] }, k2);
        }),
        poppedIds.map((k2) => {
          const m2 = metaFor(k2);
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "fwin-dock-item fwin-dock-popped",
              title: `${m2.label}, 클릭하면 이 창으로 되돌립니다`,
              onClick: () => redock(k2),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { name: "open_in_new", size: 15 }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: m2.label }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    className: "fwin-dock-x",
                    title: "닫기",
                    onClick: (e) => {
                      e.stopPropagation();
                      redock(k2);
                      closeWindow(k2);
                    },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { name: "close", size: 13 })
                  }
                )
              ]
            },
            "pop:" + k2
          );
        })
      ]
    }
  );
}
const DB_NAME$1 = "orpg-bgm";
const STORE = "tracks";
const META$1 = "meta";
const ORDER_KEY = "order";
const VERSION = 2;
function hasIDB() {
  return typeof indexedDB !== "undefined";
}
let dbPromise = null;
function openDb() {
  if (dbPromise) return dbPromise;
  const p2 = new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME$1, VERSION);
    req.onupgradeneeded = () => {
      const db2 = req.result;
      if (!db2.objectStoreNames.contains(STORE)) db2.createObjectStore(STORE, { keyPath: "id" });
      if (!db2.objectStoreNames.contains(META$1)) db2.createObjectStore(META$1, { keyPath: "k" });
    };
    req.onsuccess = () => {
      const db2 = req.result;
      db2.onclose = () => {
        if (dbPromise === p2) dbPromise = null;
      };
      db2.onversionchange = () => {
        db2.close();
        if (dbPromise === p2) dbPromise = null;
      };
      resolve(db2);
    };
    req.onerror = () => reject(req.error ?? new Error("IndexedDB 열기 실패"));
  });
  dbPromise = p2;
  p2.catch(() => {
    if (dbPromise === p2) dbPromise = null;
  });
  return p2;
}
function store(db2, mode) {
  return db2.transaction(STORE, mode).objectStore(STORE);
}
async function getTrackOrder() {
  if (!hasIDB()) return [];
  const db2 = await openDb();
  return new Promise((resolve) => {
    const req = db2.transaction(META$1, "readonly").objectStore(META$1).get(ORDER_KEY);
    req.onsuccess = () => {
      const rec = req.result;
      resolve(Array.isArray(rec?.ids) ? rec.ids.filter((x) => typeof x === "string") : []);
    };
    req.onerror = () => resolve([]);
  });
}
async function setTrackOrder(ids) {
  if (!hasIDB()) return;
  const db2 = await openDb();
  await new Promise((resolve, reject) => {
    const req = db2.transaction(META$1, "readwrite").objectStore(META$1).put({ k: ORDER_KEY, ids });
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}
async function getAllTracks() {
  if (!hasIDB()) return [];
  const db2 = await openDb();
  const [all, orderIds] = await Promise.all([
    new Promise((resolve, reject) => {
      const req = store(db2, "readonly").getAll();
      req.onsuccess = () => resolve(req.result ?? []);
      req.onerror = () => reject(req.error);
    }),
    getTrackOrder()
  ]);
  const rank = new Map(orderIds.map((id2, i) => [id2, i]));
  return all.sort((a, b) => {
    const ra2 = rank.has(a.id) ? rank.get(a.id) : Infinity;
    const rb2 = rank.has(b.id) ? rank.get(b.id) : Infinity;
    if (ra2 !== rb2) return ra2 - rb2;
    if (a.createdAt !== b.createdAt) return a.createdAt - b.createdAt;
    return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
  });
}
async function putTrack(t2) {
  if (!hasIDB()) return;
  const db2 = await openDb();
  await new Promise((resolve, reject) => {
    const req = store(db2, "readwrite").put(t2);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}
async function deleteTrack(id2) {
  if (!hasIDB()) return;
  const db2 = await openDb();
  await new Promise((resolve, reject) => {
    const req = store(db2, "readwrite").delete(id2);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}
async function replaceAllTracks(tracks) {
  if (!hasIDB()) return;
  const db2 = await openDb();
  await new Promise((resolve, reject) => {
    const tx = db2.transaction(STORE, "readwrite");
    const os = tx.objectStore(STORE);
    os.clear();
    for (const t2 of tracks) if (t2?.id) os.put(t2);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error);
  });
  await setTrackOrder(tracks.filter((t2) => t2?.id).map((t2) => t2.id));
}
const YT_ID = /^[A-Za-z0-9_-]{11}$/;
function parseYouTubeId(input) {
  const s = (input || "").trim();
  if (!s) return null;
  if (YT_ID.test(s)) return s;
  let url2;
  try {
    url2 = new URL(s);
  } catch {
    return null;
  }
  const host = url2.hostname.replace(/^www\./, "");
  if (host === "youtu.be") {
    const id2 = url2.pathname.slice(1).split("/")[0] ?? "";
    return YT_ID.test(id2) ? id2 : null;
  }
  if (host === "youtube.com" || host === "m.youtube.com" || host === "music.youtube.com") {
    const v2 = url2.searchParams.get("v");
    if (v2 && YT_ID.test(v2)) return v2;
    const m2 = url2.pathname.match(/^\/(?:embed|shorts|live|v)\/([A-Za-z0-9_-]{11})/);
    if (m2) return m2[1];
  }
  return null;
}
function visibleTracks(lib, roomId, keepIds) {
  return lib.filter((t2) => !t2.roomId || t2.roomId === roomId || keepIds?.has(t2.id));
}
const MAX_BGM_BYTES = 24 * 1024 * 1024;
function genId$4() {
  return globalThis.crypto?.randomUUID?.() ?? `b${Date.now()}_${Math.random().toString(36).slice(2)}`;
}
function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const r2 = new FileReader();
    r2.onload = () => resolve(String(r2.result));
    r2.onerror = () => reject(r2.error ?? new Error("파일 읽기 실패"));
    r2.readAsDataURL(file);
  });
}
function audioMimeFromName(name) {
  const ext = (name.split(".").pop() || "").toLowerCase();
  const map = {
    mp3: "audio/mpeg",
    m4a: "audio/mp4",
    aac: "audio/aac",
    ogg: "audio/ogg",
    oga: "audio/ogg",
    opus: "audio/ogg",
    wav: "audio/wav",
    flac: "audio/flac",
    weba: "audio/webm"
  };
  return map[ext] || "audio/mpeg";
}
function ensureAudioDataUrlMime(dataUrl, fileName) {
  if (!dataUrl.startsWith("data:")) return dataUrl;
  const comma = dataUrl.indexOf(",");
  if (comma < 0) return dataUrl;
  const meta = dataUrl.slice(5, comma);
  if (/^audio\//i.test(meta)) return dataUrl;
  const base64 = /;base64/i.test(meta) ? ";base64" : "";
  return "data:" + audioMimeFromName(fileName) + base64 + dataUrl.slice(comma);
}
const MAX_BGM_TRACKS = 5;
const DEFAULT_TRACK_VOLUME = 0.1;
const volumeSaveTimers = /* @__PURE__ */ new Map();
function persistTrackVolume(getLibrary, id2) {
  const prev = volumeSaveTimers.get(id2);
  if (prev) clearTimeout(prev);
  volumeSaveTimers.set(
    id2,
    setTimeout(() => {
      volumeSaveTimers.delete(id2);
      const track = getLibrary().find((t2) => t2.id === id2);
      if (track) void putTrack(track).catch(() => {
      });
    }, 400)
  );
}
const pendingTracks = /* @__PURE__ */ new Set();
const useBgmStore = create((set, get) => ({
  library: [],
  loaded: false,
  busy: false,
  tracks: [],
  syncToRoom: true,
  transport: null,
  progress: {},
  seekReq: null,
  ytError: null,
  sessionEpoch: 0,
  load: async () => {
    if (get().loaded) return;
    const library = (await getAllTracks()).filter((t2) => t2.kind === "file" || t2.kind === "youtube");
    set({ library, loaded: true });
  },
  addFiles: async (files, roomId) => {
    const list2 = Array.from(files);
    const errors = [];
    let added = 0;
    set({ busy: true });
    for (const file of list2) {
      try {
        const isAudio = file.type.startsWith("audio/") || /\.(mp3|m4a|aac|ogg|oga|opus|wav|flac|weba)$/i.test(file.name);
        if (!isAudio) {
          errors.push(`${file.name}: 오디오 파일이 아닙니다`);
          continue;
        }
        if (file.size > MAX_BGM_BYTES) {
          errors.push(`${file.name}: 너무 큽니다(최대 24MB · 동기화 한도).`);
          continue;
        }
        const src = ensureAudioDataUrlMime(await fileToDataUrl(file), file.name);
        const track = {
          id: genId$4(),
          title: file.name.replace(/\.[^.]+$/, "") || "음원",
          kind: "file",
          src,
          loop: true,
          size: file.size,
          ...roomId ? { roomId } : {},
          // 방별 목록 귀속(없으면 공용)
          createdAt: Date.now()
        };
        set((s) => ({ library: [...s.library, track] }));
        try {
          await putTrack(track);
        } catch (perr) {
          errors.push(`${file.name} 저장 실패: ${perr.message}`);
        }
        added++;
      } catch (e) {
        errors.push(`${file.name}: ${e.message}`);
      }
    }
    set({ busy: false });
    return { added, errors };
  },
  removeTrack: (id2) => {
    set((s) => ({ library: s.library.filter((t2) => t2.id !== id2) }));
    void deleteTrack(id2);
    if (get().tracks.some((t2) => t2.trackId === id2)) get().stopTrack(id2);
  },
  renameTrack: (id2, title2) => {
    const library = get().library.map((t2) => t2.id === id2 ? { ...t2, title: title2.trim() || t2.title } : t2);
    set({ library });
    const hit = library.find((t2) => t2.id === id2);
    if (hit) void putTrack(hit);
  },
  swapTracks: (aId, bId) => {
    const lib = get().library;
    const i = lib.findIndex((t2) => t2.id === aId);
    const j = lib.findIndex((t2) => t2.id === bId);
    if (i < 0 || j < 0 || i === j) return;
    const next = [...lib];
    [next[i], next[j]] = [next[j], next[i]];
    set({ library: next });
    void setTrackOrder(next.map((t2) => t2.id));
  },
  claimTrack: (id2, roomId) => {
    if (!roomId) return;
    const library = get().library.map((t2) => t2.id === id2 ? { ...t2, roomId } : t2);
    set({ library });
    const hit = library.find((t2) => t2.id === id2);
    if (hit) void putTrack(hit).catch(() => {
    });
  },
  addYouTube: (url2, title2, roomId) => {
    const id2 = parseYouTubeId(url2);
    if (!id2) return { ok: false, error: "유튜브 주소(또는 영상 id)를 인식할 수 없습니다." };
    const track = {
      id: genId$4(),
      title: (title2 || "").trim() || `유튜브 ${id2}`,
      kind: "youtube",
      src: id2,
      // youtube: 영상 id(서버는 문자열 패스스루 · egress 0 — 각 클라가 직접 스트리밍)
      loop: true,
      ...roomId ? { roomId } : {},
      // 방별 목록 귀속(없으면 공용)
      createdAt: Date.now()
    };
    set((s) => ({ library: [...s.library, track] }));
    void putTrack(track).catch((e) => console.error("[bgm] putTrack 실패", e));
    return { ok: true };
  },
  playTrack: (track) => {
    const { tracks, transport, syncToRoom } = get();
    const existing = tracks.find((t2) => t2.trackId === track.id);
    if (!existing && tracks.length >= MAX_BGM_TRACKS) return;
    const next = {
      trackId: track.id,
      kind: track.kind,
      src: track.src,
      title: track.title,
      loop: track.loop,
      playing: true,
      volume: existing?.volume ?? track.volume ?? DEFAULT_TRACK_VOLUME
      // 재생 전 미리 설정한 라이브러리 볼륨, 없으면 기본 10%
    };
    set({ tracks: existing ? tracks.map((t2) => t2.trackId === track.id ? next : t2) : [...tracks, next] });
    if (transport && syncToRoom) {
      pendingTracks.add(track.id);
      transport.set({ trackId: track.id, kind: track.kind, src: track.src, title: track.title, loop: track.loop, volume: next.volume });
    }
  },
  toggleTrackPlay: (trackId) => {
    const { tracks, transport, syncToRoom } = get();
    const t2 = tracks.find((x) => x.trackId === trackId);
    if (!t2) return;
    const playing = !t2.playing;
    set({ tracks: tracks.map((x) => x.trackId === trackId ? { ...x, playing } : x) });
    if (transport && syncToRoom) transport.control({ trackId, playing });
  },
  setTrackPlaying: (trackId, playing) => {
    const { tracks, transport, syncToRoom } = get();
    const t2 = tracks.find((x) => x.trackId === trackId);
    if (!t2 || t2.playing === playing) return;
    set({ tracks: tracks.map((x) => x.trackId === trackId ? { ...x, playing } : x) });
    if (transport && syncToRoom) transport.control({ trackId, playing });
  },
  setTrackLoop: (trackId, loop) => {
    const { tracks, transport, syncToRoom, library } = get();
    if (!tracks.some((t2) => t2.trackId === trackId)) return;
    set({ tracks: tracks.map((x) => x.trackId === trackId ? { ...x, loop } : x) });
    const lib = library.find((x) => x.id === trackId);
    if (lib && lib.loop !== loop) {
      const next = { ...lib, loop };
      set({ library: library.map((x) => x.id === trackId ? next : x) });
      void putTrack(next).catch(() => {
      });
    }
    if (transport && syncToRoom) transport.control({ trackId, loop });
  },
  setTrackVolume: (trackId, volume) => {
    const v2 = Math.max(0, Math.min(1, volume));
    const { tracks, transport, syncToRoom } = get();
    if (!tracks.some((t2) => t2.trackId === trackId)) return;
    set({ tracks: tracks.map((x) => x.trackId === trackId ? { ...x, volume: v2 } : x) });
    if (transport && syncToRoom) transport.control({ trackId, volume: v2 });
  },
  setLibraryVolume: (id2, volume) => {
    const v2 = Math.max(0, Math.min(1, volume));
    set((s) => ({ library: s.library.map((t2) => t2.id === id2 ? { ...t2, volume: v2 } : t2) }));
    if (get().tracks.some((t2) => t2.trackId === id2)) get().setTrackVolume(id2, v2);
    persistTrackVolume(() => get().library, id2);
  },
  stopTrack: (trackId) => {
    pendingTracks.delete(trackId);
    set((s) => ({ tracks: s.tracks.filter((t2) => t2.trackId !== trackId) }));
    const { transport, syncToRoom } = get();
    if (transport && syncToRoom) transport.clear(trackId);
  },
  stopAll: () => {
    pendingTracks.clear();
    set({ tracks: [] });
    const { transport, syncToRoom } = get();
    if (transport && syncToRoom) transport.clear();
  },
  setSyncToRoom: (v2) => {
    const { transport, syncToRoom } = get();
    set({ syncToRoom: v2 });
    if (v2 && !syncToRoom && transport) {
      for (const t2 of get().tracks) pendingTracks.add(t2.trackId);
      transport.replace(get().tracks);
    }
  },
  setProgress: (trackId, p2) => set((s) => ({ progress: { ...s.progress, [trackId]: p2 } })),
  requestSeek: (trackId, position) => {
    const { tracks, transport, syncToRoom, seekReq, progress } = get();
    if (!tracks.some((t2) => t2.trackId === trackId)) return;
    const pos = Math.max(0, position);
    set({
      seekReq: { trackId, position: pos, seq: (seekReq?.seq ?? 0) + 1 },
      // 엔진이 로컬 오디오를 즉시 이동
      // 낙관 표시 — 바를 즉시 목표 위치로(다음 timeupdate 가 정확값으로 보정).
      progress: { ...progress, [trackId]: { position: pos, duration: progress[trackId]?.duration ?? 0 } }
    });
    if (transport && syncToRoom) transport.seek({ trackId, position: pos });
  },
  applySeek: ({ trackId, position }) => {
    const { seekReq, progress } = get();
    const pos = Math.max(0, position);
    set({
      seekReq: { trackId, position: pos, seq: (seekReq?.seq ?? 0) + 1 },
      progress: { ...progress, [trackId]: { position: pos, duration: progress[trackId]?.duration ?? 0 } }
    });
  },
  applyBundle: (tracks) => {
    const list2 = (Array.isArray(tracks) ? tracks : []).filter((t2) => t2.kind === "file" || t2.kind === "youtube");
    const localById = new Map(get().tracks.map((t2) => [t2.trackId, t2]));
    const merged = list2.map((t2) => {
      const local = localById.get(t2.trackId);
      return local && local.src.startsWith("data:") && typeof t2.src === "string" && t2.src.startsWith("asset:") ? { ...t2, src: local.src } : t2;
    });
    set({ tracks: merged });
    const { transport, syncToRoom } = get();
    if (transport && syncToRoom) {
      for (const t2 of merged) pendingTracks.add(t2.trackId);
      transport.replace(list2);
    }
  },
  setTransport: (transport) => set({ transport }),
  // 서버 수신: tracks 를 서버 권위로 반영(GM 자기 에코 포함 · 멱등). 사라진 트랙의 진행값은 정리.
  // 단, 아직 서버 echo 로 확인 안 된 GM 로컬 트랙(pendingTracks · 업로드 진행 중)은 보존 — 통째 교체로 지우지 않는다.
  applyState: (tracks) => set((s) => {
    const list2 = (Array.isArray(tracks) ? tracks : []).filter((t2) => t2.kind === "file" || t2.kind === "youtube");
    const localById = new Map(s.tracks.map((t2) => [t2.trackId, t2]));
    const list22 = list2.map((t2) => {
      const local = localById.get(t2.trackId);
      return local && local.src.startsWith("data:") && typeof t2.src === "string" && t2.src.startsWith("asset:") ? { ...t2, src: local.src } : t2;
    });
    const ids = new Set(list22.map((t2) => t2.trackId));
    for (const id2 of ids) pendingTracks.delete(id2);
    const keptPending = s.tracks.filter((t2) => !ids.has(t2.trackId) && pendingTracks.has(t2.trackId));
    const merged = keptPending.length ? [...list22, ...keptPending] : list22;
    const keepIds = new Set(merged.map((t2) => t2.trackId));
    const progress = Object.fromEntries(Object.entries(s.progress).filter(([id2]) => keepIds.has(id2)));
    return { tracks: merged, progress };
  }),
  applyControl: ({ trackId, playing, loop, volume }) => set((st) => ({ tracks: st.tracks.map((t2) => t2.trackId === trackId ? { ...t2, playing, loop, volume } : t2) })),
  setYtError: (ytError) => set({ ytError }),
  beginSession: () => set((s) => ({ sessionEpoch: s.sessionEpoch + 1 })),
  reset: () => {
    pendingTracks.clear();
    set({ tracks: [], transport: null, syncToRoom: true, progress: {}, seekReq: null, ytError: null, sessionEpoch: 0 });
  }
}));
function genId$3() {
  return globalThis.crypto?.randomUUID?.() ?? `h${Date.now()}_${Math.random().toString(36).slice(2)}`;
}
function reqToHandout(req, prev) {
  const now = Date.now();
  const scope = req.scope === "all" || req.scope === "targeted" ? req.scope : "private";
  return {
    id: prev?.id ?? (req.id || genId$3()),
    title: req.title ?? "",
    body: req.body ?? "",
    image: req.image,
    imageAlign: req.imageAlign,
    // 빈 문자열은 폴더 해제, 키 자체가 없으면 기존 폴더 유지. 정렬 키는 요청과 무관(reorder 전용).
    folder: typeof req.folder === "string" ? req.folder.trim().slice(0, 60) || void 0 : prev?.folder,
    sortKey: prev?.sortKey,
    tags: req.tags ?? [],
    scope,
    targets: scope === "targeted" ? req.targets ?? [] : [],
    createdAt: prev?.createdAt ?? now,
    updatedAt: now
  };
}
function byOrder(a, b) {
  const ka2 = a.sortKey ?? a.createdAt;
  const kb2 = b.sortKey ?? b.createdAt;
  return ka2 - kb2 || a.createdAt - b.createdAt || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
}
const useHandoutStore = create((set, get) => ({
  handouts: [],
  selectedId: null,
  presentedIds: [],
  transport: null,
  setTransport: (transport) => set({ transport }),
  applySnapshot: (list2) => set({ handouts: [...list2].sort(byOrder) }),
  upsertLocal: (h) => set((s) => {
    const next = s.handouts.filter((x) => x.id !== h.id);
    next.push(h);
    next.sort(byOrder);
    return { handouts: next };
  }),
  removeLocal: (id2) => set((s) => ({
    handouts: s.handouts.filter((h) => h.id !== id2),
    selectedId: s.selectedId === id2 ? null : s.selectedId,
    presentedIds: s.presentedIds.filter((p2) => p2 !== id2)
  })),
  select: (selectedId) => set({ selectedId }),
  // 이미 떠 있으면 빼고 맨 뒤(최상단)로 다시 넣어 재-focus 시 앞으로 온다.
  present: (id2) => set((s) => ({ presentedIds: [...s.presentedIds.filter((p2) => p2 !== id2), id2] })),
  dismiss: (id2) => set((s) => ({ presentedIds: s.presentedIds.filter((p2) => p2 !== id2) })),
  dismissAll: () => set({ presentedIds: [] }),
  reset: () => set({ handouts: [], selectedId: null, presentedIds: [] }),
  save: (req) => {
    const { transport } = get();
    if (transport) {
      transport.upsert(req);
      return;
    }
    const prev = req.id ? get().handouts.find((h) => h.id === req.id) : void 0;
    get().upsertLocal(reqToHandout(req, prev));
  },
  remove: (id2) => {
    const { transport } = get();
    if (transport) transport.remove(id2);
    else get().removeLocal(id2);
  },
  focus: (id2) => {
    get().transport?.focus(id2);
  },
  reorder: (id2, beforeId) => {
    const { transport } = get();
    if (transport) {
      transport.reorder(id2, beforeId);
      return;
    }
    set((s) => {
      const target = s.handouts.find((h) => h.id === id2);
      if (!target || beforeId === id2) return {};
      const rest = s.handouts.filter((h) => h.id !== id2);
      const at = beforeId ? rest.findIndex((h) => h.id === beforeId) : -1;
      rest.splice(at === -1 ? rest.length : at, 0, target);
      return { handouts: rest.map((h, i) => ({ ...h, sortKey: i })) };
    });
  }
}));
function genId$2() {
  return globalThis.crypto?.randomUUID?.() ?? `d${Date.now()}_${Math.random().toString(36).slice(2)}`;
}
function blankDeckCard(name = "") {
  return { id: genId$2(), name };
}
function countDeckCards(cards) {
  return cards.reduce((n2, c) => n2 + Math.max(1, c.count ?? 1), 0);
}
const useDeckStore = create((set, get) => ({
  decks: [],
  editingId: null,
  transport: null,
  setTransport: (t2) => set({ transport: t2 }),
  applySnapshot: (list2) => set({ decks: list2.slice() }),
  upsertLocal: (d) => set((s) => {
    const i = s.decks.findIndex((x) => x.id === d.id);
    if (i < 0) return { decks: [...s.decks, d] };
    const decks = s.decks.slice();
    decks[i] = d;
    return { decks };
  }),
  hydrateLocal: (d) => set((s) => {
    const i = s.decks.findIndex((x) => x.id === d.id);
    if (i < 0) return {};
    const decks = s.decks.slice();
    decks[i] = { ...decks[i], cards: d.cards };
    return { decks };
  }),
  removeLocal: (id2) => set((s) => ({ decks: s.decks.filter((d) => d.id !== id2), editingId: s.editingId === id2 ? null : s.editingId })),
  edit: (id2) => set({ editingId: id2 }),
  reset: () => set({ decks: [], editingId: null }),
  save: (req) => {
    get().transport?.upsert(req);
  },
  remove: (id2) => get().transport?.remove(id2),
  shuffle: (id2) => get().transport?.shuffle(id2),
  draw: (id2, count = 1, secret = false) => get().transport?.draw(id2, count, secret)
}));
function charPoolKey(playerId, charId) {
  return playerId && charId ? playerId.length + ":" + playerId + charId : "";
}
function charOfToken(token, roster, pool) {
  const pid = token.charPlayerId;
  if (!pid) return void 0;
  const live = roster[pid];
  if (!token.charId) return live;
  if (live && live.charId === token.charId) return live;
  return pool[charPoolKey(pid, token.charId)];
}
const GLOBAL_MAP_ID = "__global__";
const MAX_TOKEN_CELLS = 512;
const DEFAULT_GRID = { size: 64, visible: true };
const DEFAULT_BACKDROP_BLUR = 6;
const liveDragIds = /* @__PURE__ */ new Set();
function markLiveDrag(id2, on2) {
  if (on2) liveDragIds.add(id2);
  else liveDragIds.delete(id2);
}
function isLiveDragging(id2) {
  return liveDragIds.has(id2);
}
function clearAllLiveDrag() {
  liveDragIds.clear();
}
function genId$1() {
  return globalThis.crypto?.randomUUID?.() ?? `m${Date.now()}_${Math.random().toString(36).slice(2)}`;
}
function inheritGlobalMapIds(get, set, baseId, newId2) {
  const cur = get().globalTokens;
  if (!cur.some((t2) => t2.mapIds?.includes(baseId))) return;
  set({
    globalTokens: cur.map((t2) => t2.mapIds?.includes(baseId) ? { ...t2, mapIds: [...t2.mapIds, newId2] } : t2)
  });
}
function makeLocalMap(name) {
  return {
    id: genId$1(),
    name,
    background: null,
    grid: { ...DEFAULT_GRID },
    tokens: [],
    drawings: [],
    texts: []
  };
}
function doomedImportTags(maps, deleteIds) {
  const del = new Set(deleteIds);
  const doomed = /* @__PURE__ */ new Set();
  for (const id2 of deleteIds) {
    const tag = maps[id2]?.importId;
    if (tag) doomed.add(tag);
  }
  if (doomed.size) {
    for (const m2 of Object.values(maps)) if (!del.has(m2.id) && m2.importId) doomed.delete(m2.importId);
  }
  return doomed;
}
function canControlToken(token, self2) {
  if (!self2) return false;
  if (self2.role === "GM") return true;
  return token.charPlayerId === self2.playerId || !!token.allowedPlayers?.includes(self2.playerId) || token.ownerPlayerId === self2.playerId;
}
function canEditText(text, self2) {
  if (!self2) return false;
  if (self2.role === "GM") return true;
  return text.playerId === self2.playerId;
}
function canEraseStroke(stroke, self2) {
  if (!self2) return false;
  if (self2.role === "GM") return true;
  return stroke.playerId === self2.playerId;
}
function tokenVisibility(t2) {
  const v2 = t2.visibility;
  if (v2 === "owner" || v2 === "private" || v2 === "others" || v2 === "all") return v2;
  return t2.hidden ? "private" : "all";
}
function canSeeToken(t2, viewer) {
  if (!viewer) return true;
  const v2 = tokenVisibility(t2);
  if (v2 === "all") return true;
  if (viewer.role === "GM") return true;
  if (v2 === "private") return false;
  if (v2 === "owner") return t2.charPlayerId === viewer.playerId;
  return t2.charPlayerId !== viewer.playerId;
}
function withToken(tokens, t2) {
  const i = tokens.findIndex((x) => x.id === t2.id);
  if (i < 0) return [...tokens, t2];
  const next = tokens.slice();
  next[i] = t2;
  return next;
}
function withStroke(drawings, s) {
  const i = drawings.findIndex((x) => x.id === s.id);
  if (i < 0) return [...drawings, s];
  const next = drawings.slice();
  next[i] = s;
  return next;
}
function withText(texts, t2) {
  const i = texts.findIndex((x) => x.id === t2.id);
  if (i < 0) return [...texts, t2];
  const next = texts.slice();
  next[i] = t2;
  return next;
}
const LAYER_ORDER = { behind: -1, bg: 0, token: 1, standing: 2 };
const REORDER_BANDS = ["standing", "token", "bg", "behind"];
function topZ(tokens, layer) {
  let max2 = 0;
  for (const t2 of tokens) if ((t2.layer ?? "token") === layer && (t2.z ?? 0) > max2) max2 = t2.z ?? 0;
  return max2;
}
function sceneStack(globalTokens, mapTokens, mapId) {
  const rows = [
    // 표시 맵이 지정된 통합 레이어는 그 맵에서만 그려진다 — 안 보이는 것이 줄에 끼면 순번을 먹는다.
    ...globalTokens.filter((t2) => !t2.mapIds || t2.mapIds.includes(mapId)).map((token, i) => ({ token, mapId: GLOBAL_MAP_ID, seq: i })),
    ...mapTokens.map((token, i) => ({ token, mapId, seq: globalTokens.length + i }))
  ];
  rows.sort((a, b) => {
    const d = LAYER_ORDER[a.token.layer ?? "token"] - LAYER_ORDER[b.token.layer ?? "token"];
    if (d !== 0) return d;
    const dz = (a.token.z ?? 0) - (b.token.z ?? 0);
    return dz !== 0 ? dz : a.seq - b.seq;
  });
  return rows.map(({ token, mapId: m2 }) => ({ token, mapId: m2 }));
}
function sameKind(a, b) {
  return a === "token" === (b === "token");
}
function renumberInto(rows, patch, layerOf, zOf, pinned) {
  const byBand = /* @__PURE__ */ new Map();
  for (const row2 of rows) {
    const band = layerOf(row2.token);
    const list2 = byBand.get(band);
    if (list2) list2.push(row2);
    else byBand.set(band, [row2]);
  }
  for (const list2 of byBand.values()) {
    let i = 0;
    while (i < list2.length) {
      if (pinned !== void 0 && list2[i].mapId === pinned) {
        i++;
        continue;
      }
      let j = i;
      while (j < list2.length && !(pinned !== void 0 && list2[j].mapId === pinned)) j++;
      const lo = i > 0 ? zOf(list2[i - 1].token) : void 0;
      const hi2 = j < list2.length ? zOf(list2[j].token) : void 0;
      const n2 = j - i;
      const from = lo ?? (hi2 !== void 0 ? hi2 - (n2 + 1) : 0);
      const to = hi2 ?? from + (n2 + 1);
      const step = to > from ? (to - from) / (n2 + 1) : 1;
      for (let k2 = 0; k2 < n2; k2++) {
        const t2 = list2[i + k2].token;
        const z2 = from + step * (k2 + 1);
        if (zOf(t2) !== z2) patch.set(t2.id, { ...patch.get(t2.id), z: z2 });
      }
      i = j;
    }
  }
}
function planReorder(stack, id2, req) {
  const patch = /* @__PURE__ */ new Map();
  const line = stack.map((r2) => r2.token);
  const t2 = line.find((x) => x.id === id2);
  if (!t2) return patch;
  const layerOf = (x) => patch.get(x.id)?.layer ?? x.layer ?? "token";
  const zOf = (x) => patch.get(x.id)?.z ?? x.z ?? 0;
  const curLayer = t2.layer ?? "token";
  const collOf = (x) => stack.find((r2) => r2.token === x)?.mapId ?? "";
  const sameSide = (a, b) => a === "behind" === (b === "behind");
  const mine = collOf(t2);
  const pinned = mine === GLOBAL_MAP_ID ? stack.find((r2) => r2.mapId !== GLOBAL_MAP_ID)?.mapId : GLOBAL_MAP_ID;
  const rowsOf = (l2) => l2.map((token) => ({ token, mapId: collOf(token) }));
  if (req.layer && req.layer !== curLayer) {
    const peers = line.filter((x) => collOf(x) === mine && (x.layer ?? "token") === req.layer);
    patch.set(id2, { layer: req.layer, z: (peers.length ? Math.max(...peers.map((x) => x.z ?? 0)) : 0) + 1 });
    return patch;
  }
  if (req.op === "moveTo") {
    const target = req.targetId ? line.find((x) => x.id === req.targetId) : void 0;
    if (!target || target === t2) return patch;
    const from = line.indexOf(t2);
    let at = line.indexOf(target);
    if (from < 0 || at < 0) return patch;
    if (req.side === "front") at += 1;
    const moved = line.slice();
    moved.splice(from, 1);
    if (from < at) at -= 1;
    moved.splice(at, 0, t2);
    const tl2 = target.layer ?? "token";
    const idx = moved.indexOf(t2);
    const lastChar = moved.reduce((acc, x, i) => x !== t2 && (x.layer ?? "token") === "token" ? i : acc, -1);
    const band = curLayer === "token" ? "token" : tl2 === "behind" ? "behind" : lastChar < 0 ? sameKind(tl2, curLayer) ? tl2 : curLayer : idx > lastChar ? "standing" : "bg";
    if (band !== curLayer) patch.set(id2, { layer: band });
    renumberInto(rowsOf(moved), patch, layerOf, zOf, pinned);
    return patch;
  }
  if (!req.op) return patch;
  const myz = t2.z ?? 0;
  const sibs = line.filter((x) => (x.layer ?? "token") === curLayer);
  const nextBand = (dir) => {
    for (let i = REORDER_BANDS.indexOf(curLayer) + dir; i >= 0 && i < REORDER_BANDS.length; i += dir) {
      if (sameKind(REORDER_BANDS[i], curLayer)) return REORDER_BANDS[i];
    }
    return void 0;
  };
  if (req.op === "front" || req.op === "back") {
    const side = line.filter((x) => x !== t2 && sameSide(x.layer ?? "token", curLayer));
    const band = curLayer === "token" ? "token" : curLayer === "behind" ? "behind" : req.op === "front" && side.some((x) => !sameKind(x.layer ?? "token", curLayer) || (x.layer ?? "token") === "standing") ? "standing" : "bg";
    const peers = side.filter((x) => (x.layer ?? "token") === band).map((x) => x.z ?? 0);
    const edge = peers.length ? req.op === "front" ? Math.max(...peers) : Math.min(...peers) : 0;
    const z2 = req.op === "front" ? edge + 1 : edge - 1;
    if (curLayer !== band || t2.z !== z2) patch.set(id2, { layer: band, z: z2 });
  } else if (req.op === "forward") {
    const next = sibs.filter((x) => (x.z ?? 0) > myz).sort((a, b) => (a.z ?? 0) - (b.z ?? 0))[0];
    if (next) {
      patch.set(id2, { z: next.z ?? 0 });
      patch.set(next.id, { z: myz });
    } else {
      const up = nextBand(-1);
      if (up) {
        const ups = line.filter((x) => (x.layer ?? "token") === up);
        patch.set(id2, { layer: up, z: (ups.length ? Math.min(...ups.map((x) => x.z ?? 0)) : 0) - 1 });
      }
    }
  } else if (req.op === "backward") {
    const prev = sibs.filter((x) => (x.z ?? 0) < myz).sort((a, b) => (b.z ?? 0) - (a.z ?? 0))[0];
    if (prev) {
      patch.set(id2, { z: prev.z ?? 0 });
      patch.set(prev.id, { z: myz });
    } else {
      const down = nextBand(1);
      if (down) {
        const downs = line.filter((x) => (x.layer ?? "token") === down);
        patch.set(id2, { layer: down, z: (downs.length ? Math.max(...downs.map((x) => x.z ?? 0)) : 0) + 1 });
      }
    }
  }
  return patch;
}
function applyPatch(tokens, patch) {
  if (!patch.size || !tokens.some((t2) => patch.has(t2.id))) return tokens;
  return tokens.map((t2) => {
    const p2 = patch.get(t2.id);
    return p2 ? { ...t2, ...p2 } : t2;
  });
}
function ownerMapId(s, id2) {
  return s.globalTokens.some((t2) => t2.id === id2) ? GLOBAL_MAP_ID : s.activeMapId;
}
const initialMap = makeLocalMap("맵 1");
const useMapStore = create((set, get) => ({
  maps: { [initialMap.id]: initialMap },
  activeMapId: initialMap.id,
  globalTokens: [],
  snap: true,
  tool: "select",
  selectedId: null,
  selectedIds: [],
  resizingId: null,
  pings: [],
  fitNonce: 0,
  focusReq: null,
  transport: null,
  clipboard: null,
  saveSlots: [],
  setTransport: (transport) => set({ transport }),
  setSaveSlots: (saveSlots) => set({ saveSlots }),
  saveSlot: (name) => get().transport?.saveSlot(name),
  loadSlot: (slotId) => get().transport?.loadSlot(slotId),
  deleteSlot: (slotId) => get().transport?.deleteSlot(slotId),
  // 접속(스냅샷) 시 서버가 기억하는 활성 맵으로 — 나갔다 들어와도 마지막 전환 맵이 유지된다.
  // 그 맵이 삭제됐거나 없으면 첫 번째 맵 폴백.
  applySnapshot: (maps, activeMapId, globalTokens) => set({
    maps: Object.fromEntries(maps.map((m2) => [m2.id, m2])),
    activeMapId: (activeMapId && maps.some((m2) => m2.id === activeMapId) ? activeMapId : maps[0]?.id) || "",
    globalTokens: globalTokens ?? [],
    selectedId: null,
    selectedIds: [],
    resizingId: null,
    pings: []
  }),
  addMapLocal: (map) => set((s) => ({ maps: { ...s.maps, [map.id]: map } })),
  removeMapLocal: (mapId) => set((s) => {
    if (!s.maps[mapId]) return {};
    const maps = { ...s.maps };
    delete maps[mapId];
    const activeMapId = s.activeMapId === mapId ? Object.keys(maps)[0] ?? "" : s.activeMapId;
    return { maps, activeMapId };
  }),
  renameMapLocal: (mapId, name) => set((s) => {
    const m2 = s.maps[mapId];
    return m2 ? { maps: { ...s.maps, [mapId]: { ...m2, name } } } : {};
  }),
  setActiveLocal: (activeMapId) => set(
    (s) => s.maps[activeMapId] ? { activeMapId, selectedId: null, selectedIds: [], resizingId: null } : {}
  ),
  upsertTokenLocal: (mapId, t2) => set((s) => {
    if (mapId === GLOBAL_MAP_ID) return { globalTokens: withToken(s.globalTokens, t2) };
    const m2 = s.maps[mapId];
    return m2 ? { maps: { ...s.maps, [mapId]: { ...m2, tokens: withToken(m2.tokens, t2) } } } : {};
  }),
  moveTokenLocal: (mapId, id2, x, y2) => set((s) => {
    if (mapId === GLOBAL_MAP_ID)
      return { globalTokens: s.globalTokens.map((t2) => t2.id === id2 ? { ...t2, x, y: y2 } : t2) };
    const m2 = s.maps[mapId];
    if (!m2) return {};
    const tokens = m2.tokens.map((t2) => t2.id === id2 ? { ...t2, x, y: y2 } : t2);
    return { maps: { ...s.maps, [mapId]: { ...m2, tokens } } };
  }),
  rotateTokenLocal: (mapId, id2, rotation) => set((s) => {
    if (mapId === GLOBAL_MAP_ID)
      return { globalTokens: s.globalTokens.map((t2) => t2.id === id2 ? { ...t2, rotation } : t2) };
    const m2 = s.maps[mapId];
    if (!m2) return {};
    const tokens = m2.tokens.map((t2) => t2.id === id2 ? { ...t2, rotation } : t2);
    return { maps: { ...s.maps, [mapId]: { ...m2, tokens } } };
  }),
  resizeTokenLocal: (mapId, id2, size) => set((s) => {
    if (mapId === GLOBAL_MAP_ID)
      return { globalTokens: s.globalTokens.map((t2) => t2.id === id2 ? { ...t2, size } : t2) };
    const m2 = s.maps[mapId];
    if (!m2) return {};
    const tokens = m2.tokens.map((t2) => t2.id === id2 ? { ...t2, size } : t2);
    return { maps: { ...s.maps, [mapId]: { ...m2, tokens } } };
  }),
  setTokenImageIndexLocal: (mapId, id2, index2) => set((s) => {
    if (mapId === GLOBAL_MAP_ID)
      return { globalTokens: s.globalTokens.map((t2) => t2.id === id2 ? { ...t2, currentIndex: index2 } : t2) };
    const m2 = s.maps[mapId];
    if (!m2) return {};
    const tokens = m2.tokens.map((t2) => t2.id === id2 ? { ...t2, currentIndex: index2 } : t2);
    return { maps: { ...s.maps, [mapId]: { ...m2, tokens } } };
  }),
  removeTokenLocal: (mapId, id2) => set((s) => {
    const coll = mapId === GLOBAL_MAP_ID ? s.globalTokens : s.maps[mapId]?.tokens;
    if (!coll?.some((t2) => t2.id === id2)) return {};
    const selectedIds = s.selectedIds.filter((x) => x !== id2);
    const selectedId = s.selectedId === id2 ? selectedIds[selectedIds.length - 1] ?? null : s.selectedId;
    if (mapId === GLOBAL_MAP_ID)
      return { globalTokens: s.globalTokens.filter((t2) => t2.id !== id2), selectedId, selectedIds };
    const m2 = s.maps[mapId];
    if (!m2) return {};
    return {
      maps: { ...s.maps, [mapId]: { ...m2, tokens: m2.tokens.filter((t2) => t2.id !== id2) } },
      selectedId,
      selectedIds
    };
  }),
  reorderTokenLocal: (mapId, id2, req) => set((s) => {
    const sceneId = req.sceneMapId ?? (mapId === GLOBAL_MAP_ID ? s.activeMapId : mapId);
    const scene = s.maps[sceneId];
    const patch = planReorder(sceneStack(s.globalTokens, scene?.tokens ?? [], sceneId), id2, req);
    if (!patch.size) return {};
    const globalTokens = applyPatch(s.globalTokens, patch);
    const tokens = scene ? applyPatch(scene.tokens, patch) : [];
    return {
      ...globalTokens === s.globalTokens ? {} : { globalTokens },
      ...scene && tokens !== scene.tokens ? { maps: { ...s.maps, [sceneId]: { ...scene, tokens } } } : {}
    };
  }),
  setBackgroundLocal: (mapId, background) => set((s) => {
    const m2 = s.maps[mapId];
    return m2 ? { maps: { ...s.maps, [mapId]: { ...m2, background } } } : {};
  }),
  setBackdropLocal: (mapId, backdrop) => set((s) => {
    const m2 = s.maps[mapId];
    return m2 ? { maps: { ...s.maps, [mapId]: { ...m2, backdrop: backdrop || void 0 } } } : {};
  }),
  setVnBackgroundLocal: (mapId, image, blur) => set((s) => {
    const m2 = s.maps[mapId];
    if (!m2) return {};
    const nextBlur = blur === void 0 ? m2.vnBackgroundBlur : blur || void 0;
    return { maps: { ...s.maps, [mapId]: { ...m2, vnBackground: image || void 0, vnBackgroundBlur: nextBlur } } };
  }),
  setVnBgBlurLocal: (mapId, blur) => set((s) => {
    const m2 = s.maps[mapId];
    return m2 ? { maps: { ...s.maps, [mapId]: { ...m2, vnBackgroundBlur: blur || void 0 } } } : {};
  }),
  setVnLayersLocal: (mapId, layers) => set((s) => {
    const m2 = s.maps[mapId];
    return m2 ? { maps: { ...s.maps, [mapId]: { ...m2, vnLayers: layers.length ? layers : void 0 } } } : {};
  }),
  setBgColorLocal: (mapId, color) => set((s) => {
    const m2 = s.maps[mapId];
    return m2 ? { maps: { ...s.maps, [mapId]: { ...m2, bgColor: color || void 0 } } } : {};
  }),
  setGridLocal: (mapId, grid) => set((s) => {
    const m2 = s.maps[mapId];
    return m2 ? { maps: { ...s.maps, [mapId]: { ...m2, grid } } } : {};
  }),
  setMapMetaLocal: (mapId, meta) => set((s) => {
    const m2 = s.maps[mapId];
    if (!m2) return {};
    return {
      maps: {
        ...s.maps,
        [mapId]: {
          ...m2,
          crossfade: meta.crossfade || void 0
        }
      }
    };
  }),
  setMapLayerVisLocal: (mapId, hidden) => set((s) => {
    const m2 = s.maps[mapId];
    if (!m2) return {};
    return {
      maps: { ...s.maps, [mapId]: { ...m2, hiddenLayers: hidden.length ? hidden : void 0 } }
    };
  }),
  setMapBgmLocal: (mapId, bgm) => set((s) => {
    const m2 = s.maps[mapId];
    if (!m2) return {};
    return { maps: { ...s.maps, [mapId]: { ...m2, bgm: bgm ?? void 0 } } };
  }),
  addStrokeLocal: (mapId, stroke) => set((s) => {
    const m2 = s.maps[mapId];
    return m2 ? { maps: { ...s.maps, [mapId]: { ...m2, drawings: withStroke(m2.drawings, stroke) } } } : {};
  }),
  removeStrokeLocal: (mapId, strokeId) => set((s) => {
    const m2 = s.maps[mapId];
    if (!m2) return {};
    return { maps: { ...s.maps, [mapId]: { ...m2, drawings: m2.drawings.filter((x) => x.id !== strokeId) } } };
  }),
  clearStrokesLocal: (mapId) => set((s) => {
    const m2 = s.maps[mapId];
    return m2 && m2.drawings.length ? { maps: { ...s.maps, [mapId]: { ...m2, drawings: [] } } } : {};
  }),
  upsertTextLocal: (mapId, text) => set((s) => {
    const m2 = s.maps[mapId];
    return m2 ? { maps: { ...s.maps, [mapId]: { ...m2, texts: withText(m2.texts ?? [], text) } } } : {};
  }),
  moveTextLocal: (mapId, id2, x, y2) => set((s) => {
    const m2 = s.maps[mapId];
    if (!m2) return {};
    const texts = (m2.texts ?? []).map((t2) => t2.id === id2 ? { ...t2, x, y: y2 } : t2);
    return { maps: { ...s.maps, [mapId]: { ...m2, texts } } };
  }),
  removeTextLocal: (mapId, id2) => set((s) => {
    const m2 = s.maps[mapId];
    if (!m2) return {};
    return { maps: { ...s.maps, [mapId]: { ...m2, texts: (m2.texts ?? []).filter((t2) => t2.id !== id2) } } };
  }),
  clearTextsLocal: (mapId) => set((s) => {
    const m2 = s.maps[mapId];
    return m2 && (m2.texts ?? []).length ? { maps: { ...s.maps, [mapId]: { ...m2, texts: [] } } } : {};
  }),
  addPing: (p2) => set((s) => ({ pings: [...s.pings, { ...p2, id: genId$1() }] })),
  removePing: (id2) => set((s) => ({ pings: s.pings.filter((p2) => p2.id !== id2) })),
  // 다른 토큰을 선택하거나(또는 빈 곳으로 선택 해제) 하면 크기조정 모드 자동 해제 — 같은 토큰이면 유지.
  select: (selectedId) => set((s) => ({
    selectedId,
    selectedIds: selectedId ? [selectedId] : [],
    resizingId: selectedId && selectedId === s.resizingId ? s.resizingId : null
  })),
  toggleSelect: (id2) => set((s) => {
    const has = s.selectedIds.includes(id2);
    const selectedIds = has ? s.selectedIds.filter((x) => x !== id2) : [...s.selectedIds, id2];
    const selectedId = has ? selectedIds[selectedIds.length - 1] ?? null : id2;
    return { selectedIds, selectedId, resizingId: null };
  }),
  selectMany: (ids) => set(() => {
    const selectedIds = [...new Set(ids)];
    return { selectedIds, selectedId: selectedIds[selectedIds.length - 1] ?? null, resizingId: null };
  }),
  setResizing: (resizingId) => set({ resizingId }),
  setSnap: (snap2) => set({ snap: snap2 }),
  setTool: (tool) => set({ tool }),
  fitView: () => set((s) => ({ fitNonce: s.fitNonce + 1 })),
  focusToken: (id2) => set((s) => ({ focusReq: { id: id2, nonce: (s.focusReq?.nonce ?? 0) + 1 } })),
  setLayersHidden: (layers, hidden) => {
    const s = get();
    const mapId = s.activeMapId;
    const cur = s.maps[mapId]?.hiddenLayers ?? [];
    const next = hidden ? [.../* @__PURE__ */ new Set([...cur, ...layers])] : cur.filter((l2) => !layers.includes(l2));
    s.setMapLayerVisLocal(mapId, next);
    s.transport?.setLayerVis(mapId, next);
  },
  reset: () => {
    clearAllLiveDrag();
    const m2 = makeLocalMap("맵 1");
    set({
      maps: { [m2.id]: m2 },
      activeMapId: m2.id,
      globalTokens: [],
      tool: "select",
      selectedId: null,
      selectedIds: [],
      pings: [],
      saveSlots: []
    });
  },
  place: (req, targetMapId) => {
    const { transport, activeMapId, globalTokens } = get();
    const mapId = targetMapId ?? (req.id && globalTokens.some((t2) => t2.id === req.id) ? GLOBAL_MAP_ID : activeMapId);
    const full = { ...req, mapId };
    if (transport) {
      transport.upsert(full);
      return;
    }
    const coll = mapId === GLOBAL_MAP_ID ? get().globalTokens : get().maps[mapId]?.tokens ?? [];
    const prev = req.id ? coll.find((t2) => t2.id === req.id) : void 0;
    const layer = req.layer ?? prev?.layer ?? "token";
    const z2 = prev && (prev.layer ?? "token") === layer ? prev.z ?? 0 : topZ(coll, layer) + 1;
    get().upsertTokenLocal(mapId, {
      id: prev?.id ?? (req.id || genId$1()),
      x: typeof req.x === "number" ? req.x : prev?.x ?? 0,
      y: typeof req.y === "number" ? req.y : prev?.y ?? 0,
      size: typeof req.size === "number" && req.size > 0 ? req.size : prev?.size ?? 1,
      // 비정방 스트레치 비율 — 서버 upsertToken 병합과 동일 규칙(0=해제, 미지정=보존).
      w: req.w === 0 ? void 0 : typeof req.w === "number" && req.w > 0 ? req.w : prev?.w,
      h: req.h === 0 ? void 0 : typeof req.h === "number" && req.h > 0 ? req.h : prev?.h,
      rotation: typeof req.rotation === "number" ? req.rotation : prev?.rotation,
      charPlayerId: req.charPlayerId ?? prev?.charPlayerId,
      charId: req.charId ?? prev?.charId,
      label: req.label ?? prev?.label,
      color: req.color ?? prev?.color,
      image: req.image ?? prev?.image,
      flipX: req.flipX ?? prev?.flipX,
      hideName: req.hideName ?? prev?.hideName,
      hideUI: req.hideUI ?? prev?.hideUI,
      allowedPlayers: req.allowedPlayers ?? prev?.allowedPlayers,
      images: req.images ?? prev?.images,
      currentIndex: req.currentIndex ?? prev?.currentIndex,
      lockPos: req.lockPos ?? prev?.lockPos,
      lockSize: req.lockSize ?? prev?.lockSize,
      terrain: req.terrain ?? prev?.terrain,
      memo: req.memo ?? prev?.memo,
      clickAction: req.clickAction ?? prev?.clickAction,
      clickCardId: req.clickCardId ?? prev?.clickCardId,
      hidden: req.hidden ?? prev?.hidden,
      visibility: req.visibility ?? prev?.visibility,
      backImage: req.backImage ?? prev?.backImage,
      bars: req.bars ?? prev?.bars,
      statsPrivate: req.statsPrivate ?? prev?.statsPrivate,
      importId: prev?.importId,
      // 가져오기 출처 태그 — 편집으로 불변(서버 upsertToken 미러)
      ownerPlayerId: prev?.ownerPlayerId,
      // 참가자 오브젝트 소유자 — 편집으로 불변(서버 upsertToken 미러)
      mapIds: prev?.mapIds,
      // 표시 맵 제한 — 편집으로 불변(서버 upsertToken 미러)
      liveStanding: req.liveStanding ?? prev?.liveStanding,
      // 버튼 토큰 — hover/press 교체 이미지·상태별 효과음(서버 upsertToken 병합 미러).
      hoverImage: req.hoverImage ?? prev?.hoverImage,
      pressImage: req.pressImage ?? prev?.pressImage,
      sounds: req.sounds ?? prev?.sounds,
      layer,
      z: z2
    });
  },
  move: (id2, x, y2) => {
    const mapId = ownerMapId(get(), id2);
    get().moveTokenLocal(mapId, id2, x, y2);
    get().transport?.move({ mapId, id: id2, x, y: y2 });
  },
  rotate: (id2, rotation) => {
    const mapId = ownerMapId(get(), id2);
    get().rotateTokenLocal(mapId, id2, rotation);
    get().transport?.rotate(mapId, id2, rotation);
  },
  // 라이브 드래그 전송 — 로컬 반영 없이 서버로만 emit(내 미리보기는 MapStage 컨테이너가 담당, 에코는 markLiveDrag 로 무시).
  liveMove: (id2, x, y2) => {
    const mapId = ownerMapId(get(), id2);
    get().transport?.move({ mapId, id: id2, x, y: y2 });
  },
  liveRotate: (id2, rotation) => {
    const mapId = ownerMapId(get(), id2);
    get().transport?.rotate(mapId, id2, rotation);
  },
  liveResize: (id2, size) => {
    const mapId = ownerMapId(get(), id2);
    get().transport?.resize(mapId, id2, size);
  },
  switchCardImage: (id2, index2) => {
    const mapId = ownerMapId(get(), id2);
    get().setTokenImageIndexLocal(mapId, id2, index2);
    get().transport?.imageIndex(mapId, id2, index2);
  },
  remove: (id2) => {
    const { transport } = get();
    const mapId = ownerMapId(get(), id2);
    if (transport) transport.remove(mapId, id2);
    else get().removeTokenLocal(mapId, id2);
  },
  removeGlobalTokens: (pred) => {
    for (const t2 of get().globalTokens) if (!pred || pred(t2)) get().remove(t2.id);
  },
  reorder: (id2, req) => {
    const s = get();
    const mapId = ownerMapId(s, id2);
    const full = { ...req, sceneMapId: req.sceneMapId ?? s.activeMapId };
    if (s.transport)
      s.transport.reorder(mapId, id2, full);
    else get().reorderTokenLocal(mapId, id2, full);
  },
  setTokenMapIds: (id2, mapIds) => {
    const s = get();
    const src = s.globalTokens.find((t2) => t2.id === id2);
    if (!src) return;
    const next = mapIds ?? void 0;
    set({ globalTokens: s.globalTokens.map((t2) => t2.id === id2 ? { ...t2, mapIds: next } : t2) });
    const { transport } = get();
    if (transport) transport.upsert({ mapId: GLOBAL_MAP_ID, id: id2, x: src.x, y: src.y, mapIds });
  },
  toLayer: (id2, toGlobal) => {
    const s = get();
    const fromGlobal = s.globalTokens.some((t2) => t2.id === id2);
    if (fromGlobal === toGlobal) return;
    const src = fromGlobal ? s.globalTokens.find((t2) => t2.id === id2) : s.maps[s.activeMapId]?.tokens.find((t2) => t2.id === id2);
    if (!src) return;
    get().place(
      {
        x: src.x,
        y: src.y,
        size: src.size,
        w: src.w,
        h: src.h,
        rotation: src.rotation,
        charPlayerId: src.charPlayerId,
        charId: src.charId,
        label: src.label,
        color: src.color,
        image: src.image,
        layer: src.layer,
        flipX: src.flipX,
        hideName: src.hideName,
        hideUI: src.hideUI,
        allowedPlayers: src.allowedPlayers,
        images: src.images,
        currentIndex: src.currentIndex,
        lockPos: src.lockPos,
        lockSize: src.lockSize,
        terrain: src.terrain,
        memo: src.memo,
        clickAction: src.clickAction,
        clickCardId: src.clickCardId,
        hidden: src.hidden,
        visibility: src.visibility,
        backImage: src.backImage,
        bars: src.bars,
        statsPrivate: src.statsPrivate,
        liveStanding: src.liveStanding,
        // 버튼 토큰의 교체 이미지·효과음 — 빠지면 레이어를 옮길 때 조용히 사라진다.
        hoverImage: src.hoverImage,
        pressImage: src.pressImage,
        sounds: src.sounds,
        video: src.video
      },
      toGlobal ? GLOBAL_MAP_ID : s.activeMapId
    );
    get().remove(id2);
  },
  copyToken: (id2) => {
    const { maps, activeMapId } = get();
    const t2 = maps[activeMapId]?.tokens.find((x) => x.id === id2);
    if (t2) set({ clipboard: { ...t2 } });
  },
  pasteToken: (pos) => {
    const { clipboard, maps, activeMapId } = get();
    if (!clipboard) return;
    const off = (maps[activeMapId]?.grid.size || 70) * 0.5;
    get().place({
      x: pos ? pos.x : clipboard.x + off,
      y: pos ? pos.y : clipboard.y + off,
      size: clipboard.size,
      w: clipboard.w,
      h: clipboard.h,
      rotation: clipboard.rotation,
      charPlayerId: clipboard.charPlayerId,
      charId: clipboard.charId,
      label: clipboard.label,
      color: clipboard.color,
      image: clipboard.image,
      layer: clipboard.layer,
      flipX: clipboard.flipX,
      hideName: clipboard.hideName,
      hideUI: clipboard.hideUI,
      images: clipboard.images,
      currentIndex: clipboard.currentIndex,
      lockPos: clipboard.lockPos,
      lockSize: clipboard.lockSize,
      terrain: clipboard.terrain,
      memo: clipboard.memo,
      clickAction: clipboard.clickAction,
      clickCardId: clipboard.clickCardId,
      hidden: clipboard.hidden,
      visibility: clipboard.visibility,
      backImage: clipboard.backImage,
      bars: clipboard.bars,
      statsPrivate: clipboard.statsPrivate,
      // 버튼 토큰의 교체 이미지·효과음 — 빠지면 복사한 버튼이 반쪽이 된다(레이어 이동과 같은 원칙).
      hoverImage: clipboard.hoverImage,
      pressImage: clipboard.pressImage,
      sounds: clipboard.sounds,
      video: clipboard.video
    });
  },
  setBackground: (bg2) => {
    const { transport, activeMapId } = get();
    if (transport) transport.setBackground(activeMapId, bg2);
    else get().setBackgroundLocal(activeMapId, bg2);
  },
  setBackdrop: (backdrop) => {
    const { transport, activeMapId } = get();
    if (transport) transport.setBackdrop(activeMapId, backdrop);
    else get().setBackdropLocal(activeMapId, backdrop);
  },
  setVnBackground: (image) => {
    const { transport, activeMapId } = get();
    if (transport) transport.setVnBackground(activeMapId, image);
    else get().setVnBackgroundLocal(activeMapId, image);
  },
  setVnBgBlur: (blur) => {
    const { transport, activeMapId } = get();
    if (transport) transport.setVnBgBlur(activeMapId, blur);
    else get().setVnBackgroundLocal(activeMapId, get().maps[activeMapId]?.vnBackground, blur);
  },
  setVnLayers: (layers) => {
    const { transport, activeMapId } = get();
    if (transport) transport.setVnLayers(activeMapId, layers);
    else get().setVnLayersLocal(activeMapId, layers);
  },
  setBgColor: (color) => {
    const { transport, activeMapId } = get();
    if (transport) transport.setBgColor(activeMapId, color);
    else get().setBgColorLocal(activeMapId, color);
  },
  setGrid: (grid) => {
    const { transport, activeMapId } = get();
    if (transport) transport.setGrid(activeMapId, grid);
    else get().setGridLocal(activeMapId, grid);
  },
  setMapMeta: (mapId, meta) => {
    const { transport } = get();
    if (transport) transport.setMapMeta(mapId, meta);
    else get().setMapMetaLocal(mapId, meta);
  },
  setMapBgm: (mapId, op) => {
    const { transport } = get();
    if (transport) {
      transport.setMapBgm(mapId, op);
      return;
    }
    const bgm = op === "save" ? useBgmStore.getState().tracks.map((t2) => ({ ...t2 })) : null;
    get().setMapBgmLocal(mapId, bgm);
  },
  createMap: (name) => {
    const { transport } = get();
    if (transport) {
      transport.createMap(name, get().activeMapId);
      return;
    }
    const m2 = makeLocalMap((name ?? "").trim() || `맵 ${Object.keys(get().maps).length + 1}`);
    inheritGlobalMapIds(get, set, get().activeMapId, m2.id);
    get().addMapLocal(m2);
  },
  duplicateMap: (mapId) => {
    const { transport, maps } = get();
    if (transport) {
      transport.duplicateMap(mapId);
      return;
    }
    const src = maps[mapId];
    if (!src) return;
    const newId2 = genId$1();
    inheritGlobalMapIds(get, set, mapId, newId2);
    get().addMapLocal({
      ...src,
      id: newId2,
      name: src.name + " 복사",
      background: src.background ? { ...src.background } : null,
      grid: { ...src.grid },
      backdrop: src.backdrop ? { ...src.backdrop } : void 0,
      bgm: src.bgm ? src.bgm.map((t2) => ({ ...t2 })) : void 0,
      vnLayers: src.vnLayers ? src.vnLayers.map((l2) => ({ ...l2 })) : void 0,
      tokens: src.tokens.map((t2) => ({ ...t2, id: genId$1() })),
      drawings: src.drawings.map((d) => ({ ...d, id: genId$1() })),
      texts: (src.texts ?? []).map((t2) => ({ ...t2, id: genId$1() }))
    });
  },
  importMaps: (maps, globalTokens) => {
    const { transport } = get();
    if (transport) {
      return transport.importMaps(maps, globalTokens);
    }
    for (const m2 of maps) get().addMapLocal(m2);
    const mapIds = maps.map((m2) => m2.id);
    for (const t2 of globalTokens ?? [])
      get().upsertTokenLocal(GLOBAL_MAP_ID, mapIds.length ? { ...t2, mapIds } : t2);
    return Promise.resolve(true);
  },
  deleteMap: (mapId) => {
    const { transport, maps } = get();
    if (transport) {
      transport.deleteMap(mapId);
      return;
    }
    if (!maps[mapId] || Object.keys(maps).length <= 1) return;
    const wasActive = get().activeMapId === mapId;
    get().removeMapLocal(mapId);
    if (wasActive) {
      const next = Object.keys(get().maps)[0];
      if (next) get().setActiveLocal(next);
    }
  },
  renameMap: (mapId, name) => {
    const { transport } = get();
    if (transport) transport.renameMap(mapId, name);
    else get().renameMapLocal(mapId, name);
  },
  // 맵 전환은 로컬(개인 뷰)만 — GM 이 맵을 바꿔도 플레이어는 그대로. 전원 이동은 강제 이동(forceView+mapId)으로만.
  activateMap: (mapId) => get().setActiveLocal(mapId),
  draw: (input) => {
    const { transport, activeMapId } = get();
    const stroke = {
      id: genId$1(),
      playerId: input.playerId,
      color: input.color,
      width: input.width,
      points: input.points
    };
    get().addStrokeLocal(activeMapId, stroke);
    transport?.draw(activeMapId, {
      id: stroke.id,
      points: stroke.points,
      width: stroke.width,
      color: stroke.color
    });
  },
  erase: (strokeId) => {
    const { transport, activeMapId } = get();
    get().removeStrokeLocal(activeMapId, strokeId);
    transport?.eraseStroke(activeMapId, strokeId);
  },
  clearDrawings: () => {
    const { transport, activeMapId } = get();
    get().clearStrokesLocal(activeMapId);
    transport?.clearStrokes(activeMapId);
  },
  addText: (input) => {
    const { transport, activeMapId } = get();
    const id2 = genId$1();
    const text = {
      id: id2,
      playerId: input.playerId,
      x: input.x,
      y: input.y,
      text: input.text,
      color: input.color,
      size: input.size,
      bold: input.bold,
      font: input.font || void 0
    };
    get().upsertTextLocal(activeMapId, text);
    transport?.upsertText({
      mapId: activeMapId,
      id: id2,
      x: input.x,
      y: input.y,
      text: input.text,
      color: input.color,
      size: input.size,
      bold: input.bold,
      font: input.font || void 0
    });
    return id2;
  },
  editText: (id2, patch) => {
    const { transport, activeMapId, maps } = get();
    const cur = maps[activeMapId]?.texts?.find((t2) => t2.id === id2);
    if (!cur) return;
    const next = { ...cur, ...patch };
    get().upsertTextLocal(activeMapId, next);
    transport?.upsertText({
      mapId: activeMapId,
      id: id2,
      x: next.x,
      y: next.y,
      text: next.text,
      color: next.color,
      size: next.size,
      bold: next.bold,
      font: next.font
    });
  },
  moveText: (id2, x, y2) => {
    const { transport, activeMapId } = get();
    get().moveTextLocal(activeMapId, id2, x, y2);
    transport?.moveText(activeMapId, id2, x, y2);
  },
  removeText: (id2) => {
    const { transport, activeMapId } = get();
    get().removeTextLocal(activeMapId, id2);
    transport?.removeText(activeMapId, id2);
  },
  clearTexts: () => {
    const { transport, activeMapId } = get();
    get().clearTextsLocal(activeMapId);
    transport?.clearTexts(activeMapId);
  },
  ping: (x, y2, color) => {
    const { transport, activeMapId } = get();
    if (transport)
      transport.ping(activeMapId, x, y2);
    else get().addPing({ mapId: activeMapId, x, y: y2, color });
  }
}));
function genId() {
  return globalThis.crypto?.randomUUID?.() ?? `cb_${Date.now()}_${Math.random().toString(36).slice(2)}`;
}
function sortByInit(list2) {
  return list2.map((c, i) => ({ c, i })).sort((a, b) => b.c.initiative - a.c.initiative || a.i - b.i).map((x) => x.c);
}
const useCombatStore = create((set, get) => {
  function commit(next) {
    set({ combat: next });
    get().transport?.set(next);
  }
  return {
    combat: null,
    transport: null,
    setTransport: (transport) => set({ transport }),
    applyState: (combat) => set({ combat }),
    start: (combatants) => {
      const list2 = sortByInit(combatants.map((c) => ({ ...c, id: c.id || genId() })));
      commit(list2.length ? { round: 1, turn: 0, combatants: list2 } : null);
    },
    addCombatant: (c) => {
      const cur = get().combat;
      const combatants = sortByInit([...cur?.combatants ?? [], { ...c, id: genId() }]);
      commit({ round: cur?.round ?? 1, turn: cur?.turn ?? 0, combatants });
    },
    removeCombatant: (id2) => {
      const cur = get().combat;
      if (!cur) return;
      const combatants = cur.combatants.filter((c) => c.id !== id2);
      if (combatants.length === 0) {
        commit(null);
        return;
      }
      commit({ ...cur, combatants, turn: Math.min(cur.turn, combatants.length - 1) });
    },
    updateCombatant: (id2, patch) => {
      const cur = get().combat;
      if (!cur) return;
      let combatants = cur.combatants.map((c) => c.id === id2 ? { ...c, ...patch } : c);
      if (patch.initiative !== void 0) combatants = sortByInit(combatants);
      commit({ ...cur, combatants });
    },
    nextTurn: () => {
      const cur = get().combat;
      if (!cur || cur.combatants.length === 0) return;
      let turn = cur.turn + 1;
      let round = cur.round;
      if (turn >= cur.combatants.length) {
        turn = 0;
        round += 1;
      }
      commit({ ...cur, turn, round });
    },
    prevTurn: () => {
      const cur = get().combat;
      if (!cur || cur.combatants.length === 0) return;
      let turn = cur.turn - 1;
      let round = cur.round;
      if (turn < 0) {
        turn = cur.combatants.length - 1;
        round = Math.max(1, round - 1);
      }
      commit({ ...cur, turn, round });
    },
    end: () => commit(null)
  };
});
function groupConvoId(threadId) {
  return "g:" + threadId;
}
function isGroupConvo(convoId) {
  return convoId.startsWith("g:");
}
function splitConvo(convoId) {
  return isGroupConvo(convoId) ? { threadId: convoId.slice(2) } : { peer: convoId };
}
function dmAvatarUrl(v2) {
  if (!v2) return void 0;
  const url2 = resolveAssetUrl(v2);
  return /^(data:image\/|https?:\/\/)/i.test(url2) ? url2 : void 0;
}
async function sendDm(convoId, text) {
  const { peer, threadId } = splitConvo(convoId);
  const r2 = await postServerJson(
    "/dm/send",
    threadId ? { token: getAuthToken(), threadId, text } : { token: getAuthToken(), to: peer, text }
  );
  return r2.ok ? { ok: true, message: r2.message } : { ok: false, error: r2.error || "전송에 실패했습니다." };
}
async function editDm(convoId, id2, text) {
  const { peer, threadId } = splitConvo(convoId);
  const r2 = await postServerJson(
    "/dm/edit",
    threadId ? { token: getAuthToken(), threadId, id: id2, text } : { token: getAuthToken(), peer, id: id2, text }
  );
  return r2.ok ? { ok: true, message: r2.message } : { ok: false, error: r2.error || "수정에 실패했습니다." };
}
async function deleteDm(convoId, id2) {
  try {
    const { peer, threadId } = splitConvo(convoId);
    const res = await fetch(getServerUrl() + "/dm/delete", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(threadId ? { token: getAuthToken(), threadId, id: id2 } : { token: getAuthToken(), peer, id: id2 })
    });
    const r2 = await res.json();
    return !!r2.ok;
  } catch {
    return false;
  }
}
async function markDmRead(peerId) {
  if (!peerId || isGroupConvo(peerId)) return false;
  const r2 = await postServerJson("/dm/read", { token: getAuthToken(), peer: peerId });
  return !!r2.ok;
}
async function clearDm(convoId) {
  try {
    const { peer, threadId } = splitConvo(convoId);
    const res = await fetch(getServerUrl() + "/dm/clear", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(threadId ? { token: getAuthToken(), threadId } : { token: getAuthToken(), peer })
    });
    const r2 = await res.json();
    return !!r2.ok;
  } catch {
    return false;
  }
}
async function fetchThread(convoId) {
  try {
    const { peer, threadId } = splitConvo(convoId);
    const res = await fetch(getServerUrl() + "/dm/thread", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(threadId ? { token: getAuthToken(), threadId } : { token: getAuthToken(), peer })
    });
    const r2 = await res.json();
    return r2.ok && Array.isArray(r2.messages) ? r2.messages : [];
  } catch {
    return [];
  }
}
async function fetchDmList() {
  try {
    const res = await fetch(getServerUrl() + "/dm/list", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ token: getAuthToken() })
    });
    const r2 = await res.json();
    if (!r2.ok) return { convos: [], groups: [] };
    return {
      convos: Array.isArray(r2.conversations) ? r2.conversations : [],
      groups: Array.isArray(r2.groups) ? r2.groups : []
    };
  } catch {
    return { convos: [], groups: [] };
  }
}
async function createDmGroup(members, title2) {
  const r2 = await postServerJson("/dm/group/create", {
    token: getAuthToken(),
    members,
    title: title2
  });
  return r2.ok && "group" in r2 && r2.group ? { ok: true, threadId: r2.group.threadId } : { ok: false, error: r2.error || "그룹을 만들 수 없습니다." };
}
async function inviteDmGroup(threadId, userId) {
  const r2 = await postServerJson("/dm/group/invite", {
    token: getAuthToken(),
    threadId,
    userId
  });
  return r2.ok ? { ok: true } : { ok: false, error: r2.error || "초대할 수 없습니다." };
}
async function leaveDmGroup(threadId) {
  try {
    const res = await fetch(getServerUrl() + "/dm/group/leave", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ token: getAuthToken(), threadId })
    });
    const r2 = await res.json();
    return !!r2.ok;
  } catch {
    return false;
  }
}
function lastReadKey() {
  const id2 = useAuthStore.getState().account?.id;
  return id2 ? "orpg-dm-read-" + id2 : null;
}
function readLastRead() {
  const k2 = lastReadKey();
  if (!k2) return {};
  try {
    const v2 = JSON.parse(localStorage.getItem(k2) || "{}");
    return v2 && typeof v2 === "object" ? v2 : {};
  } catch {
    return {};
  }
}
function markRead(convoId, ts) {
  const k2 = lastReadKey();
  if (!k2) return;
  const m2 = readLastRead();
  if (ts > (m2[convoId] ?? 0)) {
    m2[convoId] = ts;
    try {
      localStorage.setItem(k2, JSON.stringify(m2));
    } catch {
    }
  }
}
function bumpConvo(convos, peerId, msg) {
  const i = convos.findIndex((c2) => c2.peerId === peerId);
  if (i < 0) return convos;
  const c = { ...convos[i], last: msg.text, lastFrom: msg.from, updatedAt: msg.createdAt };
  return [c, ...convos.filter((_, j) => j !== i)];
}
function bumpGroup(groups, threadId, msg) {
  const i = groups.findIndex((g2) => g2.threadId === threadId);
  if (i < 0) return groups;
  const g = { ...groups[i], last: msg.text, lastFrom: msg.from, updatedAt: msg.createdAt };
  return [g, ...groups.filter((_, j) => j !== i)];
}
function groupName(g, selfId) {
  if (g.title) return g.title;
  const names = g.members.filter((m2) => m2.id !== selfId).map((m2) => m2.name);
  return names.join(", ") || "그룹 대화";
}
const useDmStore = create((set, get) => ({
  open: false,
  convoId: null,
  online: {},
  status: {},
  myStatus: "online",
  convos: [],
  groups: [],
  peers: {},
  threads: {},
  unread: {},
  toast: null,
  loadingThread: false,
  openInbox: () => {
    set({ open: true, convoId: null });
    void get().loadList();
  },
  openWith: (convoId, info) => {
    const s0 = get();
    const known = isGroupConvo(convoId) ? s0.groups.find((g) => groupConvoId(g.threadId) === convoId)?.updatedAt : s0.convos.find((c) => c.peerId === convoId)?.updatedAt;
    markRead(convoId, known ?? 0);
    set((s) => ({
      open: true,
      convoId,
      unread: { ...s.unread, [convoId]: 0 },
      peers: info && !isGroupConvo(convoId) ? { ...s.peers, [convoId]: info } : s.peers
    }));
    void get().loadList();
    void get().loadThread(convoId);
  },
  backToList: () => {
    set({ convoId: null });
    void get().loadList();
  },
  close: () => set({ open: false, convoId: null }),
  setOnline: (ids, statuses) => set(() => {
    const online = {};
    for (const id2 of ids) online[id2] = true;
    return { online, status: statuses && typeof statuses === "object" ? { ...statuses } : {} };
  }),
  setPresence: (userId, online, status) => set((s) => {
    const st = { ...s.status };
    if (online && status && status !== "online") st[userId] = status;
    else delete st[userId];
    return { online: { ...s.online, [userId]: online }, status: st };
  }),
  mergeOnline: (map) => set((s) => ({ online: { ...s.online, ...map } })),
  mergeStatus: (map) => set((s) => {
    const st = { ...s.status };
    for (const [id2, v2] of Object.entries(map)) {
      if (v2 && v2 !== "online") st[id2] = v2;
      else delete st[id2];
    }
    return { status: st };
  }),
  setMyStatus: (myStatus) => set({ myStatus }),
  receive: (msg) => {
    const selfId = useAuthStore.getState().account?.id;
    if (!selfId) return;
    let convoId;
    if (msg.threadId) convoId = groupConvoId(msg.threadId);
    else if (msg.from === selfId || msg.to === selfId) convoId = msg.from === selfId ? msg.to : msg.from;
    else return;
    const s = get();
    const existing = s.threads[convoId];
    if (existing && existing.some((m2) => m2.id === msg.id)) return;
    const incoming = msg.from !== selfId;
    const viewing = s.open && s.convoId === convoId;
    const grp = msg.threadId ? s.groups.find((g) => g.threadId === msg.threadId) : void 0;
    const known = msg.threadId ? !!grp : s.convos.some((c) => c.peerId === convoId);
    const senderName = grp?.members.find((m2) => m2.id === msg.from)?.name;
    const name = msg.threadId ? `${senderName ?? "새 메시지"} · ${grp ? groupName(grp, selfId) : "그룹 대화"}` : s.convos.find((c) => c.peerId === convoId)?.name || s.peers[convoId]?.name || "새 메시지";
    const avatar = msg.threadId ? grp?.members.find((m2) => m2.id === msg.from)?.avatar : s.convos.find((c) => c.peerId === convoId)?.avatar ?? s.peers[convoId]?.avatar;
    set((st) => ({
      threads: existing ? { ...st.threads, [convoId]: [...existing, msg] } : st.threads,
      unread: incoming && !viewing ? { ...st.unread, [convoId]: (st.unread[convoId] ?? 0) + 1 } : st.unread,
      convos: msg.threadId ? st.convos : bumpConvo(st.convos, convoId, msg),
      groups: msg.threadId ? bumpGroup(st.groups, msg.threadId, msg) : st.groups,
      toast: incoming && !viewing ? { convoId, name, text: msg.text, avatar } : st.toast
    }));
    if (incoming) playSfx("notify");
    if (incoming && viewing) markRead(convoId, msg.createdAt);
    if (!known) void get().loadList();
  },
  loadList: async () => {
    const { convos, groups } = await fetchDmList();
    const lr = readLastRead();
    const selfId = useAuthStore.getState().account?.id;
    set((s) => {
      const unread = { ...s.unread };
      const online = { ...s.online };
      const status = { ...s.status };
      for (const c of convos) {
        const derived = c.lastFrom !== selfId && c.updatedAt > (lr[c.peerId] ?? 0) ? 1 : 0;
        unread[c.peerId] = Math.max(s.unread[c.peerId] ?? 0, derived);
        online[c.peerId] = c.online;
        if (c.online && c.status && c.status !== "online") status[c.peerId] = c.status;
        else delete status[c.peerId];
      }
      const liveGroupIds = new Set(groups.map((g) => groupConvoId(g.threadId)));
      for (const g of groups) {
        const key = groupConvoId(g.threadId);
        const derived = g.lastFrom && g.lastFrom !== selfId && g.updatedAt > (lr[key] ?? 0) ? 1 : 0;
        unread[key] = Math.max(s.unread[key] ?? 0, derived);
      }
      for (const key of Object.keys(unread)) {
        if (isGroupConvo(key) && !liveGroupIds.has(key)) delete unread[key];
      }
      return {
        convos,
        groups,
        unread,
        online,
        status,
        peers: { ...s.peers, ...Object.fromEntries(convos.map((c) => [c.peerId, { name: c.name, avatar: c.avatar }])) },
        // 지금 보고 있던 그룹에서 내가 빠졌으면(다른 세션 나가기/추방) 목록으로.
        convoId: s.convoId && isGroupConvo(s.convoId) && !liveGroupIds.has(s.convoId) ? null : s.convoId
      };
    });
  },
  loadThread: async (convoId) => {
    set({ loadingThread: true });
    const messages = await fetchThread(convoId);
    const newest = messages.length ? messages[messages.length - 1].createdAt : 0;
    if (newest) markRead(convoId, newest);
    set((s) => ({
      threads: { ...s.threads, [convoId]: messages },
      loadingThread: false,
      // 지금 보고 있는 대화면 미읽음 0 으로 확정 — openWith 직후 loadList 레이스로 잠깐 1 이 됐을 수 있어 정리.
      unread: s.convoId === convoId ? { ...s.unread, [convoId]: 0 } : s.unread
    }));
  },
  send: async (convoId, text) => {
    const t2 = text.trim();
    if (!t2) return false;
    const r2 = await sendDm(convoId, t2);
    if (r2.ok && r2.message) get().receive(r2.message);
    return r2.ok;
  },
  editMessage: async (convoId, id2, text) => {
    const t2 = text.trim();
    if (!t2) return false;
    const r2 = await editDm(convoId, id2, t2);
    if (r2.ok && r2.message) get().applyEdit(convoId, id2, r2.message.text);
    return r2.ok;
  },
  deleteMessage: async (convoId, id2) => {
    const ok2 = await deleteDm(convoId, id2);
    if (ok2) get().applyDelete(convoId, id2);
    return ok2;
  },
  clearConversation: async (convoId) => {
    const ok2 = await clearDm(convoId);
    if (ok2) get().applyClear(convoId);
    return ok2;
  },
  createGroup: async (memberIds, title2) => {
    const r2 = await createDmGroup(memberIds, title2);
    if (r2.ok && r2.threadId) {
      await get().loadList();
      get().openWith(groupConvoId(r2.threadId));
      return { ok: true };
    }
    return { ok: false, error: r2.error };
  },
  inviteToGroup: async (threadId, userId) => {
    const r2 = await inviteDmGroup(threadId, userId);
    if (r2.ok) void get().loadList();
    return r2;
  },
  leaveGroup: async (threadId) => {
    const ok2 = await leaveDmGroup(threadId);
    if (ok2) {
      get().applyClear(groupConvoId(threadId));
      set((s) => ({ groups: s.groups.filter((g) => g.threadId !== threadId) }));
    }
    return ok2;
  },
  receiveGroupUpdate: () => {
    void get().loadList();
  },
  applyEdit: (convoId, id2, text) => set((s) => {
    const arr = s.threads[convoId];
    if (!arr || !arr.some((m2) => m2.id === id2)) return s;
    const threads = { ...s.threads, [convoId]: arr.map((m2) => m2.id === id2 ? { ...m2, text } : m2) };
    const last = threads[convoId][threads[convoId].length - 1];
    if (last?.id !== id2) return { ...s, threads };
    return {
      ...s,
      threads,
      convos: isGroupConvo(convoId) ? s.convos : s.convos.map((c) => c.peerId === convoId ? { ...c, last: text } : c),
      groups: isGroupConvo(convoId) ? s.groups.map((g) => groupConvoId(g.threadId) === convoId ? { ...g, last: text } : g) : s.groups
    };
  }),
  applyDelete: (convoId, id2) => set((s) => {
    const arr = s.threads[convoId];
    if (!arr || !arr.some((m2) => m2.id === id2)) return s;
    const next = arr.filter((m2) => m2.id !== id2);
    const last = next[next.length - 1];
    const patch = (c) => ({
      ...c,
      last: last ? last.text : "",
      lastFrom: last ? last.from : c.lastFrom,
      updatedAt: last ? last.createdAt : c.updatedAt
    });
    return {
      ...s,
      threads: { ...s.threads, [convoId]: next },
      convos: isGroupConvo(convoId) ? s.convos : s.convos.map((c) => c.peerId === convoId ? { ...c, ...patch(c) } : c),
      groups: isGroupConvo(convoId) ? s.groups.map((g) => groupConvoId(g.threadId) === convoId ? { ...g, ...patch(g) } : g) : s.groups
    };
  }),
  applyClear: (convoId) => set((s) => {
    const threads = { ...s.threads };
    delete threads[convoId];
    const unread = { ...s.unread };
    delete unread[convoId];
    return {
      convos: isGroupConvo(convoId) ? s.convos : s.convos.filter((c) => c.peerId !== convoId),
      threads,
      unread,
      // 지금 그 대화를 보고 있었으면 목록으로.
      convoId: s.convoId === convoId ? null : s.convoId
    };
  }),
  receiveEdit: (msg) => {
    const selfId = useAuthStore.getState().account?.id;
    if (!selfId) return;
    if (msg.threadId) {
      get().applyEdit(groupConvoId(msg.threadId), msg.id, msg.text);
      return;
    }
    if (msg.from !== selfId && msg.to !== selfId) return;
    get().applyEdit(msg.from === selfId ? msg.to : msg.from, msg.id, msg.text);
  },
  receiveDelete: ({ id: id2, from, to, threadId }) => {
    const selfId = useAuthStore.getState().account?.id;
    if (!selfId) return;
    if (threadId) {
      get().applyDelete(groupConvoId(threadId), id2);
      return;
    }
    if (from !== selfId && to !== selfId) return;
    get().applyDelete(from === selfId ? to : from, id2);
  },
  receiveClear: ({ peer, by, threadId }) => {
    if (by !== useAuthStore.getState().account?.id) return;
    get().applyClear(threadId ? groupConvoId(threadId) : peer);
  },
  clearToast: () => set({ toast: null }),
  reset: () => set({
    open: false,
    convoId: null,
    online: {},
    status: {},
    myStatus: "online",
    convos: [],
    groups: [],
    peers: {},
    threads: {},
    unread: {},
    toast: null,
    loadingThread: false
  })
}));
function totalUnread(unread) {
  let n2 = 0;
  for (const k2 in unread) n2 += unread[k2];
  return n2;
}
async function postFriend(path, body = {}) {
  return await postServerJson(path, { token: getAuthToken(), ...body });
}
const useFriendStore = create()((set, get) => ({
  open: false,
  friends: [],
  incoming: [],
  outgoing: [],
  loading: false,
  error: null,
  openWindow: () => {
    set({ open: true });
    void get().load();
  },
  closeWindow: () => set({ open: false }),
  load: async () => {
    if (!getAuthToken()) return;
    set({ loading: true });
    const r2 = await postFriend("/friend/list");
    if (r2.ok) {
      const friends = r2.friends ?? [];
      const incoming = r2.incoming ?? [];
      const outgoing = r2.outgoing ?? [];
      set({ friends, incoming, outgoing, loading: false, error: null });
      const map = {};
      const statusMap = {};
      for (const u2 of [...friends, ...incoming, ...outgoing]) {
        map[u2.id] = u2.online;
        statusMap[u2.id] = u2.online ? u2.status : void 0;
      }
      useDmStore.getState().mergeOnline(map);
      useDmStore.getState().mergeStatus(statusMap);
    } else {
      set({ loading: false, error: r2.error ?? null });
    }
  },
  request: async (username) => {
    const r2 = await postFriend("/friend/request", {
      username: username.trim()
    });
    if (r2.ok) await get().load();
    return r2;
  },
  search: async (q2) => {
    const r2 = await postFriend("/friend/search", { q: q2.trim() });
    return r2.ok && Array.isArray(r2.users) ? r2.users : [];
  },
  accept: async (userId) => {
    const r2 = await postFriend("/friend/accept", { userId });
    if (r2.ok) await get().load();
  },
  reject: async (userId) => {
    const r2 = await postFriend("/friend/reject", { userId });
    if (r2.ok) await get().load();
  },
  remove: async (userId) => {
    const r2 = await postFriend("/friend/remove", { userId });
    if (r2.ok) await get().load();
  },
  reorder: async (ids) => {
    const before = get().friends;
    const byId = new Map(before.map((f2) => [f2.id, f2]));
    const next = ids.map((id2) => byId.get(id2)).filter((f2) => !!f2);
    for (const f2 of before) if (!ids.includes(f2.id)) next.push(f2);
    set({ friends: next });
    try {
      const r2 = await postFriend("/friend/reorder", { ids: next.map((f2) => f2.id) });
      if (!r2.ok) await get().load();
    } catch {
      await get().load();
    }
  },
  reset: () => set({ open: false, friends: [], incoming: [], outgoing: [], loading: false, error: null })
}));
async function fetchNotifList() {
  try {
    const res = await fetch(getServerUrl() + "/notif/list", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ token: getAuthToken() })
    });
    const r2 = await res.json();
    if (!r2.ok || !Array.isArray(r2.notifications)) return { notifications: [], unread: 0 };
    return { notifications: r2.notifications, unread: typeof r2.unread === "number" ? r2.unread : 0 };
  } catch {
    return { notifications: [], unread: 0 };
  }
}
async function markNotifRead(ids) {
  try {
    const res = await fetch(getServerUrl() + "/notif/read", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(ids ? { token: getAuthToken(), ids } : { token: getAuthToken() })
    });
    const r2 = await res.json();
    return !!r2.ok;
  } catch {
    return false;
  }
}
async function clearNotif() {
  try {
    const res = await fetch(getServerUrl() + "/notif/clear", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ token: getAuthToken() })
    });
    const r2 = await res.json();
    return !!r2.ok;
  } catch {
    return false;
  }
}
function goHome() {
  useLobbyStore.getState().setVisiting(null);
  const ui2 = useUIStore.getState();
  if (ui2.screen !== "room") ui2.setScreen("lobby");
}
let clearGen = 0;
const dmReadInFlight = /* @__PURE__ */ new Set();
const dmReadQueued = /* @__PURE__ */ new Set();
function confirmDmRead(peerId) {
  if (dmReadInFlight.has(peerId)) {
    dmReadQueued.add(peerId);
    return;
  }
  dmReadInFlight.add(peerId);
  void markDmRead(peerId).finally(() => {
    dmReadInFlight.delete(peerId);
    if (dmReadQueued.delete(peerId)) confirmDmRead(peerId);
  });
}
const useNotifStore = create((set, get) => ({
  open: false,
  items: [],
  unread: 0,
  blogFocusPostId: null,
  cmtyFocusRef: null,
  toggle: () => {
    const willOpen = !get().open;
    set({ open: willOpen });
    if (willOpen) {
      void get().markAllRead().then(() => get().load());
    }
  },
  close: () => set({ open: false }),
  load: async () => {
    const gen = clearGen;
    const { notifications, unread } = await fetchNotifList();
    if (gen !== clearGen) return;
    set({ items: notifications, unread });
  },
  receive: (n2) => {
    const dm = useDmStore.getState();
    const viewing = n2.kind === "dm" && dm.open && dm.convoId === n2.actorId;
    set((s) => {
      const rest = n2.kind === "dm" ? s.items.filter((x) => !(x.kind === "dm" && x.actorId === n2.actorId)) : s.items;
      const removedUnread = n2.kind === "dm" ? s.items.filter((x) => x.kind === "dm" && x.actorId === n2.actorId && !x.read).length : 0;
      const base = Math.max(0, s.unread - removedUnread);
      return { items: [viewing ? { ...n2, read: true } : n2, ...rest], unread: viewing ? base : base + 1 };
    });
    if (viewing) confirmDmRead(n2.actorId);
    if (n2.kind !== "dm") playSfx("notify");
  },
  readDmFrom: (peerId) => {
    if (!peerId || isGroupConvo(peerId)) return;
    const mine = (x) => x.kind === "dm" && x.actorId === peerId && !x.read;
    const hit = get().items.filter(mine).length;
    if (hit)
      set((s) => ({
        items: s.items.map((x) => mine(x) ? { ...x, read: true } : x),
        unread: Math.max(0, s.unread - hit)
      }));
    confirmDmRead(peerId);
  },
  markAllRead: async () => {
    set((s) => ({ items: s.items.map((x) => x.read ? x : { ...x, read: true }), unread: 0 }));
    await markNotifRead();
  },
  clearAll: async () => {
    clearGen++;
    set({ items: [], unread: 0 });
    await clearNotif();
  },
  route: (n2) => {
    set({ open: false });
    if (n2.kind === "dm") {
      useDmStore.getState().openWith(n2.ref || n2.actorId, { name: n2.actorName, avatar: n2.actorAvatar });
    } else if (n2.kind === "comment" || n2.kind === "reply") {
      goHome();
      useLobbyStore.getState().openWidget("blog");
      if (n2.ref) set({ blogFocusPostId: n2.ref });
    } else if (n2.kind === "guestbook") {
      goHome();
      useLobbyStore.getState().openWidget("guestbook");
    } else if (n2.kind === "dtguestbook") {
      const me2 = useAuthStore.getState().account?.id;
      if (me2) {
        useLobbyStore.getState().setVisiting(null);
        useLobbyStore.getState().setVisitingRoom(me2);
      }
    } else if (n2.kind === "friend") {
      useFriendStore.getState().openWindow();
    } else if (n2.kind === "signup") {
      useLobbyStore.getState().setVisiting(null);
      const ui2 = useUIStore.getState();
      if (ui2.screen !== "room") ui2.setScreen("settings");
    } else if (n2.kind === "cmty") {
      goHome();
      useLobbyStore.getState().openWidget("community");
      if (n2.ref) set({ cmtyFocusRef: n2.ref });
    }
  },
  clearBlogFocus: () => set({ blogFocusPostId: null }),
  clearCmtyFocus: () => set({ cmtyFocusRef: null }),
  reset: () => set({ open: false, items: [], unread: 0, blogFocusPostId: null, cmtyFocusRef: null })
}));
useDmStore.subscribe((s, prev) => {
  if (!s.open || !s.convoId) return;
  if (s.convoId === prev.convoId && s.open === prev.open) return;
  useNotifStore.getState().readDmFrom(s.convoId);
});
async function read(path, body = {}) {
  try {
    const res = await fetch(getServerUrl() + path, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ token: getAuthToken(), ...body })
    });
    const j = await res.json();
    return j?.ok ? j : null;
  } catch {
    return null;
  }
}
async function write(path, body = {}) {
  const r2 = await postServerJson(path, { token: getAuthToken(), ...body });
  if (!r2.ok) return { ok: false, error: r2.error || "처리에 실패했습니다." };
  return { ok: true, data: r2 };
}
const cmty = {
  bootstrap: () => read("/cmty/bootstrap"),
  /** 이 서버가 커뮤니티를 쓰는가만 묻는 가벼운 물음 — 로비가 아이콘을 그리기 전에 한 번 부른다. */
  state: () => read("/cmty/state"),
  applyForm: () => read("/cmty/applyForm"),
  create: () => write("/cmty/admin/create"),
  join: (nick, answers) => write("/cmty/join", { nick, answers }),
  /** 커뮤니티 안에서 쓰는 이름 바꾸기. 이미 올라간 글의 이름은 그때 각인된 그대로 남는다. */
  profile: (nick) => write("/cmty/profile", { nick }),
  leave: () => write("/cmty/leave"),
  postList: (boardId, opts = {}) => read("/cmty/post/list", { boardId, ...opts }),
  postGet: (postId) => read("/cmty/post/get", { postId }),
  postSave: (input) => write("/cmty/post/save", input),
  postRemove: (postId) => write("/cmty/post/remove", { postId }),
  postRestore: (postId) => write("/cmty/post/restore", { postId }),
  postNotice: (postId, level) => write("/cmty/post/notice", { postId, level }),
  postStatus: (postId, status) => write("/cmty/post/status", { postId, status }),
  /** 글을 다른 게시판으로 옮긴다(카테고리 변경). 댓글·좋아요·조회수는 글을 따라간다. */
  postMove: (postId, toBoardId) => write("/cmty/post/move", { postId, toBoardId }),
  postComments: (postId, closed) => write("/cmty/post/comments", { postId, closed }),
  postLike: (postId) => write("/cmty/post/like", { postId }),
  postView: (postId) => void read("/cmty/post/view", { postId }),
  commentAdd: (postId, input) => write("/cmty/comment/add", { postId, ...input }),
  commentEdit: (postId, commentId, text) => write("/cmty/comment/edit", { postId, commentId, text }),
  commentRemove: (postId, commentId) => write("/cmty/comment/remove", { postId, commentId }),
  report: (input) => write("/cmty/report", input),
  markRead: (boardId) => void read("/cmty/board/read", { boardId }),
  toggleSub: (boardId) => write("/cmty/board/sub", { boardId }),
  charList: (opts = {}) => read("/cmty/char/list", opts),
  charGet: (charId) => read("/cmty/char/get", { charId }),
  charSave: (input) => write("/cmty/char/save", input),
  charRemove: (charId) => write("/cmty/char/remove", { charId }),
  charLook: (charId, op, input = {}) => write("/cmty/char/look", { charId, op, ...input }),
  charRelation: (charId, op, input) => write("/cmty/char/relation", { charId, op, ...input }),
  adminMode: (mode) => write("/cmty/admin/mode", { mode }),
  adminSettings: (input) => write("/cmty/admin/settings", input),
  adminTree: (input) => write("/cmty/admin/tree", input),
  adminBoardRemove: (boardId, mode, moveTo) => write("/cmty/admin/board/remove", { boardId, mode, moveTo }),
  adminRoles: (roles) => write("/cmty/admin/roles", { roles }),
  adminTheme: (theme) => write("/cmty/admin/theme", { theme }),
  adminLabels: (labels) => write("/cmty/admin/labels", { labels }),
  adminMembers: () => read("/cmty/admin/members"),
  adminMemberRole: (accountId, roleId) => write("/cmty/admin/member/role", { accountId, roleId }),
  adminMemberPerms: (accountId, perms, boardPerms) => write("/cmty/admin/member/perms", { accountId, perms, boardPerms }),
  adminSanction: (accountId, input) => write("/cmty/admin/member/sanction", { accountId, ...input }),
  adminApplications: () => read("/cmty/admin/applications"),
  adminDecide: (appId, approve, note) => write("/cmty/admin/application/decide", { appId, approve, note }),
  adminSchema: (schema) => write("/cmty/admin/schema", { schema }),
  adminCharStatus: (charId, status) => write("/cmty/admin/char/status", { charId, status }),
  adminCharStats: (charId, adjusts, memo) => write("/cmty/admin/char/stats", { charId, adjusts, memo }),
  adminReports: (status) => read("/cmty/admin/reports", { status }),
  adminResolveReport: (reportId, action, note) => write("/cmty/admin/report/resolve", { reportId, action, note }),
  adminTrash: () => read("/cmty/admin/trash"),
  /** 삭제함 영구 비우기. 글 id 를 주면 그것만, 비우면 전부. 되살릴 수 없다. */
  adminTrashPurge: (postIds) => write("/cmty/admin/trash/purge", { postIds: postIds ?? [] }),
  adminAudit: (limit = 50) => read("/cmty/admin/audit", { limit }),
  // ── 경제 ──────────────────────────────────────────────────────────────
  econView: (charId) => read("/cmty/econ/view", { charId }),
  econMain: (charId) => write("/cmty/econ/main", { charId }),
  econDaily: (charId) => write("/cmty/econ/daily", { charId }),
  invDiscard: (charId, uid2, qty) => write("/cmty/inv/discard", { charId, uid: uid2, qty }),
  invMove: (charId, from, to) => write("/cmty/inv/move", { charId, from, to }),
  invMailbox: (charId, uid2) => write("/cmty/inv/mailbox", { charId, uid: uid2 }),
  invUse: (charId, uid2) => write("/cmty/inv/use", { charId, uid: uid2 }),
  invSell: (charId, uid2, qty) => write("/cmty/inv/sell", { charId, uid: uid2, qty }),
  itemList: () => read("/cmty/item/list"),
  itemSources: (defId) => read("/cmty/item/sources", { defId }),
  shopList: () => read("/cmty/shop/list"),
  shopBuy: (charId, entryId, qty) => write("/cmty/shop/buy", { charId, entryId, qty }),
  gachaList: () => read("/cmty/gacha/list"),
  gachaOdds: (tableId) => read(
    "/cmty/gacha/odds",
    { tableId }
  ),
  gachaPull: (charId, tableId, count) => write("/cmty/gacha/pull", { charId, tableId, count }),
  giftOffer: (input) => write("/cmty/gift/offer", input),
  giftList: () => read("/cmty/gift/list"),
  giftGet: (giftId) => read("/cmty/gift/get", { giftId }),
  giftRespond: (giftId, accept) => write("/cmty/gift/respond", { giftId, accept }),
  giftCancel: (giftId) => write("/cmty/gift/cancel", { giftId }),
  ledger: (opts = {}) => read("/cmty/ledger", opts),
  adminItemSave: (item) => write("/cmty/admin/item/save", { item }),
  adminItemRemove: (defId) => write("/cmty/admin/item/remove", { defId }),
  adminShopSave: (shop) => write("/cmty/admin/shop/save", { shop }),
  adminShopRemove: (shopId) => write("/cmty/admin/shop/remove", { shopId }),
  adminEntrySave: (entry) => write("/cmty/admin/entry/save", { entry }),
  adminEntryRemove: (entryId) => write("/cmty/admin/entry/remove", { entryId }),
  adminGachaSave: (table) => write("/cmty/admin/gacha/save", { table }),
  adminGachaRemove: (tableId) => write("/cmty/admin/gacha/remove", { tableId }),
  adminEconGive: (input) => write("/cmty/admin/econ/give", input),
  adminEconTake: (input) => write("/cmty/admin/econ/take", input),
  adminEconCap: (charId, bonus) => write("/cmty/admin/econ/cap", { charId, bonus }),
  adminBatchPreview: (spec) => write("/cmty/admin/batch/preview", { spec }),
  // 인증 토큰과 이름이 겹치지 않게 previewToken 으로 보낸다.
  adminBatchRun: (previewToken) => write("/cmty/admin/batch/run", { previewToken }),
  adminBatchUndo: (batchId) => write("/cmty/admin/batch/undo", { batchId }),
  adminBatchList: () => read("/cmty/admin/batch/list"),
  adminCirculation: () => read("/cmty/admin/circulation"),
  // 퀘스트 · 조사 — 클라는 어떤 시각값도 보내지 않는다. 파견은 '몇 분'만 보내고 끝나는 때는 서버가 만든다.
  questList: (boardId) => read("/cmty/quest/list", { boardId }),
  questPreview: (questId, charIds) => read("/cmty/quest/preview", { questId, charIds }),
  questDispatch: (questId, charIds, minutes) => write("/cmty/quest/dispatch", { questId, charIds, minutes }),
  questClaim: (runId) => write("/cmty/quest/claim", { runId }),
  questCancel: (runId) => write("/cmty/quest/cancel", { runId }),
  surveyList: (boardId) => read("/cmty/survey/list", { boardId }),
  surveyGrid: (charId, gridId) => read("/cmty/survey/grid", { charId, gridId }),
  surveyOpen: (charId, gridId, row2, col) => write("/cmty/survey/open", { charId, gridId, row: row2, col }),
  sceneGet: (charId, sceneId) => read("/cmty/scene/get", { charId, sceneId }),
  sceneStart: (charId, sceneId) => write("/cmty/scene/start", { charId, sceneId }),
  sceneChoose: (charId, sceneId, choiceId) => write("/cmty/scene/choose", { charId, sceneId, choiceId }),
  sceneAbandon: (sceneId) => write("/cmty/scene/abandon", { sceneId }),
  adminQuestSave: (quest) => write("/cmty/admin/quest/save", { quest }),
  adminQuestRemove: (questId) => write("/cmty/admin/quest/remove", { questId }),
  adminGridSave: (grid) => write("/cmty/admin/grid/save", { grid }),
  adminGridRemove: (gridId) => write("/cmty/admin/grid/remove", { gridId }),
  adminSceneGet: (sceneId) => read("/cmty/admin/scene/get", { sceneId }),
  adminGridGet: (gridId) => read("/cmty/admin/grid/get", { gridId }),
  adminSceneCheck: (scene) => write("/cmty/admin/scene/check", { scene }),
  adminSceneSave: (scene) => write("/cmty/admin/scene/save", { scene }),
  adminSceneRemove: (sceneId) => write("/cmty/admin/scene/remove", { sceneId }),
  adminGameParts: () => read("/cmty/admin/game/parts")
};
const EMPTY = {
  community: null,
  canCreate: false,
  boards: [],
  member: null,
  perms: {},
  boardPerms: {},
  myChars: [],
  statSchema: null,
  econ: null,
  pendingGifts: 0,
  lastPostAt: {},
  hasMain: false
};
const MEMBER_DEFAULT_PERMS = /* @__PURE__ */ new Set(["cmty.trade", "cmty.gift"]);
const OC_ONLY_PERMS = /* @__PURE__ */ new Set([
  "cmty.manageChars",
  "cmty.manageItems",
  "cmty.manageGames",
  "cmty.grant",
  "cmty.viewLedger",
  "cmty.manageLabels",
  "cmty.viewStats"
]);
function apply(b) {
  return {
    community: b.community,
    canCreate: !!b.canCreate,
    boards: b.boards ?? [],
    member: b.member ?? null,
    perms: b.perms ?? {},
    boardPerms: b.boardPerms ?? {},
    myChars: b.myChars ?? [],
    statSchema: b.statSchema ?? null,
    econ: b.econ ?? null,
    pendingGifts: b.pendingGifts ?? 0,
    lastPostAt: b.lastPostAt ?? {},
    hasMain: !!b.hasMain
  };
}
const useCommunityStore = create((set, get) => ({
  loaded: false,
  loading: false,
  error: "",
  enabled: true,
  ...EMPTY,
  boardTick: {},
  postTick: {},
  view: { k: "home" },
  stack: [],
  probe: async () => {
    const r2 = await cmty.state();
    set({ enabled: r2 ? r2.enabled !== false : true });
  },
  load: async () => {
    if (get().loading) return;
    set({ loading: true, error: "" });
    const b = await cmty.bootstrap();
    if (!b) {
      set({ loading: false, loaded: true, error: "커뮤니티를 불러오지 못했습니다. 서버 연결을 확인해 주세요.", ...EMPTY });
      return;
    }
    set({ loading: false, loaded: true, error: "", enabled: b.enabled !== false, ...apply(b) });
  },
  refresh: async () => {
    const b = await cmty.bootstrap();
    if (b) set({ enabled: b.enabled !== false, ...apply(b) });
  },
  go: (v2) => set((s) => {
    if (s.view.k === v2.k && JSON.stringify(s.view) === JSON.stringify(v2)) return s;
    return { view: v2, stack: [...s.stack, s.view].slice(-20) };
  }),
  replace: (v2) => set({ view: v2 }),
  back: () => set((s) => {
    const prev = s.stack[s.stack.length - 1];
    return prev ? { view: prev, stack: s.stack.slice(0, -1) } : { view: { k: "home" }, stack: [] };
  }),
  can: (perm) => !!get().perms[perm],
  canBoard: (boardId, perm) => !!get().boardPerms[boardId]?.[perm],
  isStaff: () => {
    const oc2 = get().isOc();
    return Object.entries(get().perms).some(
      ([k2, v2]) => v2 && k2.startsWith("cmty.") && !MEMBER_DEFAULT_PERMS.has(k2) && (oc2 || !OC_ONLY_PERMS.has(k2))
    );
  },
  // 성격 값이 없으면 이 값이 생기기 전 서버다 — 그 시절 커뮤니티는 전부 캐릭터 판이라 oc 로 본다.
  isOc: () => {
    const c = get().community;
    return !!c && c.mode !== "basic";
  },
  bumpBoard: (boardId) => set((s) => ({ boardTick: { ...s.boardTick, [boardId]: (s.boardTick[boardId] ?? 0) + 1 } })),
  bumpPost: (postId) => set((s) => ({ postTick: { ...s.postTick, [postId]: (s.postTick[postId] ?? 0) + 1 } })),
  reset: () => set({ loaded: false, loading: false, error: "", view: { k: "home" }, stack: [], boardTick: {}, postTick: {}, ...EMPTY })
}));
async function postAdmin(path, body = {}) {
  return await postServerJson(path, { token: getAuthToken(), ...body });
}
const useAdminStore = create()((set, get) => ({
  overview: null,
  loading: false,
  error: null,
  busy: null,
  fetchOverview: async () => {
    set({ loading: true, error: null });
    const r2 = await postAdmin("/admin/overview");
    if (r2.ok && r2.summary && r2.users) {
      set({
        overview: {
          summary: r2.summary,
          users: r2.users,
          communityEnabled: r2.communityEnabled,
          communityMode: r2.communityMode,
          saveTroubles: r2.saveTroubles
        },
        loading: false,
        error: null
      });
    } else {
      set({ loading: false, error: r2.error || "불러오지 못했습니다." });
    }
  },
  setCommunityEnabled: async (enabled) => {
    set({ busy: "cmty" });
    const r2 = await postAdmin("/admin/community", { enabled });
    set({ busy: null });
    if (r2.ok) await get().fetchOverview();
    return r2;
  },
  setRole: async (userId, role) => {
    set({ busy: "role:" + userId });
    const r2 = await postAdmin("/admin/role", { userId, role });
    set({ busy: null });
    if (r2.ok) await get().fetchOverview();
    return r2;
  },
  changeUsername: async (userId, username) => {
    set({ busy: "username:" + userId });
    const r2 = await postAdmin("/admin/username", { userId, username });
    set({ busy: null });
    if (r2.ok) await get().fetchOverview();
    return r2;
  },
  transferAdmin: async (userId) => {
    set({ busy: "transfer:" + userId });
    const r2 = await postAdmin("/admin/transfer", { userId });
    set({ busy: null });
    return r2;
  },
  deleteRoom: async (roomId) => {
    set({ busy: "room:" + roomId });
    const r2 = await postAdmin("/admin/room/delete", { roomId });
    set({ busy: null });
    if (r2.ok) await get().fetchOverview();
    return r2;
  },
  clearLobby: async (userId) => {
    set({ busy: "lobby:" + userId });
    const r2 = await postAdmin("/admin/lobby/clear", { userId });
    set({ busy: null });
    if (r2.ok) await get().fetchOverview();
    return r2;
  },
  deleteChars: async (userId) => {
    set({ busy: "chars:" + userId });
    const r2 = await postAdmin("/admin/chars/delete", { userId });
    set({ busy: null });
    if (r2.ok) await get().fetchOverview();
    return r2;
  },
  deletePosts: async (userId) => {
    set({ busy: "posts:" + userId });
    const r2 = await postAdmin("/admin/posts/delete", { userId });
    set({ busy: null });
    if (r2.ok) await get().fetchOverview();
    return r2;
  },
  deleteSessionlogs: async (userId) => {
    set({ busy: "sessionlogs:" + userId });
    const r2 = await postAdmin("/admin/sessionlogs/delete", { userId });
    set({ busy: null });
    if (r2.ok) await get().fetchOverview();
    return r2;
  },
  purgeUser: async (userId) => {
    set({ busy: "purge:" + userId });
    const r2 = await postAdmin("/admin/user/purge", { userId });
    set({ busy: null });
    if (r2.ok) await get().fetchOverview();
    return r2;
  },
  runGc: async () => {
    set({ busy: "gc" });
    const r2 = await postAdmin("/admin/gc");
    set({ busy: null });
    if (r2.ok) await get().fetchOverview();
    return r2;
  },
  reset: () => set({ overview: null, loading: false, error: null, busy: null }),
  exportServer: async () => {
    set({ busy: "export" });
    try {
      const res = await fetch(getServerUrl() + "/admin/export", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ token: getAuthToken() })
      });
      if (!res.ok) {
        const e = await res.json().catch(() => null);
        set({ busy: null });
        return { ok: false, error: e?.error || (e ? "내보내기에 실패했습니다." : outdatedServerError(res.status)) };
      }
      const blob = await res.blob();
      const url2 = URL.createObjectURL(blob);
      const a = document.createElement("a");
      const d = /* @__PURE__ */ new Date();
      const p2 = (n2) => String(n2).padStart(2, "0");
      a.href = url2;
      a.download = `타코야키-서버백업-${d.getFullYear()}${p2(d.getMonth() + 1)}${p2(d.getDate())}.tkserver.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url2);
      set({ busy: null });
      return { ok: true };
    } catch {
      set({ busy: null });
      return { ok: false, error: "서버에 연결할 수 없습니다." };
    }
  },
  importServer: async (file) => {
    set({ busy: "import" });
    try {
      const res = await fetch(getServerUrl() + "/admin/import", {
        method: "POST",
        headers: { "content-type": "application/json", authorization: "Bearer " + getAuthToken() },
        body: file
      });
      const r2 = await res.json().catch(() => null);
      set({ busy: null });
      if (!r2) return { ok: false, error: outdatedServerError(res.status) };
      return r2.ok ? { ok: true, restored: r2.restored } : { ok: false, error: r2.error || "가져오기에 실패했습니다." };
    } catch {
      set({ busy: null });
      return { ok: false, error: "서버에 연결할 수 없습니다." };
    }
  }
}));
function deriveHP(con, siz) {
  return Math.floor((con + siz) / 10);
}
function deriveMP(pow) {
  return Math.floor(pow / 5);
}
function deriveSanMax(cthulhuMythos = 0) {
  return Math.max(0, 99 - cthulhuMythos);
}
function deriveDodge(dex) {
  return Math.floor(dex / 2);
}
function deriveBuildAndDB(str, siz) {
  const sum = str + siz;
  if (sum <= 64) return { db: "-2", build: -2 };
  if (sum <= 84) return { db: "-1", build: -1 };
  if (sum <= 124) return { db: "0", build: 0 };
  if (sum <= 164) return { db: "+1d4", build: 1 };
  if (sum <= 204) return { db: "+1d6", build: 2 };
  const steps = Math.floor((sum - 205) / 80);
  return { db: `+${2 + steps}d6`, build: 3 + steps };
}
function deriveMov(str, dex, siz, age = 30) {
  let mov;
  if (dex < siz && str < siz) mov = 7;
  else if (str > siz && dex > siz) mov = 9;
  else mov = 8;
  if (age >= 80) mov -= 5;
  else if (age >= 70) mov -= 4;
  else if (age >= 60) mov -= 3;
  else if (age >= 50) mov -= 2;
  else if (age >= 40) mov -= 1;
  return Math.max(1, mov);
}
function deriveStats(c, opts = {}) {
  const { db: db2, build } = deriveBuildAndDB(c.STR, c.SIZ);
  return {
    hpMax: deriveHP(c.CON, c.SIZ),
    mpMax: deriveMP(c.POW),
    sanStart: c.POW,
    db: db2,
    build,
    mov: deriveMov(c.STR, c.DEX, c.SIZ, opts.age ?? 30),
    dodge: deriveDodge(c.DEX)
  };
}
function sheetText(v2) {
  return typeof v2 === "string" ? v2 : "";
}
function sheetRows(v2) {
  if (!Array.isArray(v2)) return [];
  return v2.filter((r2) => !!r2 && typeof r2 === "object" && !Array.isArray(r2));
}
function sheetCells(v2, rows, cols) {
  const src = Array.isArray(v2) ? v2 : [];
  const rowCount = Math.max(rows, src.length);
  return Array.from({ length: rowCount }, (_, r2) => {
    const line = Array.isArray(src[r2]) ? src[r2] : [];
    return Array.from({ length: Math.max(cols, line.length) }, (_2, c) => sheetText(line[c]));
  });
}
function sheetNum(v2, fallback = 0) {
  return typeof v2 === "number" && Number.isFinite(v2) ? v2 : fallback;
}
function sheetBagOf(extra, rulesetId) {
  const v2 = extra && rulesetId ? extra[rulesetId] : void 0;
  return v2 && typeof v2 === "object" ? v2 : {};
}
function findSheetField(schema, key) {
  if (!schema || !key) return void 0;
  for (const sec of schema.sections) {
    const f2 = sec.fields.find((x) => x.key === key);
    if (f2) return f2;
  }
  return void 0;
}
function sheetGauge(bag, field) {
  const declared = Math.max(0, sheetNum(field?.max, 0));
  const v2 = bag && field ? bag[field.key] : void 0;
  if (!v2 || typeof v2 !== "object") return { cur: declared, max: declared };
  const g = v2;
  const max2 = Math.max(0, sheetNum(g.max, declared));
  return { cur: Math.max(0, sheetNum(g.cur, max2)), max: max2 };
}
function activeHeadshot(p2) {
  const i = p2.currentExpression ?? 0;
  const linked = p2.headshots?.[i];
  return linked || p2.headshot;
}
function activeStanding(p2) {
  if (p2.visibility === "hidden") return void 0;
  const s = p2.standings;
  if (!s || s.length === 0) return void 0;
  const i = Math.max(0, Math.min(p2.currentExpression ?? 0, s.length - 1));
  return s[i];
}
let socket = null;
let listenersBound = false;
function getSocket() {
  return socket;
}
async function loadOlderChat() {
  const s = socket;
  const chat = useChatStore.getState();
  if (!s || chat.olderDone) return 0;
  const epoch = chat.historyEpoch;
  const roomId = useNetStore.getState().roomId;
  const cur = chat.olderCursor && "part" in chat.olderCursor ? chat.olderCursor : null;
  const res = await olderChat(s, cur, OLDER_CHAT_PAGE);
  if (!res.ok) throw new Error(res.error);
  const pool = res.data.avatarPool;
  const hydrated = pool && pool.length && pool.some(isAssetRef) ? await Promise.all(pool.map((a) => fetchAssetDataUrl(a))) : pool;
  const messages = unpackAvatars(res.data.messages, hydrated).map(freezeIdentity);
  if (useChatStore.getState().historyEpoch !== epoch || useNetStore.getState().roomId !== roomId) return 0;
  const before = useChatStore.getState().older.length;
  useChatStore.getState().prependOlder(messages, res.data.cursor);
  return useChatStore.getState().older.length - before;
}
let lastJoin = null;
let roomSendGen = 0;
function captureRoomSend() {
  return { rid: useNetStore.getState().roomId, gen: roomSendGen };
}
function roomSendValid(t2, withGen = false) {
  if (t2.rid === null || useNetStore.getState().roomId !== t2.rid) return false;
  return !withGen || roomSendGen === t2.gen;
}
let rejoinAttempts = 0;
let rejoinTimer = null;
function attemptRejoin() {
  if (!socket || !lastJoin) return;
  if (!useNetStore.getState().roomId) return;
  void joinRoom(socket, lastJoin).then((res) => {
    if (res.ok) {
      rejoinAttempts = 0;
      applyJoined(res.data);
      return;
    }
    rejoinAttempts++;
    if (rejoinAttempts < 4 && socket?.connected) {
      if (rejoinTimer) clearTimeout(rejoinTimer);
      rejoinTimer = setTimeout(attemptRejoin, 2500);
    } else {
      rejoinAttempts = 0;
      useNetStore.setState({
        status: "error",
        error: "호스트가 응답하지 않아요. 잠시 뒤 ‘재접속’을 눌러 주세요."
      });
    }
  });
}
let lastConnectError = null;
let sheetEditTimer = null;
let sheetEditPending = null;
function friendlyConnError(msg) {
  if (!msg) return null;
  const m2 = msg.toLowerCase();
  if (m2.includes("auth")) return null;
  if (m2.includes("websocket"))
    return "웹소켓이 막혀 있어요(방화벽·VPN). ‘인터넷 공유’ 주소를 확인하세요.";
  if (m2.includes("xhr") || m2.includes("poll") || m2.includes("econnrefused") || m2.includes("failed"))
    return "서버에 닿지 못했어요. 주소와 호스트 실행 상태를 확인하세요.";
  if (m2.includes("timeout")) return "서버 응답이 없어요. 주소·호스트 실행 상태를 확인하세요.";
  return msg;
}
function connectFailMessage() {
  const base = "서버에 연결할 수 없습니다. 서버 주소·실행 상태를 확인하세요.";
  return lastConnectError ? `${base}
사유: ${lastConnectError}` : base;
}
const typingTimers = {};
function clearTypingTimers() {
  for (const k2 of Object.keys(typingTimers)) {
    clearTimeout(typingTimers[k2]);
    delete typingTimers[k2];
  }
}
let unsubChar = null;
let publishTimer = null;
let lastHeavy = "";
let lastExpr = -1;
let publishSeq = 0;
let pendingForce = false;
let unsubAppearance = null;
let appearanceTimer = null;
let lastAppearanceKey = "";
let unsubPersist = null;
let persistTimer = null;
let reconcilingLibrary = false;
let lastActiveKey = "";
let lastIdSet = /* @__PURE__ */ new Set();
function characterStats(c) {
  const rsState = useRulesetStore.getState();
  const kind = characterSheetKind(rsState, c);
  if (kind === "custom") {
    const schema = resolveRuleset(rsState, c.rulesetId)?.sheet;
    const map = schema?.tokenStats;
    const bag = sheetBagOf(c.extra, c.rulesetId);
    const gauge = (key) => {
      const f2 = findSheetField(schema, key);
      return f2 ? sheetGauge(bag, f2) : { cur: 0, max: 0 };
    };
    const hp = gauge(map?.hp);
    const mp = gauge(map?.mp);
    const san = gauge(map?.san);
    return { hp: hp.cur, hpMax: hp.max, mp: mp.cur, mpMax: mp.max, san: san.cur, sanMax: san.max };
  }
  if (kind === "insane") {
    const ins = c.extra?.insane ?? {};
    const life = ins.life ?? { cur: 6, max: 6 };
    const spirit = ins.spirit ?? { cur: 6, max: 6 };
    return { hp: life.cur, hpMax: life.max, mp: spirit.cur, mpMax: spirit.max, san: 0, sanMax: 0 };
  }
  if (kind !== "coc") {
    return { hp: c.status.hp, hpMax: c.status.hp, mp: c.status.mp, mpMax: c.status.mp, san: 0, sanMax: 0 };
  }
  const mythos = c.skills.find((s) => s.name === "크툴루 신화")?.value ?? 0;
  const age = typeof c.info.age === "number" ? c.info.age : Number(c.info.age) || 30;
  const d = deriveStats(c.characteristics, { age });
  return {
    hp: c.status.hp,
    hpMax: c.derived?.hpMax ?? d.hpMax,
    mp: c.status.mp,
    mpMax: c.derived?.mpMax ?? d.mpMax,
    san: c.status.san,
    sanMax: deriveSanMax(mythos),
    // 상태 이상(토큰 마커) — true 일 때만 보내 페이로드를 줄인다.
    majorWound: c.status.majorWound || void 0,
    dying: c.status.dying || void 0,
    tempInsane: c.status.tempInsane || void 0,
    indefInsane: c.status.indefInsane || void 0
  };
}
function sharedSubset(c) {
  return {
    charId: c.id,
    name: c.info.name,
    color: c.color,
    // 이름색 우선순위: 캐릭터별 이름색 > 계정 단위 '내 이름색'. 한 사람이 NPC 여럿을 굴려도
    // 캐릭터마다 다른 색으로 구분되게 캐릭터 쪽이 이긴다(미설정 캐릭터는 예전 그대로 계정색).
    nameColor: c.nameColor || useUIStore.getState().nameColor || void 0,
    headshot: c.portrait.headshot,
    standings: c.portrait.standings,
    headshots: c.portrait.headshots,
    currentExpression: c.portrait.currentExpression,
    standingHeight: c.portrait.standingHeight,
    // VN 무대 스탠딩 표시 높이(px) 동기화
    vnFrame: c.portrait.vnFrame,
    standingAdjust: c.portrait.standingAdjust,
    // 대사창 이미지 자리(가운데/왼쪽·오른쪽 액자) 동기화
    visibility: c.visibility,
    stats: characterStats(c),
    // 프로필(자기소개·배너·링크·색)은 캐릭터 착용 여부와 무관한 계정 정보 — 항상 계정에서.
    bio: useAuthStore.getState().account?.bio || void 0,
    banner: useAuthStore.getState().account?.banner || void 0,
    links: useAuthStore.getState().account?.links,
    profileTheme: useAuthStore.getState().account?.profileTheme
  };
}
const OWNER_COLOR = "#8b93a7";
function ownerSubset() {
  const acct = useAuthStore.getState().account;
  return {
    charId: "owner",
    // 캐릭터 미착용 발화 — 프로필 닉네임·사진으로 표시.
    name: acct?.nickname || acct?.username || "오너",
    color: OWNER_COLOR,
    nameColor: useUIStore.getState().nameColor || void 0,
    // 플레이어 단위 이름색
    headshot: acct?.avatar || void 0,
    standings: [],
    currentExpression: 0,
    visibility: "public",
    stats: void 0,
    bio: acct?.bio || void 0,
    // 계정 자기소개(프로필 팝업용)
    banner: acct?.banner || void 0,
    links: acct?.links,
    profileTheme: acct?.profileTheme
  };
}
function identitySubset() {
  const cs = useCharacterStore.getState();
  const charId = cs.speakingAs;
  if (charId && cs.characters[charId]) return sharedSubset(cs.characters[charId]);
  return ownerSubset();
}
function publishCharacter(force) {
  void publishCharacterAsync(force);
}
async function publishCharacterAsync(force) {
  if (!socket) return;
  const seq2 = ++publishSeq;
  if (force) pendingForce = true;
  const sub = identitySubset();
  if (Array.isArray(sub.standings) && sub.standings.some((s) => typeof s === "string" && s.startsWith("data:"))) {
    sub.standings = await Promise.all(sub.standings.map((s) => uploadAsset(s)));
  }
  if (!socket) return;
  if (seq2 !== publishSeq) return;
  const { currentExpression, ...heavy } = sub;
  const heavyKey = JSON.stringify(heavy);
  if (force || pendingForce || heavyKey !== lastHeavy) {
    lastHeavy = heavyKey;
    lastExpr = currentExpression;
    pendingForce = false;
    updateCharacter(socket, sub);
  } else if (currentExpression !== lastExpr) {
    lastExpr = currentExpression;
    updateExpression(socket, currentExpression);
  }
}
function publishIdentityNow() {
  if (!socket) return;
  const { standings: _standings, ...ident } = identitySubset();
  updateIdentity(socket, ident);
}
function dropIdentityIfNotInRoom(listKnown) {
  if (!listKnown) return;
  const st = useNetStore.getState();
  if (!st.self) return;
  const worn = useCharacterStore.getState().speakingAs;
  if (!worn || st.roomCharIds.includes(worn)) return;
  st.setIdentity(null);
}
let identityCheckTimer = null;
let identityRetries = 0;
let nameColorPubTimer = null;
function verifyIdentitySoon() {
  if (identityCheckTimer) clearTimeout(identityCheckTimer);
  identityRetries = 0;
  const check = () => {
    identityCheckTimer = null;
    if (!socket) return;
    const st = useNetStore.getState();
    const me2 = st.self?.playerId;
    if (!me2) return;
    const want = useCharacterStore.getState().speakingAs ?? "owner";
    if (st.roster[me2]?.charId === want) return;
    if (identityRetries >= 2) return;
    identityRetries++;
    publishIdentityNow();
    identityCheckTimer = setTimeout(check, 2e3);
  };
  identityCheckTimer = setTimeout(check, 2e3);
}
function startCharSync() {
  lastHeavy = "";
  lastExpr = -1;
  publishCharacter(true);
  if (unsubChar) return;
  unsubChar = useCharacterStore.subscribe(() => {
    if (publishTimer) clearTimeout(publishTimer);
    publishTimer = setTimeout(() => publishCharacter(false), 250);
  });
}
function stopCharSync() {
  if (publishTimer) {
    clearTimeout(publishTimer);
    publishTimer = null;
  }
  if (unsubChar) {
    unsubChar();
    unsubChar = null;
  }
  lastHeavy = "";
  lastExpr = -1;
  pendingForce = false;
  if (identityCheckTimer) {
    clearTimeout(identityCheckTimer);
    identityCheckTimer = null;
  }
}
function currentAppearance() {
  const s = useUIStore.getState();
  return { theme: s.theme, accent: s.accent, uiAccent: s.uiAccent, diceStyle: s.diceStyle };
}
function appearanceKey() {
  return JSON.stringify(currentAppearance());
}
function applyRoomAppearance(ap) {
  useUIStore.getState().setAppearanceLock(toAppearanceLock(ap));
}
function startAppearanceSync() {
  if (unsubAppearance) return;
  lastAppearanceKey = appearanceKey();
  unsubAppearance = useUIStore.subscribe(() => {
    const k2 = appearanceKey();
    if (k2 === lastAppearanceKey) return;
    lastAppearanceKey = k2;
    useUIStore.getState().setAppearanceLock(toAppearanceLock(currentAppearance()));
    if (appearanceTimer) clearTimeout(appearanceTimer);
    appearanceTimer = setTimeout(() => {
      if (socket) setAppearance(socket, currentAppearance());
    }, 120);
  });
}
function stopAppearanceSync() {
  if (appearanceTimer) {
    clearTimeout(appearanceTimer);
    appearanceTimer = null;
  }
  if (unsubAppearance) {
    unsubAppearance();
    unsubAppearance = null;
  }
  lastAppearanceKey = "";
}
function seedAppearance() {
  if (!socket || useNetStore.getState().self?.role !== "GM") return;
  useUIStore.getState().setAppearanceLock(toAppearanceLock(currentAppearance()));
  setAppearance(socket, currentAppearance());
}
function syncPersistBaseline() {
  const st = useCharacterStore.getState();
  lastIdSet = new Set(Object.keys(st.characters));
  const active2 = activeCharacter(st);
  lastActiveKey = active2 ? JSON.stringify(active2) : "";
}
function startCharPersist() {
  if (unsubPersist) return;
  syncPersistBaseline();
  unsubPersist = useCharacterStore.subscribe(() => {
    if (!socket || reconcilingLibrary) return;
    const st = useCharacterStore.getState();
    const ids = new Set(Object.keys(st.characters));
    for (const id2 of lastIdSet) if (!ids.has(id2)) deleteCharacter(socket, id2);
    lastIdSet = ids;
    const active2 = activeCharacter(st);
    if (!active2) return;
    const key = JSON.stringify(active2);
    if (key === lastActiveKey) return;
    lastActiveKey = key;
    if (persistTimer) clearTimeout(persistTimer);
    persistTimer = setTimeout(() => {
      persistTimer = null;
      if (socket && !reconcilingLibrary) saveCharacter(socket, active2);
    }, 600);
  });
}
function stopCharPersist() {
  if (persistTimer) {
    clearTimeout(persistTimer);
    persistTimer = null;
  }
  if (unsubPersist) {
    unsubPersist();
    unsubPersist = null;
  }
  reconcilingLibrary = false;
  lastActiveKey = "";
  lastIdSet = /* @__PURE__ */ new Set();
}
const ROOM_WINDOW_KEYS = [
  "sheet",
  "sheetview",
  "characters",
  "handout",
  "participants",
  "library",
  "bgm",
  "decor",
  "bookmarks",
  "choice",
  "madness",
  "deck"
];
function closeRoomWindows() {
  const ui2 = useUIStore.getState();
  for (const k2 of ROOM_WINDOW_KEYS) ui2.closeWindow(k2);
  for (const k2 of Object.keys(ui2.windows)) if (k2.startsWith("sheet:")) ui2.closeWindow(k2);
  const detachedChats = Object.keys(usePopoutStore.getState().popped).filter((id2) => id2.startsWith("chat:"));
  if (detachedChats.length) {
    void __vitePreload(() => import("./popout-tS9LwmkN.js"), true ? __vite__mapDeps([0,1,2,3,4,5,6,7,8]) : void 0, import.meta.url).then((m2) => {
      for (const id2 of detachedChats) m2.closePanelPopout(id2);
    });
  }
}
function handleClosed(reason) {
  lastJoin = null;
  roomSendGen++;
  stopCharSync();
  stopCharPersist();
  stopAppearanceSync();
  useUIStore.getState().setAppearanceLock(null);
  useChatStore.getState().setTransport(null);
  useHandoutStore.getState().reset();
  useHandoutStore.getState().setTransport(null);
  useDeckStore.getState().reset();
  useDeckStore.getState().setTransport(null);
  useMapStore.getState().reset();
  useMapStore.getState().setTransport(null);
  useBgmStore.getState().reset();
  useCombatStore.getState().applyState(null);
  useCombatStore.getState().setTransport(null);
  clearTypingTimers();
  closeRoomWindows();
  useNetStore.setState({
    status: "idle",
    error: reason,
    roomId: null,
    code: null,
    roomTitle: "",
    self: null,
    participants: [],
    roster: {},
    charPool: {},
    stageActorId: null,
    typing: [],
    viewedSheets: {},
    viewingPlayerId: null,
    roomCharIds: [],
    roomCutIn: void 0,
    roomCutImages: {},
    roomDimColor: void 0,
    roomMadness: null,
    roomLocked: false,
    roomLuckEnabled: true,
    roomVnOverlay: false,
    roomPlObjects: false,
    roomPlObjectsSupported: false,
    roomGmSeeWhispers: false,
    roomOwnerId: "",
    roomGmIds: []
  });
  useUIStore.getState().setScreen("lobby");
}
function ensureSocket() {
  if (!socket) {
    socket = connect();
    bindListeners(socket);
  }
  return socket;
}
function resetSocket() {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
  listenersBound = false;
}
function ensureConnected(s) {
  if (s.connected) return Promise.resolve(true);
  return new Promise((resolve) => {
    const cleanup = () => {
      clearTimeout(timer2);
      s.off("connect", onConnect);
      s.off("connect_error", onError);
    };
    const onConnect = () => {
      cleanup();
      resolve(true);
    };
    // tk: 서버가 잠들어 있다 깨어나는 동안(첫 접속) 연결 오류가 한두 번 나는 건 정상 — 자동 재접속 중이면 기다린다(최대 30초).
    // 예전엔 첫 오류에 바로 포기해 로비에 "아직 세션이 없습니다"가 떴다.
    const onError = () => {
      if (s.active) return;
      cleanup();
      resolve(false);
    };
    const timer2 = setTimeout(() => {
      cleanup();
      resolve(false);
    }, 3e4);
    s.once("connect", onConnect);
    s.on("connect_error", onError);
  });
}
function hydrateMapBackground(mapId, bg2) {
  if (!bg2 || !isAssetRef(bg2.image)) return;
  const ref = bg2.image;
  void fetchAssetDataUrl(ref).then((image) => {
    if (image === ref) return;
    const cur = useMapStore.getState().maps[mapId]?.background;
    if (cur && cur.image === ref) useMapStore.getState().setBackgroundLocal(mapId, { ...bg2, image });
  });
}
function hydrateMapBackdrop(mapId, backdrop) {
  if (!backdrop || !isAssetRef(backdrop.image)) return;
  const ref = backdrop.image;
  void fetchAssetDataUrl(ref).then((image) => {
    if (image === ref) return;
    const cur = useMapStore.getState().maps[mapId]?.backdrop;
    if (cur && cur.image === ref) useMapStore.getState().setBackdropLocal(mapId, { ...backdrop, image });
  });
}
function applyHandoutHydrated(h) {
  useHandoutStore.getState().upsertLocal(h);
  if (hasAssetRef(h)) void hydrateAssetsDeep(h).then((hh2) => useHandoutStore.getState().upsertLocal(hh2));
}
function applyTokenHydrated(mapId, token) {
  useMapStore.getState().upsertTokenLocal(mapId, token);
  if (!hasAssetRef(token)) return;
  void hydrateAssetsDeep(token).then((t2) => {
    const st = useMapStore.getState();
    const cur = (mapId === GLOBAL_MAP_ID ? st.globalTokens : st.maps[mapId]?.tokens ?? []).find(
      (x) => x.id === token.id
    );
    if (!cur) return;
    const patch = {};
    if (cur.image === token.image && t2.image !== token.image) patch.image = t2.image;
    if (cur.backImage === token.backImage && t2.backImage !== token.backImage) patch.backImage = t2.backImage;
    if (cur.hoverImage === token.hoverImage && t2.hoverImage !== token.hoverImage)
      patch.hoverImage = t2.hoverImage;
    if (cur.pressImage === token.pressImage && t2.pressImage !== token.pressImage)
      patch.pressImage = t2.pressImage;
    if (cur.images === token.images && t2.images !== token.images) patch.images = t2.images;
    if (cur.sounds === token.sounds && t2.sounds !== token.sounds) patch.sounds = t2.sounds;
    if (Object.keys(patch).length > 0) st.upsertTokenLocal(mapId, { ...cur, ...patch });
  });
}
function applyVnBgHydrated(mapId, image) {
  useMapStore.getState().setVnBackgroundLocal(mapId, image);
  if (isAssetRef(image)) {
    const ref = image;
    void fetchAssetDataUrl(ref).then((img) => {
      if (img !== ref && useMapStore.getState().maps[mapId]?.vnBackground === ref)
        useMapStore.getState().setVnBackgroundLocal(mapId, img);
    });
  }
}
function applyVnLayersHydrated(mapId, layers) {
  useMapStore.getState().setVnLayersLocal(mapId, layers);
  if (hasAssetRef(layers))
    void hydrateAssetsDeep(layers).then((ls) => useMapStore.getState().setVnLayersLocal(mapId, ls));
}
function setCutInLocal(image, level) {
  if (level) {
    useNetStore.setState((st) => {
      const next = { ...st.roomCutImages };
      if (image) next[level] = image;
      else delete next[level];
      return { roomCutImages: next };
    });
  } else {
    useNetStore.setState({ roomCutIn: image || void 0 });
  }
}
function applyCutInHydrated(image, level) {
  setCutInLocal(image, level);
  if (isAssetRef(image)) {
    const ref = image;
    void fetchAssetDataUrl(ref).then((img) => {
      if (img !== ref) setCutInLocal(img, level);
    });
  }
}
function hydrateRosterStandings(ch2, attempt = 0) {
  if (isMobile()) return;
  if (!Array.isArray(ch2.standings) || !ch2.standings.some(isAssetRef)) return;
  const pid = ch2.playerId;
  void Promise.all(ch2.standings.map((s) => fetchAssetDataUrl(s))).then((standings) => {
    useNetStore.setState((st) => {
      const cur = st.roster[pid];
      if (!cur || cur.standings !== ch2.standings) return {};
      return { roster: { ...st.roster, [pid]: { ...cur, standings } } };
    });
    if (standings.some(isAssetRef) && attempt < 3) {
      setTimeout(() => {
        const cur = useNetStore.getState().roster[pid];
        if (cur) hydrateRosterStandings(cur, attempt + 1);
      }, 2e3 * (attempt + 1));
    }
  });
}
function hydrateMapAssets(m2) {
  hydrateMapBackground(m2.id, m2.background);
  hydrateMapBackdrop(m2.id, m2.backdrop);
  for (const t2 of m2.tokens) if (hasAssetRef(t2)) applyTokenHydrated(m2.id, t2);
  if (isAssetRef(m2.vnBackground)) applyVnBgHydrated(m2.id, m2.vnBackground);
  if (m2.vnLayers && hasAssetRef(m2.vnLayers)) applyVnLayersHydrated(m2.id, m2.vnLayers);
}
useMapStore.subscribe((s, prev) => {
  if (s.activeMapId === prev.activeMapId) return;
  const m2 = s.maps[s.activeMapId];
  if (m2) hydrateMapAssets(m2);
});
function applyRoomContent(room) {
  useMapStore.getState().applySnapshot(room.maps, room.activeMapId, room.globalTokens);
  useMapStore.getState().setSaveSlots(room.saveSlots ?? []);
  for (const t2 of room.globalTokens ?? []) if (hasAssetRef(t2)) applyTokenHydrated(GLOBAL_MAP_ID, t2);
  for (const m2 of room.maps) {
    if (isMobile() && m2.id !== room.activeMapId) continue;
    hydrateMapAssets(m2);
  }
  useHandoutStore.getState().applySnapshot(room.handouts);
  useDeckStore.getState().applySnapshot(room.decks ?? []);
  if (room.decks?.length && hasAssetRef(room.decks))
    void hydrateAssetsDeep(room.decks).then((ds) => {
      for (const d of ds) useDeckStore.getState().hydrateLocal(d);
    });
  for (const h of room.handouts) if (hasAssetRef(h)) applyHandoutHydrated(h);
  applyRoomAppearance(room.appearance);
  useBgmStore.getState().beginSession();
  useBgmStore.getState().applyState(room.bgm);
  useCombatStore.getState().applyState(room.combat);
  useChatStore.getState().applyChannels(room.channels);
  useNetStore.setState({
    roomCutIn: room.cutInImage,
    roomCutImages: room.cutInImages ?? {},
    roomDimColor: room.dimColor,
    roomMadness: room.madnessTables ?? null,
    roomLocked: room.locked === true,
    roomLuckEnabled: room.luckEnabled !== false,
    roomVnOverlay: room.vnOverlay === true,
    roomPlObjects: room.plObjects === true,
    // 필드 유무가 곧 서버 지원 여부 — 신서버는 항상 불리언으로 싣고, 구서버 스냅샷엔 아예 없다.
    roomPlObjectsSupported: typeof room.plObjects === "boolean",
    roomGmSeeWhispers: room.gmSeeWhispers === true,
    roomCharIds: room.charRoomIds ?? [],
    // 이미 고른 선택지 잠금 복원 — 없으면 재입장한 사람에게 버튼이 다시 열리고,
    // 눌러 본 항목이 낙관 잠금 때문에 '선택했습니다'로 잘못 남는다(서버는 조용히 거절한다).
    choiceLocks: room.choiceLocks ?? {},
    visualCards: room.visualCards ?? [],
    cardTrigger: null
    // 입장/재싱크 시 직전 재생 트리거 폐기 — 재입장 때 마지막 카드가 다시 재생되지 않게
  });
  if (isAssetRef(room.cutInImage)) applyCutInHydrated(room.cutInImage);
  for (const [lv, img] of Object.entries(room.cutInImages ?? {}))
    if (isAssetRef(img)) applyCutInHydrated(img, lv);
  dropIdentityIfNotInRoom(Array.isArray(room.charRoomIds));
}
function freezeIdentity(m2) {
  if (m2.npc) return m2;
  if (m2.avatar !== void 0 && m2.nameColor !== void 0 && m2.standing !== void 0) return m2;
  const st = useNetStore.getState();
  const live = m2.playerId ? st.roster[m2.playerId] : void 0;
  const pooled = m2.charId && m2.playerId ? live && live.charId === m2.charId ? live : st.charPool[charPoolKey(m2.playerId, m2.charId)] : void 0;
  const ch2 = pooled ?? live;
  if (!ch2) return m2;
  const nick = st.participants.find((p2) => p2.playerId === m2.playerId)?.nick;
  const nameMatches = !!pooled || !m2.author || (ch2.name || nick || "") === m2.author;
  return {
    ...m2,
    avatar: m2.avatar ?? (nameMatches ? activeHeadshot(ch2) : void 0),
    nameColor: m2.nameColor ?? (nameMatches ? ch2.nameColor : void 0),
    standing: m2.standing ?? (nameMatches ? activeStanding(ch2) : void 0),
    // 높이는 반드시 그림과 같은 조건으로 함께 각인한다 — 따로 놀면 남의 높이로 늘어난 그림이 나온다.
    standingHeight: m2.standingHeight ?? (nameMatches ? ch2.standingHeight : void 0)
  };
}
function unpackAvatars(messages, pool) {
  if (!pool || !pool.length) return messages;
  return messages.map((m2) => {
    if (typeof m2.avatarRef !== "number") return m2;
    const a = pool[m2.avatarRef];
    return a ? { ...m2, avatar: a } : m2;
  });
}
function applyJoined(data) {
  const switchingRoom = useNetStore.getState().roomId !== data.room.id;
  if (switchingRoom) useCharacterStore.getState().setSpeakingAs(null);
  const roster = {};
  for (const ch2 of data.room.characters) roster[ch2.playerId] = ch2;
  roster[data.self.playerId] = {
    playerId: data.self.playerId,
    ...identitySubset()
  };
  const charPool = {};
  for (const ch2 of data.room.charPool ?? []) {
    const k2 = charPoolKey(ch2.playerId, ch2.charId);
    if (k2) charPool[k2] = ch2;
  }
  for (const ch2 of Object.values(roster)) {
    const k2 = charPoolKey(ch2.playerId, ch2.charId);
    if (k2 && !charPool[k2]) charPool[k2] = ch2;
  }
  useNetStore.setState({
    status: "connected",
    error: null,
    roomId: data.room.id,
    code: data.room.code,
    roomTitle: data.room.title ?? "",
    roomOwnerId: data.room.ownerId ?? "",
    roomGmIds: data.room.gmIds ?? [],
    // 옛 서버는 안 보낸다 — 그때는 소유자 한 명이 GM 이다
    self: data.self,
    participants: data.room.participants,
    roster,
    charPool
  });
  for (const ch2 of data.room.characters) hydrateRosterStandings(ch2);
  const chat = useChatStore.getState();
  if (switchingRoom) chat.loadRemote([]);
  const loadHistory = (pool2) => {
    chat.loadRemote(unpackAvatars(data.room.messages, pool2).map(freezeIdentity));
    chat.setServerArchive("archived" in data.room);
    chat.setHasArchive(data.room.archived === true);
  };
  const pool = data.room.avatarPool;
  if (pool && pool.some(isAssetRef)) void Promise.all(pool.map((a) => fetchAssetDataUrl(a))).then(loadHistory);
  else loadHistory(pool);
  chat.setTransport({
    // 채팅 이미지는 삽입 시점(DecorateBar)에 이미 자산 참조([img=asset:])로 외부화되므로 전송은 동기·순서 보존
    // (발화 정체성 스탬프·메시지 순서가 비동기 업로드에 밀리지 않음).
    send: (req) => socket && sendChat(socket, req),
    // 이후 전송은 서버 경유
    roll: (req) => socket && sendRoll(socket, req),
    // 시트 주사위·광기 중계
    editMessage: (id2, text) => socket && editChat(socket, id2, text),
    // 채팅 수정
    deleteMessage: (id2) => socket && deleteChat(socket, id2),
    // 채팅 삭제(GM)
    createGroup: (name, members) => socket && createChannel(socket, name, members),
    removeGroup: (id2) => socket && removeChannel(socket, id2)
  });
  startCharSync();
  startCharPersist();
  useHandoutStore.getState().setTransport({
    // 핸드아웃 이미지(대용량)도 자산 업로드 후 참조로 송출 — 스냅샷/방송에서 base64 제거.
    // 서버가 수신 시점의 '현재 방'에 귀속시키므로, 업로드 중 방을 옮기면 송출을 버린다(다른 방 오염 방지).
    upsert: (req) => {
      if (!socket) return;
      const tok = captureRoomSend();
      void uploadAssetsDeep(req).then((r2) => {
        if (socket && roomSendValid(tok)) upsertHandout(socket, r2);
      });
    },
    remove: (id2) => socket && deleteHandout(socket, id2),
    focus: (id2) => socket && focusHandout(socket, id2),
    reorder: (id2, beforeId) => socket && reorderHandout(socket, id2, beforeId)
  });
  useDeckStore.getState().setTransport({
    upsert: (req) => {
      if (!socket) return;
      const tok = captureRoomSend();
      void uploadAssetsDeep(req).then((r2) => {
        if (socket && roomSendValid(tok)) upsertDeck(socket, r2);
      });
    },
    remove: (id2) => socket && deleteDeck(socket, id2),
    shuffle: (id2) => socket && shuffleDeck(socket, id2),
    draw: (id2, count, secret) => socket && drawDeck(socket, id2, count, secret)
  });
  const toPlPlaceReq = (req) => ({
    mapId: req.mapId,
    id: req.id,
    x: req.x,
    y: req.y,
    size: req.size,
    w: req.w,
    h: req.h,
    rotation: req.rotation,
    label: req.label,
    color: req.color,
    image: req.image,
    images: req.images,
    flipX: req.flipX,
    layer: req.layer
  });
  useMapStore.getState().setTransport({
    // 토큰 이미지(NPC·이미지 오브젝트)도 자산 업로드 후 참조로 송출.
    // 업로드 중 방을 옮기면 송출을 버린다(핸드아웃과 동일) — 특히 통합 레이어 토큰은 서버가 방 무관하게
    // 받아 주므로, 가드가 없으면 이전 방에서 시작한 upsert 가 새 방에 유령 토큰을 만든다.
    upsert: (req) => {
      if (!socket) return;
      const tok = captureRoomSend();
      if (useNetStore.getState().self?.role === "PL") {
        void uploadAssetsDeep(toPlPlaceReq(req)).then((r2) => {
          if (socket && roomSendValid(tok)) placeTokenPl(socket, r2);
        });
        return;
      }
      void uploadAssetsDeep(req).then((r2) => {
        if (socket && roomSendValid(tok)) upsertToken(socket, r2);
      });
    },
    move: (req) => socket && moveToken(socket, req),
    rotate: (mapId, id2, rotation) => socket && rotateToken(socket, mapId, id2, rotation),
    resize: (mapId, id2, size) => socket && resizeToken(socket, mapId, id2, size),
    imageIndex: (mapId, id2, index2) => socket && setTokenImageIndex(socket, mapId, id2, index2),
    remove: (mapId, id2) => socket && removeToken(socket, mapId, id2),
    reorder: (mapId, id2, req) => socket && reorderToken(socket, mapId, id2, req),
    setBackground: (mapId, bg2) => {
      if (!socket) return;
      if (bg2 && typeof bg2.image === "string" && bg2.image.startsWith("data:")) {
        void uploadAsset(bg2.image).then((image) => {
          if (socket) setBackground(socket, mapId, { ...bg2, image });
        });
      } else {
        setBackground(socket, mapId, bg2);
      }
    },
    setVnBackground: (mapId, image) => {
      if (!socket) return;
      if (typeof image === "string" && image.startsWith("data:")) {
        void uploadAsset(image).then((img) => {
          if (socket) setVnBackground(socket, mapId, img);
        });
      } else {
        setVnBackground(socket, mapId, image);
      }
    },
    setVnBgBlur: (mapId, blur) => {
      if (socket) setVnBgBlur(socket, mapId, blur);
    },
    setVnLayers: (mapId, layers) => {
      if (!socket) return;
      void uploadAssetsDeep(layers).then((ls) => {
        if (socket) setVnLayers(socket, mapId, ls);
      });
    },
    setBgColor: (mapId, color) => socket && setMapBgColor(socket, mapId, color),
    setBackdrop: (mapId, backdrop) => {
      if (!socket) return;
      if (backdrop && typeof backdrop.image === "string" && backdrop.image.startsWith("data:")) {
        void uploadAsset(backdrop.image).then((image) => {
          if (socket) setMapBackdrop(socket, mapId, { ...backdrop, image });
        });
      } else {
        setMapBackdrop(socket, mapId, backdrop);
      }
    },
    setGrid: (mapId, grid) => socket && setGrid(socket, mapId, grid),
    setMapMeta: (mapId, meta) => socket && setMapMeta(socket, mapId, meta),
    setLayerVis: (mapId, hidden) => socket && setMapLayerVis(socket, mapId, hidden),
    setMapBgm: (mapId, op) => socket && setMapBgm(socket, mapId, op),
    createMap: (name, baseMapId) => socket && createMap(socket, name, baseMapId),
    duplicateMap: (mapId) => socket && duplicateMap(socket, mapId),
    saveSlot: (name) => socket && saveSlot(socket, name),
    loadSlot: (slotId) => socket && loadSlot(socket, slotId),
    deleteSlot: (slotId) => socket && deleteSlot(socket, slotId),
    importMaps: (maps, globalTokens) => {
      if (!socket) return Promise.resolve(false);
      const tok = captureRoomSend();
      return uploadAssetsDeep({ maps, globalTokens: globalTokens ?? [] }).then((p2) => {
        if (!socket || !roomSendValid(tok)) return false;
        if (hasDataUrl(p2)) {
          void alertDialog("이미지를 호스트에 올리지 못해 맵세트 가져오기를 멈췄습니다. 잠시 뒤 다시 시도해 주세요.");
          return false;
        }
        importMaps(socket, p2.maps, p2.globalTokens);
        return true;
      });
    },
    deleteMap: (mapId) => socket && deleteMap(socket, mapId),
    renameMap: (mapId, name) => socket && renameMap(socket, mapId, name),
    activateMap: (mapId) => socket && activateMap(socket, mapId),
    draw: (mapId, stroke) => socket && drawStroke(socket, mapId, stroke),
    eraseStroke: (mapId, strokeId) => socket && eraseStroke(socket, mapId, strokeId),
    clearStrokes: (mapId) => socket && clearDrawings(socket, mapId),
    upsertText: (req) => socket && upsertText(socket, req),
    moveText: (mapId, id2, x, y2) => socket && moveText(socket, mapId, id2, x, y2),
    removeText: (mapId, id2) => socket && removeText(socket, mapId, id2),
    clearTexts: (mapId) => socket && clearTexts(socket, mapId),
    ping: (mapId, x, y2) => socket && pingMap(socket, mapId, x, y2, useUIStore.getState().nameColor || void 0)
  });
  const bgmSrcForWire = (kind, src) => kind === "file" && typeof src === "string" && src.startsWith("data:") ? uploadAsset(src) : Promise.resolve(src);
  const BGM_UP_FAIL = "음원을 호스트에 올리지 못했어요. 잠시 뒤 다시 재생해 주세요.";
  const uploadFailed = (src) => typeof src === "string" && src.startsWith("data:");
  useBgmStore.getState().setTransport({
    set: (t2) => {
      if (!socket) return;
      const tok = captureRoomSend();
      void bgmSrcForWire(t2.kind, t2.src).then((src) => {
        if (!socket) return;
        if (!roomSendValid(tok, true)) return;
        if (uploadFailed(src)) {
          useBgmStore.getState().setYtError(BGM_UP_FAIL);
          useBgmStore.getState().stopTrack(t2.trackId);
          return;
        }
        setBgm(socket, { ...t2, src });
      });
    },
    control: (req) => socket && controlBgm(socket, req),
    clear: (trackId) => socket && clearBgm(socket, trackId),
    replace: (tracks) => {
      if (!socket) return;
      const tok = captureRoomSend();
      void Promise.all(tracks.map((t2) => bgmSrcForWire(t2.kind, t2.src).then((src) => ({ ...t2, src })))).then(
        (out) => {
          if (!socket) return;
          if (!roomSendValid(tok, true)) return;
          if (out.some((t2) => uploadFailed(t2.src))) useBgmStore.getState().setYtError(BGM_UP_FAIL);
          replaceBgm(
            socket,
            out.filter((t2) => !uploadFailed(t2.src))
          );
        }
      );
    },
    seek: (req) => socket && seekBgm(socket, req)
    // 재생 위치 점프(GM 전용·전원 동기화)
  });
  useCombatStore.getState().setTransport({ set: (s) => socket && setCombat(socket, s) });
  applyRoomContent(data.room);
  if (data.self.role === "GM") startAppearanceSync();
}
function bindListeners(s) {
  if (listenersBound) return;
  listenersBound = true;
  s.on("dm:new", (msg) => useDmStore.getState().receive(msg));
  s.on("dm:edited", (msg) => useDmStore.getState().receiveEdit(msg));
  s.on("dm:deleted", (req) => useDmStore.getState().receiveDelete(req));
  s.on("dm:cleared", (req) => useDmStore.getState().receiveClear(req));
  s.on("dm:group:update", (req) => useDmStore.getState().receiveGroupUpdate(req));
  s.on("dm:presence", ({ userId, online, status }) => useDmStore.getState().setPresence(userId, online, status));
  s.on("dm:presence:init", ({ online, statuses, self: self2 }) => {
    useDmStore.getState().setOnline(online, statuses);
    if (self2) useDmStore.getState().setMyStatus(self2);
    void useDmStore.getState().loadList();
  });
  s.on("notif:new", (n2) => useNotifStore.getState().receive(n2));
  s.on("connect", () => {
    void useFriendStore.getState().load();
    if (getAuthToken()) void useNotifStore.getState().load();
  });
  s.on("role:changed", ({ role }) => useAuthStore.getState().applyRole(role));
  s.on("account:renamed", ({ username }) => useAuthStore.getState().applyUsername(username));
  s.on("friend:update", () => void useFriendStore.getState().load());
  s.on("cmty:post", (e) => useCommunityStore.getState().bumpBoard(e.boardId));
  s.on("cmty:comment", (e) => useCommunityStore.getState().bumpPost(e.postId));
  s.on("cmty:perm", () => {
    if (useCommunityStore.getState().loaded) void useCommunityStore.getState().refresh();
  });
  s.on("cmty:theme", () => {
    if (useCommunityStore.getState().loaded) void useCommunityStore.getState().refresh();
  });
  s.on("cmty:labels", () => {
    if (useCommunityStore.getState().loaded) void useCommunityStore.getState().refresh();
  });
  s.on("room:participants", (participants) => {
    const st = useNetStore.getState();
    const selfId = st.self?.playerId;
    const wasConnected = new Map(st.participants.map((p2) => [p2.playerId, p2.connected]));
    let joined = false;
    let left = false;
    for (const p2 of participants) {
      if (p2.playerId !== selfId && p2.connected && wasConnected.get(p2.playerId) !== true) joined = true;
    }
    for (const p2 of st.participants) {
      if (p2.playerId === selfId || !p2.connected) continue;
      const now = participants.find((q2) => q2.playerId === p2.playerId);
      if (!now || !now.connected) left = true;
    }
    const ids = new Set(participants.map((p2) => p2.playerId));
    const mine = selfId ? participants.find((p2) => p2.playerId === selfId) : void 0;
    useNetStore.setState((s2) => {
      const roster = {};
      for (const [pid, ch2] of Object.entries(s2.roster)) if (ids.has(pid)) roster[pid] = ch2;
      const cur = s2.self;
      const same = !!cur && !!mine && cur.playerId === mine.playerId && cur.role === mine.role && cur.nick === mine.nick && cur.color === mine.color && cur.connected === mine.connected;
      return {
        participants,
        roster,
        typing: s2.typing.filter((p2) => ids.has(p2.playerId)),
        self: same ? cur : mine ?? cur
      };
    });
    if (mine && st.self && mine.role !== st.self.role) {
      if (mine.role === "GM") startAppearanceSync();
      else stopAppearanceSync();
    }
    if (joined) playSfx("save");
    if (left) playSfx("leave");
  });
  s.on(
    "room:gm",
    ({ ownerId, gmIds }) => useNetStore.setState({ roomOwnerId: ownerId, roomGmIds: Array.isArray(gmIds) ? gmIds : [] })
  );
  s.on("chat:clear", () => useChatStore.getState().loadRemote([]));
  s.on("chat:new", (m2) => {
    useChatStore.getState().addRemote(freezeIdentity(m2));
    const me2 = useNetStore.getState().self;
    const fromOther = !!(me2 && m2.playerId && m2.playerId !== me2.playerId);
    const focused = typeof document !== "undefined" && document.hasFocus();
    const isText = m2.kind === "speech" || m2.kind === "narration" || m2.kind === "script";
    if (m2.to && fromOther) {
      playSfx("notify");
    } else if (fromOther && m2.kind !== "system") {
      if (!focused) playSfx("message");
      else if (isText) playSfx("send");
    }
    if (m2.channel === "main" && (m2.kind === "speech" || m2.kind === "narration") && m2.playerId && !m2.npc) {
      useNetStore.setState({ stageActorId: m2.playerId });
    }
  });
  s.on("chat:edited", ({ id: id2, text }) => useChatStore.getState().applyEdit(id2, text));
  s.on("chat:deleted", ({ id: id2 }) => useChatStore.getState().applyDelete(id2));
  s.on("chat:typing", ({ playerId, typing, channel, groupId }) => {
    if (typingTimers[playerId]) {
      clearTimeout(typingTimers[playerId]);
      delete typingTimers[playerId];
    }
    const key = channel === "group" && groupId ? groupId : channel || "main";
    useNetStore.setState((st) => {
      const others = st.typing.filter((p2) => p2.playerId !== playerId);
      return { typing: typing ? [...others, { playerId, key }] : others };
    });
    if (typing) {
      typingTimers[playerId] = setTimeout(() => {
        delete typingTimers[playerId];
        useNetStore.setState((st) => ({ typing: st.typing.filter((p2) => p2.playerId !== playerId) }));
      }, 6e3);
    }
  });
  s.on("char:state", (ch2) => {
    useNetStore.setState((st) => {
      const k2 = charPoolKey(ch2.playerId, ch2.charId);
      return { roster: { ...st.roster, [ch2.playerId]: ch2 }, charPool: k2 ? { ...st.charPool, [k2]: ch2 } : st.charPool };
    });
    hydrateRosterStandings(ch2);
  });
  s.on("char:pool", (ch2) => {
    useNetStore.setState((st) => {
      const k2 = charPoolKey(ch2.playerId, ch2.charId);
      return k2 ? { charPool: { ...st.charPool, [k2]: ch2 } } : {};
    });
  });
  s.on(
    "char:expr",
    ({ playerId, index: index2 }) => useNetStore.setState((st) => {
      const ch2 = st.roster[playerId];
      if (!ch2) return { roster: st.roster };
      const max2 = Math.max(0, (ch2.standings?.length ?? 1) - 1);
      const clamped = Math.max(0, Math.min(index2, max2));
      return { roster: { ...st.roster, [playerId]: { ...ch2, currentExpression: clamped } } };
    })
  );
  s.on("handout:state", (h) => applyHandoutHydrated(h));
  s.on("handout:remove", ({ id: id2 }) => useHandoutStore.getState().removeLocal(id2));
  const deckRoomMatch = (rid) => typeof rid !== "string" || rid === useNetStore.getState().roomId;
  s.on("deck:state", ({ deck, roomId }) => {
    if (!deckRoomMatch(roomId)) return;
    useDeckStore.getState().upsertLocal(deck);
    if (hasAssetRef(deck))
      void hydrateAssetsDeep(deck).then((d) => {
        if (!deckRoomMatch(roomId)) return;
        useDeckStore.getState().hydrateLocal(d);
      });
  });
  s.on("deck:remove", ({ id: id2, roomId }) => {
    if (deckRoomMatch(roomId)) useDeckStore.getState().removeLocal(id2);
  });
  s.on("handout:focus", ({ id: id2 }) => {
    useHandoutStore.getState().select(id2);
    useHandoutStore.getState().present(id2);
    playSfx("focus");
  });
  s.on("map:added", (m2) => {
    useMapStore.getState().addMapLocal(m2);
    const { bgm, ...rest } = m2;
    if (hasAssetRef(rest))
      void hydrateAssetsDeep(rest).then((hm) => useMapStore.getState().addMapLocal({ ...hm, bgm }));
  });
  s.on("map:slots", ({ slots }) => useMapStore.getState().setSaveSlots(slots));
  s.on("map:removed", ({ mapId }) => useMapStore.getState().removeMapLocal(mapId));
  s.on("map:renamed", ({ mapId, name }) => useMapStore.getState().renameMapLocal(mapId, name));
  s.on("map:background", ({ mapId, bg: bg2 }) => {
    useMapStore.getState().setBackgroundLocal(mapId, bg2);
    hydrateMapBackground(mapId, bg2);
  });
  s.on("map:vnbg", ({ mapId, image }) => applyVnBgHydrated(mapId, image));
  s.on("map:vnbgblur", ({ mapId, blur }) => useMapStore.getState().setVnBgBlurLocal(mapId, blur));
  s.on("map:vnlayers", ({ mapId, layers }) => applyVnLayersHydrated(mapId, layers));
  s.on("map:bgcolor", ({ mapId, color }) => useMapStore.getState().setBgColorLocal(mapId, color));
  s.on("map:backdrop", ({ mapId, backdrop }) => {
    useMapStore.getState().setBackdropLocal(mapId, backdrop);
    hydrateMapBackdrop(mapId, backdrop);
  });
  s.on("map:grid", ({ mapId, grid }) => useMapStore.getState().setGridLocal(mapId, grid));
  s.on(
    "map:layervis",
    ({ mapId, hidden }) => useMapStore.getState().setMapLayerVisLocal(mapId, hidden ?? [])
  );
  s.on(
    "map:meta",
    ({ mapId, crossfade }) => useMapStore.getState().setMapMetaLocal(mapId, { crossfade })
  );
  s.on("map:bgm", ({ mapId, bgm }) => useMapStore.getState().setMapBgmLocal(mapId, bgm));
  s.on("token:state", ({ mapId, token }) => applyTokenHydrated(mapId, token));
  s.on("token:move", ({ mapId, id: id2, x, y: y2 }) => {
    if (isLiveDragging(id2)) return;
    useMapStore.getState().moveTokenLocal(mapId, id2, x, y2);
  });
  s.on("token:rotate", ({ mapId, id: id2, rotation }) => {
    if (isLiveDragging(id2)) return;
    useMapStore.getState().rotateTokenLocal(mapId, id2, rotation);
  });
  s.on("token:resize", ({ mapId, id: id2, size }) => {
    if (isLiveDragging(id2)) return;
    useMapStore.getState().resizeTokenLocal(mapId, id2, size);
  });
  s.on(
    "token:imageindex",
    ({ mapId, id: id2, index: index2 }) => useMapStore.getState().setTokenImageIndexLocal(mapId, id2, index2)
  );
  s.on("token:remove", ({ mapId, id: id2 }) => useMapStore.getState().removeTokenLocal(mapId, id2));
  s.on("map:draw", ({ mapId, stroke }) => useMapStore.getState().addStrokeLocal(mapId, stroke));
  s.on("map:draw:erase", ({ mapId, strokeId }) => useMapStore.getState().removeStrokeLocal(mapId, strokeId));
  s.on("map:draw:clear", ({ mapId }) => useMapStore.getState().clearStrokesLocal(mapId));
  s.on("map:text:state", ({ mapId, text }) => useMapStore.getState().upsertTextLocal(mapId, text));
  s.on("map:text:move", ({ mapId, id: id2, x, y: y2 }) => useMapStore.getState().moveTextLocal(mapId, id2, x, y2));
  s.on("map:text:remove", ({ mapId, id: id2 }) => useMapStore.getState().removeTextLocal(mapId, id2));
  s.on("map:text:clear", ({ mapId }) => useMapStore.getState().clearTextsLocal(mapId));
  s.on("map:ping", ({ mapId, x, y: y2, color }) => useMapStore.getState().addPing({ mapId, x, y: y2, color }));
  s.on("room:code", (code) => {
    if (lastJoin) lastJoin.code = code;
    useNetStore.setState({ code });
  });
  s.on("room:closed", (reason) => handleClosed(reason));
  s.on("room:appearance", (ap) => applyRoomAppearance(ap));
  s.on("room:cutin", ({ image, level }) => applyCutInHydrated(image, level));
  s.on("room:cards", ({ cards }) => useNetStore.setState({ visualCards: cards }));
  s.on(
    "room:cardplay",
    ({ card: card2 }) => useNetStore.setState((st) => ({ cardTrigger: { card: card2, nonce: (st.cardTrigger?.nonce ?? 0) + 1 } }))
  );
  s.on("room:view", ({ view, mapId }) => {
    if (mapId) useMapStore.getState().setActiveLocal(mapId);
    useUIStore.getState().setRoomView(view === "vn" ? "vn" : "map");
  });
  s.on("room:dim", ({ color }) => useNetStore.setState({ roomDimColor: color || void 0 }));
  s.on("room:luck", ({ enabled }) => useNetStore.setState({ roomLuckEnabled: enabled }));
  s.on("room:lock", ({ locked }) => useNetStore.setState({ roomLocked: locked }));
  s.on("room:vnoverlay", ({ enabled }) => useNetStore.setState({ roomVnOverlay: enabled }));
  s.on(
    "room:plobjects",
    ({ enabled }) => useNetStore.setState({ roomPlObjects: enabled, roomPlObjectsSupported: true })
  );
  s.on("room:gmwhisper", ({ enabled }) => useNetStore.setState({ roomGmSeeWhispers: enabled }));
  s.on("room:madness", ({ realtimeTemp, realtimeIndef, summary }) => {
    const rt = realtimeTemp ?? [];
    const ri2 = realtimeIndef ?? [];
    const sm = summary ?? [];
    const empty2 = rt.length === 0 && ri2.length === 0 && sm.length === 0;
    useNetStore.setState({ roomMadness: empty2 ? null : { realtimeTemp: rt, realtimeIndef: ri2, summary: sm } });
  });
  const bgmRoomMatch = (rid) => typeof rid !== "string" || rid === useNetStore.getState().roomId;
  s.on("bgm:state", (state, rid) => {
    if (bgmRoomMatch(rid)) useBgmStore.getState().applyState(state);
  });
  s.on("bgm:control", (req, rid) => {
    if (bgmRoomMatch(rid)) useBgmStore.getState().applyControl(req);
  });
  s.on("bgm:seek", (req, rid) => {
    if (bgmRoomMatch(rid)) useBgmStore.getState().applySeek(req);
  });
  s.on("combat:state", (state) => useCombatStore.getState().applyState(state));
  s.on("channel:list", (channels) => useChatStore.getState().applyChannels(channels));
  s.on("room:sync", (room) => {
    applyRoomContent(room);
    playSfx("done");
  });
  s.on("char:library", (records) => {
    reconcilingLibrary = true;
    try {
      if (records.length > 0) {
        const all = records;
        const activeId = useCharacterStore.getState().activeCharacterId;
        const { kept, removedIds } = dedupePristineBlanks(all, activeId);
        let merged = kept;
        if (persistTimer !== null) {
          const liveActive = activeCharacter(useCharacterStore.getState());
          if (liveActive) {
            const i = kept.findIndex((c) => c.id === liveActive.id);
            if (i < 0) {
              merged = [...kept, liveActive];
            } else {
              merged = kept.slice();
              merged[i] = liveActive;
            }
          }
        }
        useCharacterStore.getState().setLibrary(merged);
        for (const id2 of removedIds) if (socket) deleteCharacter(socket, id2);
      } else {
        for (const c of Object.values(useCharacterStore.getState().characters)) {
          if (socket && !isPristineBlank(c)) saveCharacter(socket, c);
        }
      }
    } finally {
      syncPersistBaseline();
      reconcilingLibrary = false;
    }
  });
  s.on("char:wiped", () => {
    reconcilingLibrary = true;
    try {
      useCharacterStore.getState().setLibrary([]);
    } finally {
      syncPersistBaseline();
      reconcilingLibrary = false;
    }
  });
  s.on(
    "sheet:data",
    ({ playerId: pid, characters }) => useNetStore.setState((st) => ({ viewedSheets: { ...st.viewedSheets, [pid]: characters } }))
  );
  s.on("room:char:list", ({ playerId: pid, charIds }) => {
    if (pid !== useNetStore.getState().self?.playerId) return;
    useNetStore.setState({ roomCharIds: charIds });
    dropIdentityIfNotInRoom(true);
  });
  s.on("sheet:push", ({ character }) => {
    if (character && typeof character.id === "string") {
      useCharacterStore.getState().upsertCharacter(character);
    }
  });
  s.on(
    "room:positions",
    ({ positions, views }) => useNetStore.setState({ positions: positions || {}, views: views || {} })
  );
  s.on(
    "choice:locked",
    ({ messageId, optionId }) => useNetStore.setState((st) => ({ choiceLocks: { ...st.choiceLocks, [messageId]: optionId } }))
  );
  let lastWhere = "";
  const reportWhere = () => {
    if (!socket) return;
    const mapId = useMapStore.getState().activeMapId;
    if (!mapId) return;
    const view = useUIStore.getState().roomView;
    const key = mapId + "|" + view;
    if (key === lastWhere) return;
    lastWhere = key;
    reportView(socket, mapId, view);
  };
  useMapStore.subscribe(reportWhere);
  useUIStore.subscribe(reportWhere);
  s.on("connect", () => {
    lastConnectError = null;
    if (rejoinTimer) {
      clearTimeout(rejoinTimer);
      rejoinTimer = null;
    }
    rejoinAttempts = 0;
    if (s.recovered) {
      if (useNetStore.getState().roomId) useNetStore.setState({ status: "connected" });
      return;
    }
    if (useNetStore.getState().roomId && lastJoin) attemptRejoin();
  });
  s.on("disconnect", () => {
    if (useNetStore.getState().roomId) useNetStore.setState({ status: "reconnecting" });
  });
  s.on("connect_error", (err2) => {
    if (err2 && err2.message === "AUTH_REQUIRED") {
      useAuthStore.getState().logout();
      useNetStore.getState().hardReset();
      return;
    }
    lastConnectError = friendlyConnError(err2?.message);
  });
}
const useNetStore = create((set) => ({
  status: "idle",
  error: null,
  roomId: null,
  code: null,
  roomTitle: "",
  roomCutIn: void 0,
  roomCutImages: {},
  roomDimColor: void 0,
  roomMadness: null,
  roomLocked: false,
  roomLuckEnabled: true,
  roomVnOverlay: false,
  roomPlObjects: false,
  roomPlObjectsSupported: false,
  roomGmSeeWhispers: false,
  roomOwnerId: "",
  roomGmIds: [],
  visualCards: [],
  cardTrigger: null,
  self: null,
  participants: [],
  roster: {},
  charPool: {},
  stageActorId: null,
  typing: [],
  viewedSheets: {},
  viewingPlayerId: null,
  roomCharIds: [],
  positions: {},
  views: {},
  choiceLocks: {},
  create: async (nick, color, opts) => {
    const setBusy = useUIStore.getState().setBusy;
    set({ status: "connecting", error: null });
    setBusy("세션을 만드는 중…");
    try {
      const s = ensureSocket();
      if (!await ensureConnected(s)) {
        const error = connectFailMessage();
        set({ status: "error", error });
        return { ok: false, error };
      }
      const res = await createRoom(s, { nick, color, title: opts?.title, cardImage: opts?.cardImage });
      if (res.ok) {
        lastJoin = { nick, color, code: res.data.room.code };
        applyJoined(res.data);
        seedAppearance();
      } else {
        set({ status: "error", error: res.error });
      }
      return res;
    } finally {
      setBusy(null);
    }
  },
  join: async (code, nick, color) => {
    const setBusy = useUIStore.getState().setBusy;
    set({ status: "connecting", error: null });
    setBusy("방에 입장하는 중…");
    try {
      const s = ensureSocket();
      if (!await ensureConnected(s)) {
        const error = connectFailMessage();
        set({ status: "error", error });
        return { ok: false, error };
      }
      const res = await joinRoom(s, { code, nick, color });
      if (res.ok) {
        lastJoin = { nick, color, code: res.data.room.code };
        applyJoined(res.data);
      } else {
        set({ status: "error", error: res.error });
      }
      return res;
    } finally {
      setBusy(null);
    }
  },
  // ===== 세션방 목록·관리 (서버 영속) =====
  listRooms: async () => {
    const s = ensureSocket();
    if (!await ensureConnected(s)) return [];
    const res = await listRooms(s);
    return res.ok ? res.data : [];
  },
  enter: async (roomId, nick, color) => {
    const setBusy = useUIStore.getState().setBusy;
    set({ status: "connecting", error: null });
    setBusy("방에 입장하는 중…");
    try {
      const s = ensureSocket();
      if (!await ensureConnected(s)) {
        const error = connectFailMessage();
        set({ status: "error", error });
        return { ok: false, error };
      }
      const res = await enterRoom(s, { roomId, nick, color });
      if (res.ok) {
        lastJoin = { nick, color, code: res.data.room.code };
        applyJoined(res.data);
      } else {
        set({ status: "error", error: res.error });
      }
      return res;
    } finally {
      setBusy(null);
    }
  },
  setRoomMeta: async (roomId, patch) => {
    const s = ensureSocket();
    if (!await ensureConnected(s)) return { ok: false, error: "서버에 연결할 수 없습니다." };
    return setRoomMeta(s, { roomId, ...patch });
  },
  removeRoom: async (roomId) => {
    const s = ensureSocket();
    if (!await ensureConnected(s)) return { ok: false, error: "서버에 연결할 수 없습니다." };
    return deleteRoomReq(s, roomId);
  },
  leaveRoomMembership: async (roomId) => {
    const s = ensureSocket();
    if (!await ensureConnected(s)) return { ok: false, error: "서버에 연결할 수 없습니다." };
    return leaveRoomMembership(s, roomId);
  },
  fetchAbsentMembers: async () => {
    if (!socket) return [];
    const r2 = await absentMembers(socket);
    return r2.ok ? r2.data : [];
  },
  setMyPresence: (status) => {
    useDmStore.getState().setMyStatus(status);
    if (socket) setPresenceStatus(socket, status);
  },
  duplicateRoom: async (roomId) => {
    const s = ensureSocket();
    if (!await ensureConnected(s)) return { ok: false, error: "서버에 연결할 수 없습니다." };
    return duplicateRoomReq(s, roomId);
  },
  clearRoomChat: async (roomId) => {
    const s = ensureSocket();
    if (!await ensureConnected(s)) return { ok: false, error: "서버에 연결할 수 없습니다." };
    return clearRoomChat(s, roomId);
  },
  setRoomGm: async (playerId, gm) => {
    const s = ensureSocket();
    if (!await ensureConnected(s)) return { ok: false, error: "서버에 연결할 수 없습니다." };
    return setRoomGm(s, playerId, gm);
  },
  transferRoomGm: async (playerId) => {
    const s = ensureSocket();
    if (!await ensureConnected(s)) return { ok: false, error: "서버에 연결할 수 없습니다." };
    return transferRoomGm(s, playerId);
  },
  leave: () => {
    if (socket) leaveRoom(socket);
    lastJoin = null;
    roomSendGen++;
    stopCharSync();
    stopCharPersist();
    stopAppearanceSync();
    useUIStore.getState().setAppearanceLock(null);
    useChatStore.getState().setTransport(null);
    useHandoutStore.getState().reset();
    useHandoutStore.getState().setTransport(null);
    useDeckStore.getState().reset();
    useDeckStore.getState().setTransport(null);
    useMapStore.getState().reset();
    useMapStore.getState().setTransport(null);
    useBgmStore.getState().reset();
    useCombatStore.getState().applyState(null);
    useCombatStore.getState().setTransport(null);
    clearTypingTimers();
    clearAssetCaches();
    closeRoomWindows();
    set({
      status: "idle",
      error: null,
      roomId: null,
      code: null,
      roomTitle: "",
      self: null,
      participants: [],
      roster: {},
      charPool: {},
      stageActorId: null,
      typing: [],
      viewedSheets: {},
      viewingPlayerId: null,
      roomCharIds: [],
      positions: {},
      views: {},
      choiceLocks: {},
      roomCutIn: void 0,
      roomCutImages: {},
      roomDimColor: void 0,
      roomMadness: null,
      roomLocked: false,
      roomLuckEnabled: true,
      roomVnOverlay: false,
      roomPlObjects: false,
      roomPlObjectsSupported: false,
      roomGmSeeWhispers: false,
      roomOwnerId: "",
      roomGmIds: []
    });
  },
  kick: (targetPlayerId) => {
    if (socket) kickPlayer(socket, targetPlayerId);
  },
  setRoomCutIn: (image, level) => {
    if (!socket) return;
    if (typeof image === "string" && image.startsWith("data:")) {
      const tok = captureRoomSend();
      void uploadAsset(image).then((img) => {
        if (socket && roomSendValid(tok)) setRoomCutIn(socket, img, level);
      });
    } else {
      setRoomCutIn(socket, image, level);
    }
  },
  setCard: (card2) => {
    if (!socket) return;
    const tok = captureRoomSend();
    void uploadAssetsDeep(card2).then((c) => {
      if (!socket || !roomSendValid(tok)) return;
      if (hasDataUrl(c)) {
        void alertDialog("이미지·음향을 호스트에 올리지 못해 카드 등록을 멈췄습니다. 잠시 뒤 다시 시도해 주세요.");
        return;
      }
      setVisualCard(socket, c);
    });
  },
  deleteCard: (id2) => {
    if (socket) deleteVisualCard(socket, id2);
  },
  playCard: (id2) => {
    if (socket) playVisualCard(socket, id2);
  },
  triggerCard: (mapId, tokenId) => {
    if (socket) triggerTokenCard(socket, mapId, tokenId);
  },
  previewCard: (card2) => (
    // 서버 왕복 없이 오버레이 트리거만 로컬로 — GM 이 표시 시간을 조절하며 바로 확인.
    set((s) => ({ cardTrigger: { card: card2, nonce: (s.cardTrigger?.nonce ?? 0) + 1 } }))
  ),
  forceView: (view, mapId, targets2) => {
    if (socket) forceView(socket, view, mapId, targets2);
  },
  setRoomDimColor: (color) => {
    if (socket) setRoomDim(socket, color);
  },
  setRoomMadness: (tables) => {
    if (socket) setRoomMadness(socket, tables);
  },
  setRoomLocked: (locked) => {
    if (socket) setRoomLock(socket, locked);
  },
  setRoomLuckEnabled: (enabled) => {
    if (socket) setRoomLuck(socket, enabled);
  },
  setRoomVnOverlay: (enabled) => {
    if (socket) setRoomVnOverlay(socket, enabled);
  },
  setRoomPlObjects: (enabled) => {
    if (socket) setRoomPlObjects(socket, enabled);
  },
  setRoomGmSeeWhispers: (enabled) => {
    if (socket) setRoomGmSeeWhispers(socket, enabled);
  },
  requestSheet: (playerId) => {
    if (!socket) return;
    set({ viewingPlayerId: playerId });
    requestSheet(socket, playerId);
  },
  requestSheetSilent: (playerId) => {
    if (socket) requestSheet(socket, playerId);
  },
  closeSheetViewer: () => set({ viewingPlayerId: null }),
  // GM 시트 편집 — 뷰어 낙관 갱신(즉시·반응성) + 서버 반영은 디바운스(타이핑 시 풀 레코드 폭주 방지).
  editSheetOf: (targetPlayerId, character) => {
    if (!socket || !character || typeof character.id !== "string") return;
    set((s) => {
      const list2 = s.viewedSheets[targetPlayerId];
      if (!list2) return {};
      return {
        viewedSheets: {
          ...s.viewedSheets,
          [targetPlayerId]: list2.map((c) => c.id === character.id ? character : c)
        }
      };
    });
    sheetEditPending = { target: targetPlayerId, character };
    if (sheetEditTimer) clearTimeout(sheetEditTimer);
    sheetEditTimer = setTimeout(() => {
      if (sheetEditPending && socket)
        editSheet(socket, sheetEditPending.target, sheetEditPending.character);
      sheetEditPending = null;
      sheetEditTimer = null;
    }, 350);
  },
  // 행운 성공 전환 결과 카드.
  sendLuck: (req) => {
    if (socket) sendLuck(socket, req);
  },
  // 상태 수치 변화 기록 — 방에 들어가 있을 때만(혼자 쓰는 로비에서는 남길 곳이 없다).
  sendStat: (req) => {
    if (socket) sendStat(socket, req);
  },
  // GM 선택지 게시 — 서버가 옵션 스크립트 숨기고 라벨만 브로드캐스트. 색은 그대로 전달.
  sendChoice: (prompt, options, colors) => {
    if (socket) sendChoice(socket, prompt, options, colors);
  },
  // 선택지 응답 — 1회만. 낙관 잠금 후 서버가 choice:locked 로 확정.
  selectChoice: (messageId, optionId) => {
    if (!socket) return;
    set((s) => ({ choiceLocks: { ...s.choiceLocks, [messageId]: optionId } }));
    selectChoice(socket, messageId, optionId);
  },
  // 방별 시트 멤버십 — 서버 영속. 낙관적 반영 + 서버 room:char:list 로 재확인.
  addRoomChar: (charId) => {
    if (!charId) return;
    if (socket) addRoomChar(socket, charId);
    set((s) => s.roomCharIds.includes(charId) ? {} : { roomCharIds: [...s.roomCharIds, charId] });
  },
  removeRoomChar: (charId) => {
    if (socket) removeRoomChar(socket, charId);
    set((s) => ({ roomCharIds: s.roomCharIds.filter((id2) => id2 !== charId) }));
  },
  // GM 시트 지급 — record 를 대상 플레이어에게 복사 지급(서버가 GM 검증).
  grantChar: (targetPlayerId, record) => {
    if (socket && targetPlayerId && record)
      grantChar(socket, targetPlayerId, record);
  },
  // GM 시트 지급 취소·빼앗기 — 대상에게서 시트 회수(서버가 GM 검증·계정/방에서 삭제·sheet:data 갱신).
  revokeChar: (targetPlayerId, charId) => {
    if (socket && targetPlayerId && charId) revokeChar(socket, targetPlayerId, charId);
  },
  loadRoom: (scene) => {
    if (socket) loadRoom(socket, scene);
  },
  sendTyping: (typing, channel, groupId) => {
    if (socket) sendTyping(socket, typing, channel, groupId);
  },
  reconnectNow: () => {
    if (!socket) return;
    set({ status: "reconnecting", error: null });
    rejoinAttempts = 0;
    if (rejoinTimer) {
      clearTimeout(rejoinTimer);
      rejoinTimer = null;
    }
    if (socket.connected) attemptRejoin();
    else socket.connect();
  },
  setIdentity: (speakingAs) => {
    useCharacterStore.getState().setSpeakingAs(speakingAs);
    publishIdentityNow();
    publishCharacter(true);
    verifyIdentitySoon();
  },
  publishPoolChar: (charId) => {
    const c = charId === "owner" ? null : useCharacterStore.getState().characters[charId];
    if (charId !== "owner" && !c) return;
    const sub = c ? sharedSubset(c) : ownerSubset();
    const me2 = useNetStore.getState().self?.playerId;
    if (me2) {
      const stored2 = { playerId: me2, ...sub };
      useNetStore.setState((st) => {
        const k2 = charPoolKey(me2, stored2.charId);
        return k2 ? { charPool: { ...st.charPool, [k2]: stored2 } } : {};
      });
    }
    if (!socket) return;
    const sock = socket;
    const standings = Array.isArray(sub.standings) ? sub.standings : [];
    const heavy = standings.some((s) => typeof s === "string" && s.startsWith("data:"));
    if (!heavy) {
      poolCharacter(sock, sub);
      return;
    }
    poolCharacter(sock, {
      ...sub,
      standings: standings.map((s) => typeof s === "string" && s.startsWith("data:") ? "" : s)
    });
    const tok = captureRoomSend();
    void (async () => {
      const uploaded = await Promise.all(standings.map((s) => uploadAsset(s)));
      if (socket && roomSendValid(tok)) poolCharacter(socket, { ...sub, standings: uploaded });
    })();
  },
  switchStanding: (index2) => {
    const cs = useCharacterStore.getState();
    const id2 = cs.speakingAs;
    if (!id2 || !cs.characters[id2]) return;
    cs.setExpressionById(id2, index2);
    const expr = useCharacterStore.getState().characters[id2]?.portrait.currentExpression ?? index2;
    if (socket) {
      updateExpression(socket, expr);
      lastExpr = expr;
    }
    const self2 = useNetStore.getState().self;
    if (self2)
      useNetStore.setState((st) => {
        const ch2 = st.roster[self2.playerId];
        return ch2 ? { roster: { ...st.roster, [self2.playerId]: { ...ch2, currentExpression: expr } } } : {};
      });
    publishCharacter(false);
  },
  setNameColor: (color) => {
    useUIStore.getState().setNameColor(color);
    if (nameColorPubTimer) clearTimeout(nameColorPubTimer);
    nameColorPubTimer = setTimeout(() => {
      nameColorPubTimer = null;
      publishCharacter(true);
    }, 350);
    const self2 = useNetStore.getState().self;
    if (self2) {
      const effective = identitySubset().nameColor;
      useNetStore.setState((st) => {
        const ch2 = st.roster[self2.playerId];
        return ch2 ? { roster: { ...st.roster, [self2.playerId]: { ...ch2, nameColor: effective } } } : {};
      });
    }
  },
  hardReset: () => {
    stopCharSync();
    stopCharPersist();
    stopAppearanceSync();
    useUIStore.getState().setAppearanceLock(null);
    useChatStore.getState().setTransport(null);
    useHandoutStore.getState().reset();
    useHandoutStore.getState().setTransport(null);
    useDeckStore.getState().reset();
    useDeckStore.getState().setTransport(null);
    useMapStore.getState().reset();
    useMapStore.getState().setTransport(null);
    useBgmStore.getState().reset();
    useCombatStore.getState().applyState(null);
    useCombatStore.getState().setTransport(null);
    useDmStore.getState().reset();
    useNotifStore.getState().reset();
    useFriendStore.getState().reset();
    useAdminStore.getState().reset();
    clearTypingTimers();
    clearAssetCaches();
    closeRoomWindows();
    resetSocket();
    lastJoin = null;
    set({
      status: "idle",
      error: null,
      roomId: null,
      code: null,
      roomTitle: "",
      self: null,
      participants: [],
      roster: {},
      charPool: {},
      stageActorId: null,
      typing: [],
      viewedSheets: {},
      viewingPlayerId: null,
      roomCharIds: [],
      positions: {},
      views: {},
      choiceLocks: {},
      roomCutIn: void 0,
      roomCutImages: {},
      roomDimColor: void 0,
      roomMadness: null,
      roomLocked: false,
      roomLuckEnabled: true,
      roomVnOverlay: false,
      roomPlObjects: false,
      roomPlObjectsSupported: false,
      roomGmSeeWhispers: false,
      roomOwnerId: "",
      roomGmIds: []
    });
  }
}));
let _socketAuthUid;
function ensureSocketForAuth(uid2) {
  if (uid2 && uid2 !== _socketAuthUid) {
    _socketAuthUid = uid2;
    try {
      ensureSocket();
    } catch {
    }
  } else if (!uid2) {
    _socketAuthUid = void 0;
  }
}
ensureSocketForAuth(useAuthStore.getState().account?.id);
useAuthStore.subscribe((s) => ensureSocketForAuth(s.account?.id));
const useNetStore$1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getSocket,
  loadOlderChat,
  useNetStore
}, Symbol.toStringTag, { value: "Module" }));
const FADE_OUT_MS = 3200;
const FADE_IN_MS = 450;
function clamp01(v2) {
  return v2 < 0 ? 0 : v2 > 1 ? 1 : v2;
}
function ytErrorMessage(code) {
  switch (code) {
    case 101:
    case 150:
      return "임베드 재생이 막힌 영상이에요. 다른 업로드나 음원 파일을 써 주세요.";
    case 100:
      return "영상을 찾을 수 없습니다. 삭제됐거나 비공개 영상이에요.";
    case 2:
      return "유튜브 영상 주소(ID)가 올바르지 않습니다.";
    case 5:
      return "재생 중 오류가 발생했어요 (HTML5 플레이어).";
    case 153:
      return "유튜브가 재생을 차단했습니다 (Referer 검증).";
    default:
      return `유튜브 영상을 재생할 수 없습니다 (코드 ${code}).`;
  }
}
function dataUrlToBlobUrl(src) {
  try {
    if (!src.startsWith("data:")) return null;
    const comma = src.indexOf(",");
    if (comma < 0) return null;
    const meta = src.slice(5, comma);
    if (!/;base64/i.test(meta)) return null;
    const mime = meta.split(";")[0] || "audio/mpeg";
    const bin = atob(src.slice(comma + 1));
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return URL.createObjectURL(new Blob([bytes], { type: mime }));
  } catch {
    return null;
  }
}
async function sniffAudioMime(blob) {
  try {
    const buf = new Uint8Array(await blob.slice(0, 16).arrayBuffer());
    const at = (i, s) => s.split("").every((c, k2) => buf[i + k2] === c.charCodeAt(0));
    if (at(0, "RIFF") && at(8, "WAVE")) return "audio/wav";
    if (at(0, "OggS")) return "audio/ogg";
    if (at(0, "fLaC")) return "audio/flac";
    if (buf[0] === 26 && buf[1] === 69 && buf[2] === 223 && buf[3] === 163) return "audio/webm";
    if (at(0, "ID3") || buf[0] === 255 && (buf[1] & 224) === 224) return "audio/mpeg";
    if (at(4, "ftyp")) return "audio/mp4";
  } catch {
  }
  return "audio/mpeg";
}
function FileTrack({ track }) {
  const bgmVolume = useUIStore((s) => s.bgmVolume);
  const bgmMuted = useUIStore((s) => s.bgmMuted);
  const setYtError = useBgmStore((s) => s.setYtError);
  const setProgress = useBgmStore((s) => s.setProgress);
  const seekReq = useBgmStore((s) => s.seekReq);
  const sessionEpoch = useBgmStore((s) => s.sessionEpoch);
  const audioRef = reactExports.useRef(null);
  const blobUrlRef = reactExports.useRef(null);
  const fade = reactExports.useRef(0);
  const fadeRaf = reactExports.useRef(void 0);
  const trackRef = reactExports.useRef(track);
  trackRef.current = track;
  const volRef = reactExports.useRef({ bgmVolume, bgmMuted });
  volRef.current = { bgmVolume, bgmMuted };
  const appliedSeq = reactExports.useRef(seekReq?.seq ?? 0);
  const epochRef = reactExports.useRef(sessionEpoch);
  const endedRef = reactExports.useRef(false);
  const wasPlayingRef = reactExports.useRef(track.playing);
  const applyVolume = reactExports.useCallback(() => {
    const a = audioRef.current;
    if (!a) return;
    const { bgmVolume: mv, bgmMuted: muted } = volRef.current;
    setElementVolume(a, clamp01(trackRef.current.volume * mv * fade.current));
    a.muted = muted;
  }, []);
  const rampFade = reactExports.useCallback(
    (target, ms, done) => {
      if (fadeRaf.current != null) cancelAnimationFrame(fadeRaf.current);
      const startVal = fade.current;
      const t0 = performance.now();
      const step = (t2) => {
        const k2 = ms <= 0 ? 1 : Math.min(1, (t2 - t0) / ms);
        fade.current = startVal + (target - startVal) * k2;
        applyVolume();
        if (k2 < 1) fadeRaf.current = requestAnimationFrame(step);
        else {
          fade.current = target;
          fadeRaf.current = void 0;
          done?.();
        }
      };
      fadeRaf.current = requestAnimationFrame(step);
    },
    [applyVolume]
  );
  reactExports.useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    let cancelled = false;
    if (track.playing && !wasPlayingRef.current) endedRef.current = false;
    wasPlayingRef.current = track.playing;
    const applyPlay = () => {
      a.loop = track.loop;
      if (track.playing) {
        if (a.paused && !endedRef.current) {
          fade.current = 0;
          applyVolume();
          void a.play().then(() => {
            rampFade(1, FADE_IN_MS);
            setYtError(null);
          }).catch(() => {
          });
        } else {
          rampFade(1, FADE_IN_MS);
        }
      } else if (!a.paused) {
        rampFade(0, FADE_OUT_MS, () => a.pause());
      }
    };
    const setSrc = (url2, ownBlob) => {
      if (cancelled) return;
      a.pause();
      if (blobUrlRef.current) {
        URL.revokeObjectURL(blobUrlRef.current);
        blobUrlRef.current = null;
      }
      blobUrlRef.current = ownBlob ? url2 : null;
      endedRef.current = false;
      a.src = url2;
      a.setAttribute("data-src", track.src);
      a.load();
      applyPlay();
    };
    if (isMobile() && !track.playing && a.getAttribute("data-src") !== track.src) {
      return () => {
        cancelled = true;
      };
    }
    if (a.getAttribute("data-src") !== track.src) {
      if (isAssetRef(track.src)) {
        const loadAsset = async () => {
          for (let attempt = 0; attempt < 3 && !cancelled; attempt++) {
            try {
              const res = await fetch(resolveAssetUrl(track.src));
              if (!res.ok) throw new Error("asset " + res.status);
              const blob = await res.blob();
              const playable = blob.type.startsWith("audio/") ? blob : new Blob([blob], { type: await sniffAudioMime(blob) });
              if (!cancelled) setSrc(URL.createObjectURL(playable), true);
              return;
            } catch {
              if (attempt < 2) await new Promise((r2) => setTimeout(r2, 500 * (attempt + 1)));
            }
          }
          if (!cancelled) {
            a.removeAttribute("data-src");
            if (track.playing)
              setYtError("음원을 불러오지 못했어요. 네트워크·호스트 상태를 확인하세요.");
          }
        };
        void loadAsset();
      } else {
        const resolved = resolveAssetUrl(track.src);
        const blob = dataUrlToBlobUrl(resolved);
        setSrc(blob ?? resolved, !!blob);
      }
    } else {
      applyPlay();
    }
    return () => {
      cancelled = true;
    };
  }, [track.src, track.playing, track.loop, applyVolume, rampFade, setYtError]);
  reactExports.useEffect(() => {
    applyVolume();
  }, [track.volume, bgmVolume, bgmMuted, applyVolume]);
  reactExports.useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    const report = () => setProgress(track.trackId, {
      position: a.currentTime || 0,
      duration: Number.isFinite(a.duration) ? a.duration : 0
    });
    a.addEventListener("timeupdate", report);
    a.addEventListener("loadedmetadata", report);
    a.addEventListener("durationchange", report);
    a.addEventListener("seeked", report);
    return () => {
      a.removeEventListener("timeupdate", report);
      a.removeEventListener("loadedmetadata", report);
      a.removeEventListener("durationchange", report);
      a.removeEventListener("seeked", report);
    };
  }, [track.trackId, setProgress]);
  reactExports.useEffect(() => {
    const a = audioRef.current;
    if (!a || !seekReq || seekReq.trackId !== track.trackId || seekReq.seq === appliedSeq.current) return;
    appliedSeq.current = seekReq.seq;
    endedRef.current = false;
    try {
      a.currentTime = Math.max(0, seekReq.position);
    } catch {
    }
  }, [seekReq, track.trackId]);
  reactExports.useEffect(() => {
    if (epochRef.current === sessionEpoch) return;
    epochRef.current = sessionEpoch;
    const a = audioRef.current;
    if (!a) return;
    try {
      a.currentTime = 0;
    } catch {
    }
    endedRef.current = false;
    if (trackRef.current.playing) {
      fade.current = 0;
      applyVolume();
      void a.play().then(() => rampFade(1, FADE_IN_MS)).catch(() => {
      });
    }
  }, [sessionEpoch, applyVolume, rampFade]);
  reactExports.useEffect(() => {
    const resume = () => {
      const a = audioRef.current;
      if (!trackRef.current.playing || !a || !a.paused) return;
      if (endedRef.current) return;
      fade.current = 0;
      applyVolume();
      void a.play().then(() => rampFade(1, FADE_IN_MS)).catch(() => {
      });
    };
    window.addEventListener("pointerdown", resume);
    window.addEventListener("keydown", resume);
    return () => {
      window.removeEventListener("pointerdown", resume);
      window.removeEventListener("keydown", resume);
    };
  }, [applyVolume, rampFade]);
  reactExports.useEffect(() => {
    const a = audioRef.current;
    return () => {
      if (fadeRaf.current != null) cancelAnimationFrame(fadeRaf.current);
      a?.pause();
      if (a) releaseElementAudio(a);
      if (blobUrlRef.current) {
        URL.revokeObjectURL(blobUrlRef.current);
        blobUrlRef.current = null;
      }
    };
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "audio",
    {
      ref: audioRef,
      hidden: true,
      onEnded: () => {
        if (trackRef.current.loop) return;
        endedRef.current = true;
        if (useNetStore.getState().self?.role === "GM") useBgmStore.getState().setTrackPlaying(trackRef.current.trackId, false);
      },
      onError: () => {
        if (trackRef.current.playing) {
          setYtError("음원을 재생할 수 없습니다. 형식이 다르거나 파일이 손상됐어요.");
        }
      }
    }
  );
}
function YtTrack({ track }) {
  const bgmVolume = useUIStore((s) => s.bgmVolume);
  const bgmMuted = useUIStore((s) => s.bgmMuted);
  const setYtError = useBgmStore((s) => s.setYtError);
  const sessionEpoch = useBgmStore((s) => s.sessionEpoch);
  const frameRef = reactExports.useRef(null);
  const [hostUrl, setHostUrl] = reactExports.useState(null);
  const [ready, setReady] = reactExports.useState(false);
  const trackRef = reactExports.useRef(track);
  trackRef.current = track;
  const epochRef = reactExports.useRef(sessionEpoch);
  const endedRef = reactExports.useRef(false);
  const wasPlayingRef = reactExports.useRef(track.playing);
  reactExports.useEffect(() => {
    let alive = true;
    const w2 = window;
    const webHost = w2.api ? "" : new URL("yt.html", window.location.href).href;
    let srvHost = "";
    try {
      const srv = w2.api ? getServerUrl() : "";
      if (/^https:\/\//i.test(srv)) srvHost = new URL("yt.html", srv + "/").href;
    } catch {
    }
    void Promise.resolve(srvHost || (w2.api?.getYtHostUrl?.() ?? webHost)).then((u2) => {
      if (alive) setHostUrl(u2 || null);
    });
    return () => {
      alive = false;
    };
  }, []);
  const hostOrigin = reactExports.useMemo(() => {
    try {
      return hostUrl ? new URL(hostUrl).origin : "*";
    } catch {
      return "*";
    }
  }, [hostUrl]);
  const send = reactExports.useCallback(
    (msg) => {
      const cw = frameRef.current?.contentWindow;
      if (cw) cw.postMessage({ __ytcmd: true, ...msg }, hostOrigin);
    },
    [hostOrigin]
  );
  reactExports.useEffect(() => {
    const onMsg = (e) => {
      if (e.source !== frameRef.current?.contentWindow) return;
      const d = e.data;
      if (!d || !d.__yt) return;
      if (d.type === "ready") {
        setReady(true);
        setYtError(null);
        logRendererError({ source: "bgm-yt", message: `ready id=${trackRef.current.src} host=${hostOrigin}` });
      } else if (d.type === "state") {
        if (d.data === 0 && !trackRef.current.loop) {
          endedRef.current = true;
          if (useNetStore.getState().self?.role === "GM")
            useBgmStore.getState().setTrackPlaying(trackRef.current.trackId, false);
        } else if (d.data === 1) endedRef.current = false;
      } else if (d.type === "error") {
        logRendererError({ source: "bgm-yt", message: `onError code=${d.code} id=${trackRef.current.src}` });
        if (trackRef.current.playing) setYtError(ytErrorMessage(d.code));
      } else if (d.type === "apierror") {
        logRendererError({ source: "bgm-yt", message: "YT API 로드 실패(네트워크/차단)" });
        if (trackRef.current.playing)
          setYtError("유튜브에 연결할 수 없습니다. 인터넷·보안 차단을 확인하세요.");
      }
    };
    window.addEventListener("message", onMsg);
    return () => window.removeEventListener("message", onMsg);
  }, [hostOrigin, setYtError]);
  reactExports.useEffect(() => {
    if (!ready) return;
    const replay = track.playing && !wasPlayingRef.current;
    const restart = replay && endedRef.current;
    if (replay) endedRef.current = false;
    wasPlayingRef.current = track.playing;
    send({ type: "loop", on: track.loop });
    send({ type: "load", id: track.src, restart });
    send({ type: "volume", v: Math.round(clamp01(track.volume * bgmVolume) * 100) });
    send({ type: "mute", on: bgmMuted });
    send({ type: track.playing && !endedRef.current ? "play" : "pause" });
  }, [ready, track.src, track.playing, track.loop, track.volume, bgmVolume, bgmMuted, send]);
  reactExports.useEffect(() => {
    if (!ready) return;
    if (epochRef.current === sessionEpoch) return;
    epochRef.current = sessionEpoch;
    endedRef.current = false;
    send({ type: "load", id: trackRef.current.src, restart: true });
    send({ type: trackRef.current.playing ? "play" : "pause" });
  }, [sessionEpoch, ready, send]);
  reactExports.useEffect(() => {
    if (!hostUrl || ready) return;
    const t2 = window.setTimeout(() => {
      if (!trackRef.current.playing) return;
      logRendererError({ source: "bgm-yt", message: `ready 미수신(8s) host=${hostUrl}` });
      setYtError("유튜브 플레이어가 준비되지 않았어요. 잠시 뒤 다시 시도해 주세요.");
    }, 8e3);
    return () => window.clearTimeout(t2);
  }, [hostUrl, ready, setYtError]);
  reactExports.useEffect(() => {
    const resume = () => {
      if (!ready || !trackRef.current.playing) return;
      if (endedRef.current) return;
      send({ type: "mute", on: bgmMuted });
      send({ type: "play" });
    };
    window.addEventListener("pointerdown", resume);
    window.addEventListener("keydown", resume);
    return () => {
      window.removeEventListener("pointerdown", resume);
      window.removeEventListener("keydown", resume);
    };
  }, [ready, bgmMuted, send]);
  if (!hostUrl) return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, {});
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "iframe",
    {
      ref: frameRef,
      src: hostUrl,
      title: "bgm-yt",
      "aria-hidden": true,
      "data-bgm-host": true,
      allow: "autoplay; encrypted-media",
      style: { position: "fixed", left: -9999, top: 0, width: 320, height: 180, border: 0, pointerEvents: "none", opacity: 0 }
    }
  );
}
function BgmEngine() {
  const tracks = useBgmStore((s) => s.tracks);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: tracks.map(
    (t2) => t2.kind === "youtube" ? /* @__PURE__ */ jsxRuntimeExports.jsx(YtTrack, { track: t2 }, t2.trackId) : /* @__PURE__ */ jsxRuntimeExports.jsx(FileTrack, { track: t2 }, t2.trackId)
  ) });
}
function DmToast() {
  const toast = useDmStore((s) => s.toast);
  const peers = useDmStore((s) => s.peers);
  const openWith = useDmStore((s) => s.openWith);
  const clearToast = useDmStore((s) => s.clearToast);
  reactExports.useEffect(() => {
    if (!toast) return;
    const t2 = setTimeout(clearToast, 4500);
    return () => clearTimeout(t2);
  }, [toast, clearToast]);
  if (!toast) return null;
  const av = toast.avatar ?? peers[toast.convoId]?.avatar;
  const safe = dmAvatarUrl(av);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "dm-toast", onClick: () => {
    openWith(toast.convoId);
    clearToast();
  }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "dm-toast-av", style: { background: safe ? `center/cover url(${safe})` : "#8b93a7" }, children: safe ? "" : toast.name[0] ?? "?" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dm-toast-main", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("b", { className: "dm-toast-name", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { name: "forum", size: 12 }),
        " ",
        toast.name
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dm-toast-text", children: toast.text })
    ] })
  ] });
}
const MS_DAY = 864e5;
const REMIND_HORIZON_DAYS = 3;
function dayMs(key) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(key)) return null;
  const [y2, m2, d] = key.split("-").map(Number);
  const t2 = new Date(y2, m2 - 1, d);
  if (t2.getFullYear() !== y2 || t2.getMonth() !== m2 - 1 || t2.getDate() !== d) return null;
  return t2.getTime();
}
function todayKey(now = /* @__PURE__ */ new Date()) {
  const p2 = (n2) => String(n2).padStart(2, "0");
  return `${now.getFullYear()}-${p2(now.getMonth() + 1)}-${p2(now.getDate())}`;
}
function daysInMonth(year, month0) {
  return new Date(year, month0 + 1, 0).getDate();
}
function occursOn(anchorKey, ev, targetKey) {
  if (anchorKey === targetKey) return true;
  const rep = ev.repeat;
  if (!rep) return false;
  const a = dayMs(anchorKey);
  const t2 = dayMs(targetKey);
  if (a === null || t2 === null || t2 < a) return false;
  if (ev.repeatUntil && targetKey > ev.repeatUntil) return false;
  const [, am, ad2] = anchorKey.split("-").map(Number);
  const [ty, tm, td2] = targetKey.split("-").map(Number);
  if (rep === "weekly") return Math.round((t2 - a) / MS_DAY) % 7 === 0;
  if (rep === "biweekly") return Math.round((t2 - a) / MS_DAY) % 14 === 0;
  if (rep === "monthly") return td2 === Math.min(ad2, daysInMonth(ty, tm - 1));
  return am === tm && td2 === Math.min(ad2, daysInMonth(ty, tm - 1));
}
function eventsOnDay(calEvents, dateKey) {
  const out = [];
  for (const anchorKey of Object.keys(calEvents).sort()) {
    const list2 = calEvents[anchorKey];
    if (!Array.isArray(list2)) continue;
    for (const ev of list2) if (occursOn(anchorKey, ev, dateKey)) out.push({ anchorKey, ev });
  }
  return out;
}
function upcomingEvents(calEvents, now = /* @__PURE__ */ new Date(), horizonDays = REMIND_HORIZON_DAYS) {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const out = [];
  for (let dday = 0; dday <= horizonDays; dday++) {
    const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + dday);
    const dateKey = todayKey(d);
    for (const { ev } of eventsOnDay(calEvents, dateKey)) out.push({ dateKey, dday, ev });
  }
  return out;
}
function ddayLabel(dday) {
  if (dday === 0) return "오늘";
  if (dday === 1) return "내일";
  return `D-${dday}`;
}
const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];
function fmtDayShort(dateKey) {
  const t2 = dayMs(dateKey);
  if (t2 === null) return dateKey;
  const d = new Date(t2);
  return `${d.getMonth() + 1}월 ${d.getDate()}일 (${WEEKDAYS[d.getDay()]})`;
}
const ACK_KEY = "orpg-cal-ack";
const TOAST_KEY = "orpg-cal-toast";
function readJson(key) {
  try {
    const parsed = JSON.parse(localStorage.getItem(key) ?? "");
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}
function writeJson(key, value2) {
  try {
    localStorage.setItem(key, JSON.stringify(value2));
  } catch {
  }
}
function calAckSet(accountId, now = /* @__PURE__ */ new Date()) {
  const rec = readJson(ACK_KEY)[accountId];
  if (!rec || rec.day !== todayKey(now) || !Array.isArray(rec.ids)) return /* @__PURE__ */ new Set();
  return new Set(rec.ids.filter((x) => typeof x === "string"));
}
function ackCalEvents(accountId, ids, now = /* @__PURE__ */ new Date()) {
  if (!accountId || ids.length === 0) return;
  const all = readJson(ACK_KEY);
  const merged = /* @__PURE__ */ new Set([...calAckSet(accountId, now), ...ids]);
  all[accountId] = { day: todayKey(now), ids: [...merged] };
  writeJson(ACK_KEY, all);
}
function wasToastShownToday(accountId, now = /* @__PURE__ */ new Date()) {
  return readJson(TOAST_KEY)[accountId] === todayKey(now);
}
function markToastShown(accountId, now = /* @__PURE__ */ new Date()) {
  if (!accountId) return;
  const all = readJson(TOAST_KEY);
  all[accountId] = todayKey(now);
  writeJson(TOAST_KEY, all);
}
const MAX_LINES = 3;
let activeGateKey = null;
function CalendarToast() {
  const accountId = useAuthStore((s) => s.account?.id);
  const ownerId = useLobbyStore((s) => s.ownerId);
  const openWidget = useLobbyStore((s) => s.openWidget);
  const [items, setItems] = reactExports.useState(null);
  reactExports.useEffect(() => {
    setItems(null);
    if (!accountId || ownerId !== accountId) return;
    const gate = accountId + ":" + todayKey();
    const resumed = activeGateKey === gate;
    if (!resumed && wasToastShownToday(accountId)) return;
    const list2 = upcomingEvents(useLobbyStore.getState().calEvents);
    if (list2.length === 0) return;
    if (!resumed) {
      markToastShown(accountId);
      activeGateKey = gate;
      playSfx("notify");
    }
    setItems(list2);
    const t2 = setTimeout(() => {
      activeGateKey = null;
      setItems(null);
    }, 8e3);
    return () => clearTimeout(t2);
  }, [accountId, ownerId]);
  if (!items) return null;
  const extra = items.length - MAX_LINES;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      className: "cal-toast",
      onClick: () => {
        activeGateKey = null;
        openWidget("calendar");
        setItems(null);
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "cal-toast-ic", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { name: "event", size: 18 }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "cal-toast-main", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("b", { className: "cal-toast-title", children: "다가오는 일정" }),
          items.slice(0, MAX_LINES).map((u2) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "cal-toast-line", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "cal-toast-dot", style: { background: u2.ev.color } }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("b", { className: "cal-toast-dday", children: ddayLabel(u2.dday) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "cal-toast-date", children: fmtDayShort(u2.dateKey) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "cal-toast-tx", children: u2.ev.text })
          ] }, u2.dateKey + ":" + u2.ev.id)),
          extra > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "cal-toast-more", children: [
            "+",
            extra,
            "건 더 (클릭해서 캘린더 열기)"
          ] })
        ] })
      ]
    }
  );
}
class LazyWindowBoundary extends reactExports.Component {
  state = { failed: false, dismissed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error) {
    logRendererError({
      message: error.message,
      stack: error.stack ?? "",
      source: "lazy-window"
    });
  }
  render() {
    if (!this.state.failed) return this.props.children;
    if (this.state.dismissed) return null;
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: bar, role: "alert", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "창을 열지 못했어요. 프로그램이 업데이트되었을 수 있습니다." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { style: btnPri$1, onClick: () => window.location.reload(), children: "새로고침" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { style: btn$1, onClick: () => this.setState({ dismissed: true }), children: "닫기" })
    ] });
  }
}
function LazyWindow({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(LazyWindowBoundary, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(reactExports.Suspense, { fallback: null, children }) });
}
const bar = {
  position: "fixed",
  left: "50%",
  bottom: 24,
  transform: "translateX(-50%)",
  zIndex: 9e3,
  display: "flex",
  alignItems: "center",
  gap: 10,
  padding: "10px 14px",
  borderRadius: 10,
  fontSize: 13,
  background: "#1a1d25",
  color: "#eef0f6",
  border: "1px solid #333947",
  boxShadow: "0 6px 22px rgba(0,0,0,.38)"
};
const btnBase$1 = {
  padding: "5px 12px",
  borderRadius: 7,
  fontSize: 12.5,
  fontWeight: 600,
  cursor: "pointer",
  border: "1px solid #3a4152"
};
const btnPri$1 = { ...btnBase$1, background: "#5b6cff", borderColor: "#5b6cff", color: "#fff" };
const btn$1 = { ...btnBase$1, background: "transparent", color: "#c3c8d4" };
const RELOADED_KEY = "orpg-chunk-reloaded";
function alreadyReloaded() {
  try {
    return sessionStorage.getItem(RELOADED_KEY) === "1";
  } catch {
    return true;
  }
}
function markReloaded() {
  try {
    sessionStorage.setItem(RELOADED_KEY, "1");
  } catch {
  }
}
function lazyChunk(load) {
  return reactExports.lazy(
    () => load().catch((e) => {
      if (alreadyReloaded()) throw e;
      markReloaded();
      window.location.reload();
      return new Promise(() => {
      });
    })
  );
}
function dataUrlToBlob(dataUrl) {
  const comma = dataUrl.indexOf(",");
  if (comma < 0) return null;
  const meta = dataUrl.slice(5, comma);
  const isB64 = /;base64/i.test(meta);
  const mime = meta.split(";")[0] || "application/octet-stream";
  const body = dataUrl.slice(comma + 1);
  try {
    if (isB64) {
      const bin = atob(body);
      const arr = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
      return new Blob([arr], { type: mime });
    }
    return new Blob([decodeURIComponent(body)], { type: mime });
  } catch {
    return null;
  }
}
function RestartImg({ src, playKey, className, alt = "" }) {
  const isData = src.startsWith("data:");
  const [blobUrl, setBlobUrl] = reactExports.useState(null);
  reactExports.useLayoutEffect(() => {
    if (!isData) {
      setBlobUrl(null);
      return;
    }
    const blob = dataUrlToBlob(src);
    if (!blob) {
      setBlobUrl(null);
      return;
    }
    const u2 = URL.createObjectURL(blob);
    setBlobUrl(u2);
    return () => URL.revokeObjectURL(u2);
  }, [src, playKey, isData]);
  const finalSrc = isData ? blobUrl ?? src : src + (src.includes("?") ? "&" : "?") + "_r=" + playKey;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("img", { className, src: finalSrc, alt, draggable: false });
}
const MAX_SOUND_MS = 10 * 60 * 1e3;
const FADE_MS = 600;
const FADE_STEP_MS = 50;
const SILENT_WAV = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";
let vcAudio = null;
function getVcAudio() {
  if (!vcAudio) {
    vcAudio = new Audio();
    vcAudio.crossOrigin = "anonymous";
  }
  return vcAudio;
}
function primeVisualCardAudio() {
  try {
    const a = getVcAudio();
    if (a.src && !a.paused) return;
    a.src = SILENT_WAV;
    void a.play().catch(() => {
    });
  } catch {
  }
}
function VisualCardOverlay() {
  const trigger = useNetStore((s) => s.cardTrigger);
  const baseNonce = reactExports.useRef(useNetStore.getState().cardTrigger?.nonce ?? 0);
  const [active2, setActive] = reactExports.useState(null);
  const audioRef = reactExports.useRef(null);
  const cardVolume = useUIStore((s) => s.cardVolume);
  const cardMuted = useUIStore((s) => s.cardMuted);
  const cardVol = cardMuted ? 0 : cardVolume;
  const cardVolRef = reactExports.useRef(cardVol);
  cardVolRef.current = cardVol;
  const timerRef = reactExports.useRef(null);
  const soundTimerRef = reactExports.useRef(null);
  const fadeRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (!trigger) {
      baseNonce.current = 0;
      return;
    }
    if (trigger.nonce <= baseNonce.current) return;
    setActive({
      nonce: trigger.nonce,
      image: trigger.card.image,
      sound: trigger.card.sound,
      soundSec: trigger.card.soundSec,
      displaySec: trigger.card.displaySec
    });
  }, [trigger?.nonce]);
  reactExports.useEffect(() => {
    if (!active2) return;
    if (timerRef.current) clearTimeout(timerRef.current);
    if (soundTimerRef.current) clearTimeout(soundTimerRef.current);
    const a = active2.sound ? getVcAudio() : null;
    audioRef.current = a;
    const hasVisual = !!active2.image;
    const dismiss = () => setActive((cur) => cur && cur.nonce === active2.nonce ? null : cur);
    if (a && active2.sound) {
      a.src = resolveAssetUrl(active2.sound);
      a.currentTime = 0;
      setElementVolume(a, cardVolRef.current, { allowCross: true });
      void a.play().catch(() => {
      });
      a.onended = hasVisual ? null : dismiss;
      if (active2.soundSec) {
        const cutMs = Math.min(active2.soundSec * 1e3, MAX_SOUND_MS);
        soundTimerRef.current = setTimeout(() => {
          let fadeLevel = 1;
          fadeRef.current = setInterval(() => {
            const el2 = audioRef.current;
            fadeLevel = Math.max(0, fadeLevel - FADE_STEP_MS / FADE_MS);
            if (el2) setElementVolume(el2, fadeLevel * cardVolRef.current, { allowCross: true });
            if (fadeLevel <= 0) {
              if (fadeRef.current) clearInterval(fadeRef.current);
              fadeRef.current = null;
              if (hasVisual) audioRef.current?.pause();
              else dismiss();
            }
          }, FADE_STEP_MS);
        }, Math.max(0, cutMs - FADE_MS));
      } else if (!hasVisual) {
        soundTimerRef.current = setTimeout(dismiss, MAX_SOUND_MS);
      }
    }
    if (hasVisual && active2.displaySec) {
      timerRef.current = setTimeout(dismiss, Math.min(active2.displaySec * 1e3, MAX_SOUND_MS));
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (soundTimerRef.current) clearTimeout(soundTimerRef.current);
      if (fadeRef.current) {
        clearInterval(fadeRef.current);
        fadeRef.current = null;
      }
      if (a) {
        a.onended = null;
        a.pause();
      }
    };
  }, [active2]);
  reactExports.useEffect(() => {
    const el2 = audioRef.current;
    if (el2 && !fadeRef.current) setElementVolume(el2, cardVol, { allowCross: true });
  }, [cardVol]);
  if (!active2) return null;
  if (!active2.image) {
    return active2.sound ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fxcard-soundchip", title: "클릭해 정지 (내 화면만)", onClick: () => setActive(null), children: "♪ 음향 재생 중 · 정지" }) : null;
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fxcard-overlay vcard", onClick: () => setActive(null), "aria-hidden": true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(RestartImg, { className: "fxcard-img", src: resolveAssetUrl(active2.image), playKey: active2.nonce }) }, active2.nonce);
}
let unlockedOnce = false;
function AudioUnlock() {
  const [done, setDone] = reactExports.useState(unlockedOnce);
  reactExports.useEffect(() => {
    if (done) return;
    const onTap = () => {
      unlockedOnce = true;
      resumeAudioContext();
      unlockSfxPool();
      unlockSoundPool();
      primeVisualCardAudio();
      setDone(true);
    };
    window.addEventListener("pointerdown", onTap, { once: true, capture: true });
    return () => window.removeEventListener("pointerdown", onTap, true);
  }, [done]);
  if (done) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "audio-unlock-chip", children: "화면을 한 번 탭하면 소리가 켜져요 🔊" });
}
const ReactDOMClient = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  get createRoot() {
    return createRoot;
  },
  get hydrateRoot() {
    return hydrateRoot;
  }
}, Symbol.toStringTag, { value: "Module" }));
function normalizeHex(v2) {
  let t2 = (v2 ?? "").trim().replace(/^#/, "");
  if (/^[0-9a-fA-F]{3}$/.test(t2))
    t2 = t2.split("").map((c) => c + c).join("");
  return /^[0-9a-fA-F]{6}$/.test(t2) ? "#" + t2.toLowerCase() : "";
}
async function pickScreenColor() {
  const Eye = window.EyeDropper;
  if (!Eye) return void 0;
  try {
    const { sRGBHex } = await new Eye().open();
    return sRGBHex;
  } catch {
    return void 0;
  }
}
function ColorField({ value: value2, def = "#888888", onChange, title: title2, copy = true, eyedrop = false }) {
  const [text, setText] = reactExports.useState(value2 || "");
  const [copied, setCopied] = reactExports.useState(false);
  reactExports.useEffect(() => setText(value2 || ""), [value2]);
  const swatch = value2 || def;
  async function doCopy() {
    const hex = (value2 || def).toUpperCase();
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(hex);
      } else {
        const ta2 = document.createElement("textarea");
        ta2.value = hex;
        ta2.style.position = "fixed";
        ta2.style.opacity = "0";
        document.body.appendChild(ta2);
        ta2.select();
        document.execCommand("copy");
        ta2.remove();
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 900);
    } catch {
    }
  }
  async function doEyedrop() {
    const before = document.activeElement;
    const field = before && before.tagName !== "BUTTON" ? before : null;
    const hex = await pickScreenColor();
    const h = hex ? normalizeHex(hex) : "";
    if (h) onChange(h);
    reviveImeFocus(field);
  }
  const eyedropSupported = typeof window !== "undefined" && "EyeDropper" in window;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "colorfield", title: title2, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "colorfield-sw", style: { background: swatch }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "color", value: swatch, onChange: (e) => onChange(e.target.value) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        className: "colorfield-hex",
        value: text,
        spellCheck: false,
        placeholder: def,
        "aria-label": title2 ? `${title2} HEX` : "HEX",
        onChange: (e) => {
          setText(e.target.value);
          const h = normalizeHex(e.target.value);
          if (h) onChange(h);
        },
        onFocus: (e) => e.currentTarget.select(),
        onBlur: () => setText(value2 || "")
      }
    ),
    eyedrop && eyedropSupported && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        className: "colorfield-copy",
        title: "화면에서 색 찍기",
        onClick: () => void doEyedrop(),
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { name: "colorize", size: 12 })
      }
    ),
    copy && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "colorfield-copy", title: "HEX 복사", onClick: () => void doCopy(), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { name: copied ? "check" : "content_copy", size: 12 }) })
  ] });
}
const WindowActionsSlot = reactExports.createContext(null);
function WindowActions({ children }) {
  const slot = reactExports.useContext(WindowActionsSlot);
  if (slot) return reactDomExports.createPortal(children, slot);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children });
}
const GRID = 8;
function snap(v2, grid = GRID) {
  return Math.round(v2 / grid) * grid;
}
function snapXY(x, y2, grid = GRID) {
  return { x: snap(x, grid), y: snap(y2, grid) };
}
function clamp(v2, min, max2) {
  return Math.max(min, Math.min(max2, v2));
}
function HintTip({ text, label }) {
  const [spot, setSpot] = reactExports.useState(null);
  const ref = reactExports.useRef(null);
  const pinned = reactExports.useRef(false);
  const place = reactExports.useCallback(() => {
    const el2 = ref.current;
    if (!el2) return;
    const doc = el2.ownerDocument;
    const vw = doc.documentElement.clientWidth || 320;
    const vh2 = doc.documentElement.clientHeight || 480;
    const width = Math.min(280, Math.max(180, vw - 16));
    const r2 = el2.getBoundingClientRect();
    const left = Math.max(8, Math.min(r2.left + r2.width / 2 - width / 2, vw - width - 8));
    const flip = vh2 - r2.bottom < 120 && r2.top > 120;
    setSpot(flip ? { left, width, bottom: vh2 - r2.top + 6 } : { left, width, top: r2.bottom + 6 });
  }, []);
  const open2 = reactExports.useCallback(() => place(), [place]);
  const close = reactExports.useCallback(() => {
    pinned.current = false;
    setSpot(null);
  }, []);
  reactExports.useEffect(() => {
    if (!spot) return;
    const host = ref.current?.ownerDocument;
    if (!host) return;
    const away = (e) => {
      if (!ref.current?.contains(e.target)) close();
    };
    const esc = (e) => {
      if (e.key === "Escape") close();
    };
    host.addEventListener("pointerdown", away);
    host.addEventListener("keydown", esc);
    host.addEventListener("scroll", place, true);
    host.defaultView?.addEventListener("resize", place);
    return () => {
      host.removeEventListener("pointerdown", away);
      host.removeEventListener("keydown", esc);
      host.removeEventListener("scroll", place, true);
      host.defaultView?.removeEventListener("resize", place);
    };
  }, [spot, place, close]);
  const bubble = spot && reactDomExports.createPortal(
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "span",
      {
        className: "hinttip-bub",
        role: "tooltip",
        style: { left: spot.left, width: spot.width, top: spot.top, bottom: spot.bottom },
        children: text
      }
    ),
    ref.current?.ownerDocument.body ?? document.body
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "hinttip" + (spot ? " open" : ""), ref, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        className: "hinttip-btn",
        "aria-label": label ?? "설명 보기",
        "aria-expanded": !!spot,
        onPointerEnter: (e) => {
          if (e.pointerType === "mouse") open2();
        },
        onPointerLeave: (e) => {
          if (e.pointerType === "mouse" && !pinned.current) close();
        },
        onFocus: open2,
        onBlur: () => {
          if (!pinned.current) close();
        },
        onClick: () => {
          if (spot && pinned.current) close();
          else {
            pinned.current = true;
            open2();
          }
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { name: "help", size: 13 })
      }
    ),
    bubble
  ] });
}
const targets = /* @__PURE__ */ new Map();
const listeners = /* @__PURE__ */ new Set();
let lastTouched = null;
function notify() {
  for (const fn of [...listeners]) {
    try {
      fn();
    } catch {
    }
  }
}
function register(t2) {
  targets.set(t2.winId, t2);
  if (!lastTouched) lastTouched = t2.winId;
  notify();
  return () => {
    if (targets.get(t2.winId) === t2) targets.delete(t2.winId);
    if (lastTouched === t2.winId) lastTouched = targets.keys().next().value ?? null;
    notify();
  };
}
function touch(winId) {
  if (lastTouched === winId || !targets.has(winId)) return;
  lastTouched = winId;
  notify();
}
function active() {
  if (lastTouched) {
    const t2 = targets.get(lastTouched);
    if (t2) return t2;
  }
  return targets.values().next().value;
}
function list() {
  return [...targets.values()];
}
function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
const compose = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  active,
  list,
  register,
  subscribe,
  touch
}, Symbol.toStringTag, { value: "Module" }));
function warnUnprefixedIds(d) {
  const prefix = d.id + ":";
  const bad = [
    ...d.icons.filter((i) => !i.id.startsWith(prefix)).map((i) => `아이콘 ${i.id}`),
    ...Object.keys(d.widgets).filter((k2) => !k2.startsWith(prefix)).map((k2) => `위젯 ${k2}`),
    ...(d.roomActions ?? []).filter((a) => !a.id.startsWith(prefix)).map((a) => `방 버튼 ${a.id}`),
    ...(d.profileActions ?? []).filter((a) => !a.id.startsWith(prefix)).map((a) => `프로필 버튼 ${a.id}`)
  ];
  if (bad.length) {
    console.warn(`[확장팩 ${d.id}] id 에 '${prefix}' 접두가 없습니다: ${bad.join(", ")}`);
  }
}
const useExpansionRegistry = create((set) => ({
  byId: {},
  register: (d) => {
    warnUnprefixedIds(d);
    set((s) => ({ byId: { ...s.byId, [d.id]: d } }));
  },
  unregister: (id2) => set((s) => {
    const next = { ...s.byId };
    delete next[id2];
    return { byId: next };
  })
}));
function expansionIcons(byId) {
  return Object.values(byId).flatMap((d) => d.icons);
}
function expansionWidgetDefs(byId) {
  const out = {};
  for (const d of Object.values(byId)) Object.assign(out, d.widgets);
  return out;
}
function expansionOverlayEntries(byId) {
  return Object.values(byId).flatMap((d) => (d.overlays ?? []).map((Comp, i) => ({ key: `${d.id}#${i}`, Comp })));
}
function expansionRoomActions(byId) {
  return Object.values(byId).flatMap((d) => d.roomActions ?? []);
}
function expansionProfileActions(byId) {
  return Object.values(byId).flatMap((d) => d.profileActions ?? []);
}
var u8 = Uint8Array, u16 = Uint16Array, i32 = Int32Array;
var fleb = new u8([
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  1,
  1,
  1,
  1,
  2,
  2,
  2,
  2,
  3,
  3,
  3,
  3,
  4,
  4,
  4,
  4,
  5,
  5,
  5,
  5,
  0,
  /* unused */
  0,
  0,
  /* impossible */
  0
]);
var fdeb = new u8([
  0,
  0,
  0,
  0,
  1,
  1,
  2,
  2,
  3,
  3,
  4,
  4,
  5,
  5,
  6,
  6,
  7,
  7,
  8,
  8,
  9,
  9,
  10,
  10,
  11,
  11,
  12,
  12,
  13,
  13,
  /* unused */
  0,
  0
]);
var clim = new u8([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]);
var freb = function(eb2, start) {
  var b = new u16(31);
  for (var i = 0; i < 31; ++i) {
    b[i] = start += 1 << eb2[i - 1];
  }
  var r2 = new i32(b[30]);
  for (var i = 1; i < 30; ++i) {
    for (var j = b[i]; j < b[i + 1]; ++j) {
      r2[j] = j - b[i] << 5 | i;
    }
  }
  return { b, r: r2 };
};
var _a = freb(fleb, 2), fl = _a.b, revfl = _a.r;
fl[28] = 258, revfl[258] = 28;
var _b = freb(fdeb, 0), fd = _b.b, revfd = _b.r;
var rev = new u16(32768);
for (var i = 0; i < 32768; ++i) {
  var x = (i & 43690) >> 1 | (i & 21845) << 1;
  x = (x & 52428) >> 2 | (x & 13107) << 2;
  x = (x & 61680) >> 4 | (x & 3855) << 4;
  rev[i] = ((x & 65280) >> 8 | (x & 255) << 8) >> 1;
}
var hMap = function(cd2, mb2, r2) {
  var s = cd2.length;
  var i = 0;
  var l2 = new u16(mb2);
  for (; i < s; ++i) {
    if (cd2[i])
      ++l2[cd2[i] - 1];
  }
  var le2 = new u16(mb2);
  for (i = 1; i < mb2; ++i) {
    le2[i] = le2[i - 1] + l2[i - 1] << 1;
  }
  var co;
  if (r2) {
    co = new u16(1 << mb2);
    var rvb = 15 - mb2;
    for (i = 0; i < s; ++i) {
      if (cd2[i]) {
        var sv = i << 4 | cd2[i];
        var r_1 = mb2 - cd2[i];
        var v2 = le2[cd2[i] - 1]++ << r_1;
        for (var m2 = v2 | (1 << r_1) - 1; v2 <= m2; ++v2) {
          co[rev[v2] >> rvb] = sv;
        }
      }
    }
  } else {
    co = new u16(s);
    for (i = 0; i < s; ++i) {
      if (cd2[i]) {
        co[i] = rev[le2[cd2[i] - 1]++] >> 15 - cd2[i];
      }
    }
  }
  return co;
};
var flt = new u8(288);
for (var i = 0; i < 144; ++i)
  flt[i] = 8;
for (var i = 144; i < 256; ++i)
  flt[i] = 9;
for (var i = 256; i < 280; ++i)
  flt[i] = 7;
for (var i = 280; i < 288; ++i)
  flt[i] = 8;
var fdt = new u8(32);
for (var i = 0; i < 32; ++i)
  fdt[i] = 5;
var flm = /* @__PURE__ */ hMap(flt, 9, 0), flrm = /* @__PURE__ */ hMap(flt, 9, 1);
var fdm = /* @__PURE__ */ hMap(fdt, 5, 0), fdrm = /* @__PURE__ */ hMap(fdt, 5, 1);
var max = function(a) {
  var m2 = a[0];
  for (var i = 1; i < a.length; ++i) {
    if (a[i] > m2)
      m2 = a[i];
  }
  return m2;
};
var bits = function(d, p2, m2) {
  var o = p2 / 8 | 0;
  return (d[o] | d[o + 1] << 8) >> (p2 & 7) & m2;
};
var bits16 = function(d, p2) {
  var o = p2 / 8 | 0;
  return (d[o] | d[o + 1] << 8 | d[o + 2] << 16) >> (p2 & 7);
};
var shft = function(p2) {
  return (p2 + 7) / 8 | 0;
};
var slc = function(v2, s, e) {
  if (s == null || s < 0)
    s = 0;
  if (e == null || e > v2.length)
    e = v2.length;
  return new u8(v2.subarray(s, e));
};
var ec = [
  "unexpected EOF",
  "invalid block type",
  "invalid length/literal",
  "invalid distance",
  "stream finished",
  "no stream handler",
  ,
  // determined by compression function
  "no callback",
  "invalid UTF-8 data",
  "extra field too long",
  "date not in range 1980-2099",
  "filename too long",
  "stream finishing",
  "invalid zip data"
  // determined by unknown compression method
];
var err = function(ind, msg, nt) {
  var e = new Error(msg || ec[ind]);
  e.code = ind;
  if (Error.captureStackTrace)
    Error.captureStackTrace(e, err);
  if (!nt)
    throw e;
  return e;
};
var inflt = function(dat, st, buf, dict) {
  var sl2 = dat.length, dl2 = dict ? dict.length : 0;
  if (!sl2 || st.f && !st.l)
    return buf || new u8(0);
  var noBuf = !buf;
  var resize = noBuf || st.i != 2;
  var noSt = st.i;
  if (noBuf)
    buf = new u8(sl2 * 3);
  var cbuf = function(l3) {
    var bl2 = buf.length;
    if (l3 > bl2) {
      var nbuf = new u8(Math.max(bl2 * 2, l3));
      nbuf.set(buf);
      buf = nbuf;
    }
  };
  var final = st.f || 0, pos = st.p || 0, bt = st.b || 0, lm = st.l, dm = st.d, lbt = st.m, dbt = st.n;
  var tbts = sl2 * 8;
  do {
    if (!lm) {
      final = bits(dat, pos, 1);
      var type = bits(dat, pos + 1, 3);
      pos += 3;
      if (!type) {
        var s = shft(pos) + 4, l2 = dat[s - 4] | dat[s - 3] << 8, t2 = s + l2;
        if (t2 > sl2) {
          if (noSt)
            err(0);
          break;
        }
        if (resize)
          cbuf(bt + l2);
        buf.set(dat.subarray(s, t2), bt);
        st.b = bt += l2, st.p = pos = t2 * 8, st.f = final;
        continue;
      } else if (type == 1)
        lm = flrm, dm = fdrm, lbt = 9, dbt = 5;
      else if (type == 2) {
        var hLit = bits(dat, pos, 31) + 257, hcLen = bits(dat, pos + 10, 15) + 4;
        var tl2 = hLit + bits(dat, pos + 5, 31) + 1;
        pos += 14;
        var ldt = new u8(tl2);
        var clt = new u8(19);
        for (var i = 0; i < hcLen; ++i) {
          clt[clim[i]] = bits(dat, pos + i * 3, 7);
        }
        pos += hcLen * 3;
        var clb = max(clt), clbmsk = (1 << clb) - 1;
        var clm = hMap(clt, clb, 1);
        for (var i = 0; i < tl2; ) {
          var r2 = clm[bits(dat, pos, clbmsk)];
          pos += r2 & 15;
          var s = r2 >> 4;
          if (s < 16) {
            ldt[i++] = s;
          } else {
            var c = 0, n2 = 0;
            if (s == 16)
              n2 = 3 + bits(dat, pos, 3), pos += 2, c = ldt[i - 1];
            else if (s == 17)
              n2 = 3 + bits(dat, pos, 7), pos += 3;
            else if (s == 18)
              n2 = 11 + bits(dat, pos, 127), pos += 7;
            while (n2--)
              ldt[i++] = c;
          }
        }
        var lt = ldt.subarray(0, hLit), dt = ldt.subarray(hLit);
        lbt = max(lt);
        dbt = max(dt);
        lm = hMap(lt, lbt, 1);
        dm = hMap(dt, dbt, 1);
      } else
        err(1);
      if (pos > tbts) {
        if (noSt)
          err(0);
        break;
      }
    }
    if (resize)
      cbuf(bt + 131072);
    var lms = (1 << lbt) - 1, dms = (1 << dbt) - 1;
    var lpos = pos;
    for (; ; lpos = pos) {
      var c = lm[bits16(dat, pos) & lms], sym = c >> 4;
      pos += c & 15;
      if (pos > tbts) {
        if (noSt)
          err(0);
        break;
      }
      if (!c)
        err(2);
      if (sym < 256)
        buf[bt++] = sym;
      else if (sym == 256) {
        lpos = pos, lm = null;
        break;
      } else {
        var add = sym - 254;
        if (sym > 264) {
          var i = sym - 257, b = fleb[i];
          add = bits(dat, pos, (1 << b) - 1) + fl[i];
          pos += b;
        }
        var d = dm[bits16(dat, pos) & dms], dsym = d >> 4;
        if (!d)
          err(3);
        pos += d & 15;
        var dt = fd[dsym];
        if (dsym > 3) {
          var b = fdeb[dsym];
          dt += bits16(dat, pos) & (1 << b) - 1, pos += b;
        }
        if (pos > tbts) {
          if (noSt)
            err(0);
          break;
        }
        if (resize)
          cbuf(bt + 131072);
        var end = bt + add;
        if (bt < dt) {
          var shift = dl2 - dt, dend = Math.min(dt, end);
          if (shift + bt < 0)
            err(3);
          for (; bt < dend; ++bt)
            buf[bt] = dict[shift + bt];
        }
        for (; bt < end; ++bt)
          buf[bt] = buf[bt - dt];
      }
    }
    st.l = lm, st.p = lpos, st.b = bt, st.f = final;
    if (lm)
      final = 1, st.m = lbt, st.d = dm, st.n = dbt;
  } while (!final);
  return bt != buf.length && noBuf ? slc(buf, 0, bt) : buf.subarray(0, bt);
};
var wbits = function(d, p2, v2) {
  v2 <<= p2 & 7;
  var o = p2 / 8 | 0;
  d[o] |= v2;
  d[o + 1] |= v2 >> 8;
};
var wbits16 = function(d, p2, v2) {
  v2 <<= p2 & 7;
  var o = p2 / 8 | 0;
  d[o] |= v2;
  d[o + 1] |= v2 >> 8;
  d[o + 2] |= v2 >> 16;
};
var hTree = function(d, mb2) {
  var t2 = [];
  for (var i = 0; i < d.length; ++i) {
    if (d[i])
      t2.push({ s: i, f: d[i] });
  }
  var s = t2.length;
  var t22 = t2.slice();
  if (!s)
    return { t: et, l: 0 };
  if (s == 1) {
    var v2 = new u8(t2[0].s + 1);
    v2[t2[0].s] = 1;
    return { t: v2, l: 1 };
  }
  t2.sort(function(a, b) {
    return a.f - b.f;
  });
  t2.push({ s: -1, f: 25001 });
  var l2 = t2[0], r2 = t2[1], i0 = 0, i1 = 1, i2 = 2;
  t2[0] = { s: -1, f: l2.f + r2.f, l: l2, r: r2 };
  while (i1 != s - 1) {
    l2 = t2[t2[i0].f < t2[i2].f ? i0++ : i2++];
    r2 = t2[i0 != i1 && t2[i0].f < t2[i2].f ? i0++ : i2++];
    t2[i1++] = { s: -1, f: l2.f + r2.f, l: l2, r: r2 };
  }
  var maxSym = t22[0].s;
  for (var i = 1; i < s; ++i) {
    if (t22[i].s > maxSym)
      maxSym = t22[i].s;
  }
  var tr = new u16(maxSym + 1);
  var mbt = ln(t2[i1 - 1], tr, 0);
  if (mbt > mb2) {
    var i = 0, dt = 0;
    var lft = mbt - mb2, cst = 1 << lft;
    t22.sort(function(a, b) {
      return tr[b.s] - tr[a.s] || a.f - b.f;
    });
    for (; i < s; ++i) {
      var i2_1 = t22[i].s;
      if (tr[i2_1] > mb2) {
        dt += cst - (1 << mbt - tr[i2_1]);
        tr[i2_1] = mb2;
      } else
        break;
    }
    dt >>= lft;
    while (dt > 0) {
      var i2_2 = t22[i].s;
      if (tr[i2_2] < mb2)
        dt -= 1 << mb2 - tr[i2_2]++ - 1;
      else
        ++i;
    }
    for (; i >= 0 && dt; --i) {
      var i2_3 = t22[i].s;
      if (tr[i2_3] == mb2) {
        --tr[i2_3];
        ++dt;
      }
    }
    mbt = mb2;
  }
  return { t: new u8(tr), l: mbt };
};
var ln = function(n2, l2, d) {
  return n2.s == -1 ? Math.max(ln(n2.l, l2, d + 1), ln(n2.r, l2, d + 1)) : l2[n2.s] = d;
};
var lc = function(c) {
  var s = c.length;
  while (s && !c[--s])
    ;
  var cl2 = new u16(++s);
  var cli = 0, cln = c[0], cls = 1;
  var w2 = function(v2) {
    cl2[cli++] = v2;
  };
  for (var i = 1; i <= s; ++i) {
    if (c[i] == cln && i != s)
      ++cls;
    else {
      if (!cln && cls > 2) {
        for (; cls > 138; cls -= 138)
          w2(32754);
        if (cls > 2) {
          w2(cls > 10 ? cls - 11 << 5 | 28690 : cls - 3 << 5 | 12305);
          cls = 0;
        }
      } else if (cls > 3) {
        w2(cln), --cls;
        for (; cls > 6; cls -= 6)
          w2(8304);
        if (cls > 2)
          w2(cls - 3 << 5 | 8208), cls = 0;
      }
      while (cls--)
        w2(cln);
      cls = 1;
      cln = c[i];
    }
  }
  return { c: cl2.subarray(0, cli), n: s };
};
var clen = function(cf2, cl2) {
  var l2 = 0;
  for (var i = 0; i < cl2.length; ++i)
    l2 += cf2[i] * cl2[i];
  return l2;
};
var wfblk = function(out, pos, dat) {
  var s = dat.length;
  var o = shft(pos + 2);
  out[o] = s & 255;
  out[o + 1] = s >> 8;
  out[o + 2] = out[o] ^ 255;
  out[o + 3] = out[o + 1] ^ 255;
  for (var i = 0; i < s; ++i)
    out[o + i + 4] = dat[i];
  return (o + 4 + s) * 8;
};
var wblk = function(dat, out, final, syms, lf2, df2, eb2, li2, bs, bl2, p2) {
  wbits(out, p2++, final);
  ++lf2[256];
  var _a2 = hTree(lf2, 15), dlt = _a2.t, mlb = _a2.l;
  var _b2 = hTree(df2, 15), ddt = _b2.t, mdb = _b2.l;
  var _c = lc(dlt), lclt = _c.c, nlc = _c.n;
  var _d = lc(ddt), lcdt = _d.c, ndc = _d.n;
  var lcfreq = new u16(19);
  for (var i = 0; i < lclt.length; ++i)
    ++lcfreq[lclt[i] & 31];
  for (var i = 0; i < lcdt.length; ++i)
    ++lcfreq[lcdt[i] & 31];
  var _e = hTree(lcfreq, 7), lct = _e.t, mlcb = _e.l;
  var nlcc = 19;
  for (; nlcc > 4 && !lct[clim[nlcc - 1]]; --nlcc)
    ;
  var flen = bl2 + 5 << 3;
  var ftlen = clen(lf2, flt) + clen(df2, fdt) + eb2;
  var dtlen = clen(lf2, dlt) + clen(df2, ddt) + eb2 + 14 + 3 * nlcc + clen(lcfreq, lct) + 2 * lcfreq[16] + 3 * lcfreq[17] + 7 * lcfreq[18];
  if (bs >= 0 && flen <= ftlen && flen <= dtlen)
    return wfblk(out, p2, dat.subarray(bs, bs + bl2));
  var lm, ll2, dm, dl2;
  wbits(out, p2, 1 + (dtlen < ftlen)), p2 += 2;
  if (dtlen < ftlen) {
    lm = hMap(dlt, mlb, 0), ll2 = dlt, dm = hMap(ddt, mdb, 0), dl2 = ddt;
    var llm = hMap(lct, mlcb, 0);
    wbits(out, p2, nlc - 257);
    wbits(out, p2 + 5, ndc - 1);
    wbits(out, p2 + 10, nlcc - 4);
    p2 += 14;
    for (var i = 0; i < nlcc; ++i)
      wbits(out, p2 + 3 * i, lct[clim[i]]);
    p2 += 3 * nlcc;
    var lcts = [lclt, lcdt];
    for (var it = 0; it < 2; ++it) {
      var clct = lcts[it];
      for (var i = 0; i < clct.length; ++i) {
        var len = clct[i] & 31;
        wbits(out, p2, llm[len]), p2 += lct[len];
        if (len > 15)
          wbits(out, p2, clct[i] >> 5 & 127), p2 += clct[i] >> 12;
      }
    }
  } else {
    lm = flm, ll2 = flt, dm = fdm, dl2 = fdt;
  }
  for (var i = 0; i < li2; ++i) {
    var sym = syms[i];
    if (sym > 255) {
      var len = sym >> 18 & 31;
      wbits16(out, p2, lm[len + 257]), p2 += ll2[len + 257];
      if (len > 7)
        wbits(out, p2, sym >> 23 & 31), p2 += fleb[len];
      var dst = sym & 31;
      wbits16(out, p2, dm[dst]), p2 += dl2[dst];
      if (dst > 3)
        wbits16(out, p2, sym >> 5 & 8191), p2 += fdeb[dst];
    } else {
      wbits16(out, p2, lm[sym]), p2 += ll2[sym];
    }
  }
  wbits16(out, p2, lm[256]);
  return p2 + ll2[256];
};
var deo = /* @__PURE__ */ new i32([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]);
var et = /* @__PURE__ */ new u8(0);
var dflt = function(dat, lvl, plvl, pre2, post, st) {
  var s = st.z || dat.length;
  var o = new u8(pre2 + s + 5 * (1 + Math.ceil(s / 7e3)) + post);
  var w2 = o.subarray(pre2, o.length - post);
  var lst = st.l;
  var pos = (st.r || 0) & 7;
  if (lvl) {
    if (pos)
      w2[0] = st.r >> 3;
    var opt = deo[lvl - 1];
    var n2 = opt >> 13, c = opt & 8191;
    var msk_1 = (1 << plvl) - 1;
    var prev = st.p || new u16(32768), head = st.h || new u16(msk_1 + 1);
    var bs1_1 = Math.ceil(plvl / 3), bs2_1 = 2 * bs1_1;
    var hsh = function(i2) {
      return (dat[i2] ^ dat[i2 + 1] << bs1_1 ^ dat[i2 + 2] << bs2_1) & msk_1;
    };
    var syms = new i32(25e3);
    var lf2 = new u16(288), df2 = new u16(32);
    var lc_1 = 0, eb2 = 0, i = st.i || 0, li2 = 0, wi2 = st.w || 0, bs = 0;
    for (; i + 2 < s; ++i) {
      var hv = hsh(i);
      var imod = i & 32767, pimod = head[hv];
      prev[imod] = pimod;
      head[hv] = imod;
      if (wi2 <= i) {
        var rem = s - i;
        if ((lc_1 > 7e3 || li2 > 24576) && (rem > 423 || !lst)) {
          pos = wblk(dat, w2, 0, syms, lf2, df2, eb2, li2, bs, i - bs, pos);
          li2 = lc_1 = eb2 = 0, bs = i;
          for (var j = 0; j < 286; ++j)
            lf2[j] = 0;
          for (var j = 0; j < 30; ++j)
            df2[j] = 0;
        }
        var l2 = 2, d = 0, ch_1 = c, dif = imod - pimod & 32767;
        if (rem > 2 && hv == hsh(i - dif)) {
          var maxn = Math.min(n2, rem) - 1;
          var maxd = Math.min(32767, i);
          var ml2 = Math.min(258, rem);
          while (dif <= maxd && --ch_1 && imod != pimod) {
            if (dat[i + l2] == dat[i + l2 - dif]) {
              var nl2 = 0;
              for (; nl2 < ml2 && dat[i + nl2] == dat[i + nl2 - dif]; ++nl2)
                ;
              if (nl2 > l2) {
                l2 = nl2, d = dif;
                if (nl2 > maxn)
                  break;
                var mmd = Math.min(dif, nl2 - 2);
                var md2 = 0;
                for (var j = 0; j < mmd; ++j) {
                  var ti2 = i - dif + j & 32767;
                  var pti = prev[ti2];
                  var cd2 = ti2 - pti & 32767;
                  if (cd2 > md2)
                    md2 = cd2, pimod = ti2;
                }
              }
            }
            imod = pimod, pimod = prev[imod];
            dif += imod - pimod & 32767;
          }
        }
        if (d) {
          syms[li2++] = 268435456 | revfl[l2] << 18 | revfd[d];
          var lin = revfl[l2] & 31, din = revfd[d] & 31;
          eb2 += fleb[lin] + fdeb[din];
          ++lf2[257 + lin];
          ++df2[din];
          wi2 = i + l2;
          ++lc_1;
        } else {
          syms[li2++] = dat[i];
          ++lf2[dat[i]];
        }
      }
    }
    for (i = Math.max(i, wi2); i < s; ++i) {
      syms[li2++] = dat[i];
      ++lf2[dat[i]];
    }
    pos = wblk(dat, w2, lst, syms, lf2, df2, eb2, li2, bs, i - bs, pos);
    if (!lst) {
      st.r = pos & 7 | w2[pos / 8 | 0] << 3;
      pos -= 7;
      st.h = head, st.p = prev, st.i = i, st.w = wi2;
    }
  } else {
    for (var i = st.w || 0; i < s + lst; i += 65535) {
      var e = i + 65535;
      if (e >= s) {
        w2[pos / 8 | 0] = lst;
        e = s;
      }
      pos = wfblk(w2, pos + 1, dat.subarray(i, e));
    }
    st.i = s;
  }
  return slc(o, 0, pre2 + shft(pos) + post);
};
var crct = /* @__PURE__ */ function() {
  var t2 = new Int32Array(256);
  for (var i = 0; i < 256; ++i) {
    var c = i, k2 = 9;
    while (--k2)
      c = (c & 1 && -306674912) ^ c >>> 1;
    t2[i] = c;
  }
  return t2;
}();
var crc = function() {
  var c = -1;
  return {
    p: function(d) {
      var cr = c;
      for (var i = 0; i < d.length; ++i)
        cr = crct[cr & 255 ^ d[i]] ^ cr >>> 8;
      c = cr;
    },
    d: function() {
      return ~c;
    }
  };
};
var dopt = function(dat, opt, pre2, post, st) {
  if (!st) {
    st = { l: 1 };
    if (opt.dictionary) {
      var dict = opt.dictionary.subarray(-32768);
      var newDat = new u8(dict.length + dat.length);
      newDat.set(dict);
      newDat.set(dat, dict.length);
      dat = newDat;
      st.w = dict.length;
    }
  }
  return dflt(dat, opt.level == null ? 6 : opt.level, opt.mem == null ? st.l ? Math.ceil(Math.max(8, Math.min(13, Math.log(dat.length))) * 1.5) : 20 : 12 + opt.mem, pre2, post, st);
};
var mrg = function(a, b) {
  var o = {};
  for (var k2 in a)
    o[k2] = a[k2];
  for (var k2 in b)
    o[k2] = b[k2];
  return o;
};
var b2 = function(d, b) {
  return d[b] | d[b + 1] << 8;
};
var b4 = function(d, b) {
  return (d[b] | d[b + 1] << 8 | d[b + 2] << 16 | d[b + 3] << 24) >>> 0;
};
var b8 = function(d, b) {
  return b4(d, b) + b4(d, b + 4) * 4294967296;
};
var wbytes = function(d, b, v2) {
  for (; v2; ++b)
    d[b] = v2, v2 >>>= 8;
};
function deflateSync(data, opts) {
  return dopt(data, opts || {}, 0, 0);
}
function inflateSync(data, opts) {
  return inflt(data, { i: 2 }, opts && opts.out, opts && opts.dictionary);
}
var fltn = function(d, p2, t2, o) {
  for (var k2 in d) {
    var val = d[k2], n2 = p2 + k2, op = o;
    if (Array.isArray(val))
      op = mrg(o, val[1]), val = val[0];
    if (ArrayBuffer.isView(val))
      t2[n2] = [val, op];
    else {
      t2[n2 += "/"] = [new u8(0), op];
      fltn(val, n2, t2, o);
    }
  }
};
var te = typeof TextEncoder != "undefined" && /* @__PURE__ */ new TextEncoder();
var td = typeof TextDecoder != "undefined" && /* @__PURE__ */ new TextDecoder();
var tds = 0;
try {
  td.decode(et, { stream: true });
  tds = 1;
} catch (e) {
}
var dutf8 = function(d) {
  for (var r2 = "", i = 0; ; ) {
    var c = d[i++];
    var eb2 = (c > 127) + (c > 223) + (c > 239);
    if (i + eb2 > d.length)
      return { s: r2, r: slc(d, i - 1) };
    if (!eb2)
      r2 += String.fromCharCode(c);
    else if (eb2 == 3) {
      c = ((c & 15) << 18 | (d[i++] & 63) << 12 | (d[i++] & 63) << 6 | d[i++] & 63) - 65536, r2 += String.fromCharCode(55296 | c >> 10, 56320 | c & 1023);
    } else if (eb2 & 1)
      r2 += String.fromCharCode((c & 31) << 6 | d[i++] & 63);
    else
      r2 += String.fromCharCode((c & 15) << 12 | (d[i++] & 63) << 6 | d[i++] & 63);
  }
};
function strToU8(str, latin1) {
  var i;
  if (te)
    return te.encode(str);
  var l2 = str.length;
  var ar = new u8(str.length + (str.length >> 1));
  var ai2 = 0;
  var w2 = function(v2) {
    ar[ai2++] = v2;
  };
  for (var i = 0; i < l2; ++i) {
    if (ai2 + 5 > ar.length) {
      var n2 = new u8(ai2 + 8 + (l2 - i << 1));
      n2.set(ar);
      ar = n2;
    }
    var c = str.charCodeAt(i);
    if (c < 128 || latin1)
      w2(c);
    else if (c < 2048)
      w2(192 | c >> 6), w2(128 | c & 63);
    else if (c > 55295 && c < 57344)
      c = 65536 + (c & 1023 << 10) | str.charCodeAt(++i) & 1023, w2(240 | c >> 18), w2(128 | c >> 12 & 63), w2(128 | c >> 6 & 63), w2(128 | c & 63);
    else
      w2(224 | c >> 12), w2(128 | c >> 6 & 63), w2(128 | c & 63);
  }
  return slc(ar, 0, ai2);
}
function strFromU8(dat, latin1) {
  if (latin1) {
    var r2 = "";
    for (var i = 0; i < dat.length; i += 16384)
      r2 += String.fromCharCode.apply(null, dat.subarray(i, i + 16384));
    return r2;
  } else if (td) {
    return td.decode(dat);
  } else {
    var _a2 = dutf8(dat), s = _a2.s, r2 = _a2.r;
    if (r2.length)
      err(8);
    return s;
  }
}
var slzh = function(d, b) {
  return b + 30 + b2(d, b + 26) + b2(d, b + 28);
};
var zh = function(d, b, z2) {
  var fnl = b2(d, b + 28), efl = b2(d, b + 30), fn = strFromU8(d.subarray(b + 46, b + 46 + fnl), !(b2(d, b + 8) & 2048)), es = b + 46 + fnl;
  var _a2 = z64hs(d, es, efl, z2, b4(d, b + 20), b4(d, b + 24), b4(d, b + 42)), sc2 = _a2[0], su = _a2[1], off = _a2[2];
  return [b2(d, b + 10), sc2, su, fn, es + efl + b2(d, b + 32), off];
};
var z64hs = function(d, b, l2, z2, sc2, su, off) {
  var nsc = sc2 == 4294967295, nsu = su == 4294967295, noff = off == 4294967295, e = b + l2;
  var nf2 = nsc + nsu + noff;
  if (z2 && nf2) {
    for (; b + 4 < e; b += 4 + b2(d, b + 2)) {
      if (b2(d, b) == 1) {
        return [
          nsc ? b8(d, b + 4 + 8 * nsu) : sc2,
          nsu ? b8(d, b + 4) : su,
          noff ? b8(d, b + 4 + 8 * (nsu + nsc)) : off,
          1
        ];
      }
    }
    if (z2 < 2)
      err(13);
  }
  return [sc2, su, off, 0];
};
var exfl = function(ex) {
  var le2 = 0;
  if (ex) {
    for (var k2 in ex) {
      var l2 = ex[k2].length;
      if (l2 > 65535)
        err(9);
      le2 += l2 + 4;
    }
  }
  return le2;
};
var wzh = function(d, b, f2, fn, u2, c, ce2, co) {
  var fl2 = fn.length, ex = f2.extra, col = co && co.length;
  var exl = exfl(ex);
  wbytes(d, b, ce2 != null ? 33639248 : 67324752), b += 4;
  if (ce2 != null)
    d[b++] = 20, d[b++] = f2.os;
  d[b] = 20, b += 2;
  d[b++] = f2.flag << 1 | (c < 0 && 8), d[b++] = u2 && 8;
  d[b++] = f2.compression & 255, d[b++] = f2.compression >> 8;
  var dt = new Date(f2.mtime == null ? Date.now() : f2.mtime), y2 = dt.getFullYear() - 1980;
  if (y2 < 0 || y2 > 119)
    err(10);
  wbytes(d, b, y2 << 25 | dt.getMonth() + 1 << 21 | dt.getDate() << 16 | dt.getHours() << 11 | dt.getMinutes() << 5 | dt.getSeconds() >> 1), b += 4;
  if (c != -1) {
    wbytes(d, b, f2.crc);
    wbytes(d, b + 4, c < 0 ? -c - 2 : c);
    wbytes(d, b + 8, f2.size);
  }
  wbytes(d, b + 12, fl2);
  wbytes(d, b + 14, exl), b += 16;
  if (ce2 != null) {
    wbytes(d, b, col);
    wbytes(d, b + 6, f2.attrs);
    wbytes(d, b + 10, ce2), b += 14;
  }
  d.set(fn, b);
  b += fl2;
  if (exl) {
    for (var k2 in ex) {
      var exf = ex[k2], l2 = exf.length;
      wbytes(d, b, +k2);
      wbytes(d, b + 2, l2);
      d.set(exf, b + 4), b += 4 + l2;
    }
  }
  if (col)
    d.set(co, b), b += col;
  return b;
};
var wzf = function(o, b, c, d, e) {
  wbytes(o, b, 101010256);
  wbytes(o, b + 8, c);
  wbytes(o, b + 10, c);
  wbytes(o, b + 12, d);
  wbytes(o, b + 16, e);
};
function zipSync(data, opts) {
  if (!opts)
    opts = {};
  var r2 = {};
  var files = [];
  fltn(data, "", r2, opts);
  var o = 0;
  var tot = 0;
  for (var fn in r2) {
    var _a2 = r2[fn], file = _a2[0], p2 = _a2[1];
    var compression = p2.level == 0 ? 0 : 8;
    var f2 = strToU8(fn), s = f2.length;
    var com = p2.comment, m2 = com && strToU8(com), ms = m2 && m2.length;
    var exl = exfl(p2.extra);
    if (s > 65535)
      err(11);
    var d = compression ? deflateSync(file, p2) : file, l2 = d.length;
    var c = crc();
    c.p(file);
    files.push(mrg(p2, {
      size: file.length,
      crc: c.d(),
      c: d,
      f: f2,
      m: m2,
      u: s != fn.length || m2 && com.length != ms,
      o,
      compression
    }));
    o += 30 + s + exl + l2;
    tot += 76 + 2 * (s + exl) + (ms || 0) + l2;
  }
  var out = new u8(tot + 22), oe2 = o, cdl = tot - o;
  for (var i = 0; i < files.length; ++i) {
    var f2 = files[i];
    wzh(out, f2.o, f2, f2.f, f2.u, f2.c.length);
    var badd = 30 + f2.f.length + exfl(f2.extra);
    out.set(f2.c, f2.o + badd);
    wzh(out, o, f2, f2.f, f2.u, f2.c.length, f2.o, f2.m), o += 16 + badd + (f2.m ? f2.m.length : 0);
  }
  wzf(out, o, files.length, cdl, oe2);
  return out;
}
function unzipSync(data, opts) {
  var files = {};
  var e = data.length - 22;
  for (; b4(data, e) != 101010256; --e) {
    if (!e || data.length - e > 65558)
      err(13);
  }
  var c = b2(data, e + 8);
  if (!c)
    return {};
  var o = b4(data, e + 16);
  var z2 = b4(data, e - 20) == 117853008;
  if (z2) {
    var ze = b4(data, e - 12);
    z2 = b4(data, ze) == 101075792;
    if (z2) {
      c = b4(data, ze + 32);
      o = b4(data, ze + 48);
    }
  }
  var fltr = opts && opts.filter;
  for (var i = 0; i < c; ++i) {
    var _a2 = zh(data, o, z2), c_2 = _a2[0], sc2 = _a2[1], su = _a2[2], fn = _a2[3], no = _a2[4], off = _a2[5], b = slzh(data, off);
    o = no;
    if (!fltr || fltr({
      name: fn,
      size: sc2,
      originalSize: su,
      compression: c_2
    })) {
      if (!c_2)
        files[fn] = slc(data, b, b + sc2);
      else if (c_2 == 8)
        files[fn] = inflateSync(data.subarray(b, b + sc2), { out: new u8(su) });
      else
        err(14, "unknown compression type " + c_2);
    }
  }
  return files;
}
const DB_NAME = "orpg-extensions";
const DB_VERSION = 1;
const META = "meta";
const FILES = "files";
const MAX_TKEXT_UNZIPPED = 50 * 1024 * 1024;
function open() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db2 = req.result;
      if (!db2.objectStoreNames.contains(META)) db2.createObjectStore(META, { keyPath: "id" });
      if (!db2.objectStoreNames.contains(FILES)) {
        const s = db2.createObjectStore(FILES, { keyPath: "key" });
        s.createIndex("byId", "id");
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error("확장팩 보관소를 열지 못했습니다."));
  });
}
function run(store2, mode, fn) {
  return open().then(
    (db2) => new Promise((resolve, reject) => {
      const tx = db2.transaction(store2, mode);
      const req = fn(tx.objectStore(store2));
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
      const close = () => db2.close();
      tx.oncomplete = close;
      tx.onerror = close;
      tx.onabort = close;
    })
  );
}
async function listInstalled() {
  try {
    return await run(META, "readonly", (s) => s.getAll()) ?? [];
  } catch {
    return [];
  }
}
async function getManifest(id2) {
  try {
    return await run(META, "readonly", (s) => s.get(id2)) ?? null;
  } catch {
    return null;
  }
}
async function putManifest(m2) {
  await run(META, "readwrite", (s) => s.put(m2));
}
async function setEnabled(id2, on2) {
  const m2 = await getManifest(id2);
  if (!m2) return { ok: false, error: "설치되지 않은 확장팩" };
  try {
    await putManifest({ ...m2, enabled: on2, activatedByUser: on2 ? true : m2.activatedByUser });
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e.message };
  }
}
async function remove(id2) {
  const m2 = await getManifest(id2);
  if (!m2) return { ok: true };
  try {
    await putManifest({ ...m2, enabled: false, activatedByUser: false });
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e.message };
  }
}
async function uninstall(id2) {
  try {
    const db2 = await open();
    await new Promise((resolve, reject) => {
      const tx = db2.transaction([META, FILES], "readwrite");
      tx.objectStore(META).delete(id2);
      const idx = tx.objectStore(FILES).index("byId");
      const cur = idx.openKeyCursor(IDBKeyRange.only(id2));
      cur.onsuccess = () => {
        const c = cur.result;
        if (!c) return;
        tx.objectStore(FILES).delete(c.primaryKey);
        c.continue();
      };
      tx.oncomplete = () => {
        db2.close();
        resolve();
      };
      tx.onerror = () => reject(tx.error);
    });
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e.message };
  }
}
function fileKey(id2, rel) {
  return id2 + "/" + rel;
}
async function readFile(id2, rel) {
  try {
    const row2 = await run(FILES, "readonly", (s) => s.get(fileKey(id2, rel)));
    return row2?.bytes ?? null;
  } catch {
    return null;
  }
}
async function readAll(id2) {
  try {
    const db2 = await open();
    return await new Promise((resolve, reject) => {
      const tx = db2.transaction(FILES, "readonly");
      const req = tx.objectStore(FILES).index("byId").getAll(IDBKeyRange.only(id2));
      req.onsuccess = () => resolve(req.result.map((r2) => ({ rel: r2.rel, bytes: r2.bytes })));
      req.onerror = () => reject(req.error);
      const close = () => db2.close();
      tx.oncomplete = close;
      tx.onerror = close;
      tx.onabort = close;
    });
  } catch {
    return [];
  }
}
async function listFiles(id2) {
  try {
    const db2 = await open();
    return await new Promise((resolve, reject) => {
      const tx = db2.transaction(FILES, "readonly");
      const req = tx.objectStore(FILES).index("byId").getAll(IDBKeyRange.only(id2));
      req.onsuccess = () => resolve(req.result.map((r2) => r2.rel));
      req.onerror = () => reject(req.error);
      tx.oncomplete = () => db2.close();
    });
  } catch {
    return [];
  }
}
function validateTkext(u82) {
  let files;
  try {
    files = unzipSync(u82);
  } catch {
    return { ok: false, error: "압축을 풀 수 없습니다(손상된 확장팩 파일)." };
  }
  const raw = files["manifest.json"];
  if (!raw) return { ok: false, error: "확장팩에 manifest.json 이 없습니다." };
  let man;
  try {
    man = JSON.parse(new TextDecoder().decode(raw));
  } catch {
    return { ok: false, error: "manifest.json 을 읽을 수 없습니다." };
  }
  if (typeof man.id !== "string" || !/^[a-z0-9_]+$/.test(man.id)) {
    return { ok: false, error: "확장팩 id 가 올바르지 않습니다(영문 소문자·숫자·밑줄만)." };
  }
  if (typeof man.entry !== "string" || !man.entry || !files[man.entry]) {
    return { ok: false, error: "확장팩 코드 파일(entry)이 패키지에 없습니다." };
  }
  let total = 0;
  for (const [name, data] of Object.entries(files)) {
    total += data.length;
    if (total > MAX_TKEXT_UNZIPPED) return { ok: false, error: "확장팩이 너무 큽니다(50MB 초과)." };
    if (name.startsWith("/") || name.startsWith("\\") || /^[a-zA-Z]:/.test(name) || name.split(/[\\/]/).includes("..")) {
      return { ok: false, error: `안전하지 않은 경로가 포함되어 있습니다: ${name}` };
    }
  }
  return { ok: true, manifest: man, files };
}
async function install(u82) {
  const v2 = validateTkext(u82);
  if (!v2.ok || !v2.manifest || !v2.files) return { ok: false, error: v2.error };
  const man = v2.manifest;
  const files = v2.files;
  try {
    const db2 = await open();
    await new Promise((resolve, reject) => {
      const tx = db2.transaction([META, FILES], "readwrite");
      const fileStore = tx.objectStore(FILES);
      const cur = fileStore.index("byId").openKeyCursor(IDBKeyRange.only(man.id));
      cur.onsuccess = () => {
        const c = cur.result;
        if (c) {
          fileStore.delete(c.primaryKey);
          c.continue();
          return;
        }
        for (const [name, bytes] of Object.entries(files)) {
          if (name.endsWith("/")) continue;
          fileStore.put({ key: fileKey(man.id, name), id: man.id, rel: name, bytes });
        }
        tx.objectStore(META).put({
          id: man.id,
          name: man.name ?? man.id,
          version: man.version ?? "1.0.0",
          enabled: true,
          assetDir: `extensions/${man.id}/assets`,
          installedAt: Date.now(),
          assetSpec: man.assetSpec ?? 2,
          activatedByUser: true,
          entry: man.entry,
          style: man.style,
          hostReq: man.hostReq
        });
      };
      tx.oncomplete = () => {
        db2.close();
        resolve();
      };
      const fail = () => {
        db2.close();
        reject(tx.error ?? new Error("확장팩을 저장하지 못했습니다(저장 공간이 모자랄 수 있어요)."));
      };
      tx.onerror = fail;
      tx.onabort = fail;
    });
    return { ok: true, id: man.id };
  } catch (e) {
    return { ok: false, error: e.message };
  }
}
const MIME = {
  ".js": "text/javascript",
  ".mjs": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".txt": "text/plain;charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".mp3": "audio/mpeg",
  ".ogg": "audio/ogg",
  ".wasm": "application/wasm"
};
function mimeOf(rel) {
  const i = rel.lastIndexOf(".");
  return i >= 0 && MIME[rel.slice(i).toLowerCase()] || "application/octet-stream";
}
const SCAN_CATEGORIES = [
  { key: "character.body", dir: "character/body" },
  { key: "character.face", dir: "character/face" },
  { key: "character.brow", dir: "character/brow" },
  { key: "character.hair_front", dir: "character/hair_front" },
  { key: "character.hair_back", dir: "character/hair_back" },
  { key: "character.accessory", dir: "character/accessory" },
  { key: "character.expression", dir: "character/expression" },
  { key: "clothes", dir: "clothes" },
  { key: "furniture", dir: "furniture" },
  { key: "wallpaper", dir: "wallpaper" },
  { key: "flooring", dir: "flooring" }
];
const blobUrls = /* @__PURE__ */ new Map();
function nativeUrl(id2, rel, version) {
  return `dottown://${id2}/${rel}${version ? `?v=${encodeURIComponent(version)}` : ""}`;
}
function extFileUrl(id2, rel, version) {
  if (isElectron()) return nativeUrl(id2, rel, version);
  return blobUrls.get(id2 + "/" + rel) ?? "";
}
async function prepareFileUrls(id2) {
  if (isElectron()) return;
  for (const { rel, bytes } of await readAll(id2)) {
    const key = id2 + "/" + rel;
    if (blobUrls.has(key)) continue;
    blobUrls.set(key, URL.createObjectURL(new Blob([new Uint8Array(bytes)], { type: mimeOf(rel) })));
  }
}
function releaseFileUrls(id2) {
  for (const [key, url2] of blobUrls) {
    if (key === id2 || key.startsWith(id2 + "/")) {
      URL.revokeObjectURL(url2);
      blobUrls.delete(key);
    }
  }
}
const webApi = {
  list: () => listInstalled(),
  setEnabled: (id2, on2) => setEnabled(id2, on2),
  remove: (id2) => remove(id2),
  uninstall: async (id2) => {
    releaseFileUrls(id2);
    return uninstall(id2);
  },
  /** 그림 한 장을 data 주소로. 설치판 구현과 같은 계약(못 읽으면 빈 문자열). */
  loadAsset: async (id2, rel) => {
    let dec;
    try {
      dec = decodeURIComponent(rel);
    } catch {
      return "";
    }
    const bytes = await readFile(id2, "assets/" + dec) ?? await readFile(id2, dec);
    if (!bytes) return "";
    let bin = "";
    for (let i = 0; i < bytes.length; i += 32768) {
      bin += String.fromCharCode(...bytes.subarray(i, i + 32768));
    }
    return "data:image/png;base64," + btoa(bin);
  },
  /**
   * 갈래별 옵션 목록. 설치판은 폴더를 훑어 만들지만 웹판에는 훑을 폴더가 없다 —
   * 대신 패키지에 담겨 온 파일 경로에서 같은 목록을 지어 낸다.
   * ⚠ 빈 표를 돌려주면 도트타운 캐릭터 꾸미기와 마이룸 가구가 통째로 빈다. 사람이 넣은 그림은
   *   웹에 없지만, 팩에 구워져 온 기본 그림은 그대로 있으므로 그것만이라도 세어 준다.
   */
  scanAssets: async (id2) => {
    const out = {};
    const files = await listFiles(id2);
    for (const c of SCAN_CATEGORIES) {
      const seen2 = /* @__PURE__ */ new Set();
      const head = "assets/" + c.dir + "/";
      for (const f2 of files) {
        if (!f2.startsWith(head)) continue;
        const name = f2.slice(head.length).split("/")[0];
        if (name) seen2.add(name);
      }
      out[c.key] = [...seen2].sort();
    }
    return out;
  },
  /** OS 파일탐색기 열기 — 웹판에는 대응물이 없다. */
  openAssetDir: async () => ({ ok: false }),
  /** 파일 고르기는 화면(설정)이 <input type=file> 로 받아 installFromBytes 를 부른다. */
  pickAndImport: async () => ({ ok: false, canceled: true }),
  readEntry: async (id2, rel) => {
    const bytes = await readFile(id2, rel);
    return bytes ? new TextDecoder().decode(bytes) : null;
  }
};
function extApi() {
  return isElectron() && window.api?.expansions || webApi;
}
function extSupported() {
  if (isElectron()) return !!window.api?.expansions;
  return typeof indexedDB !== "undefined";
}
async function installFromBytes(u82) {
  const r2 = await install(u82);
  if (r2.ok && r2.id) releaseFileUrls(r2.id);
  return r2;
}
function unavailableNote() {
  return isElectron() ? "" : "브라우저에서는 확장팩 그림 폴더를 열 수 없어요. 내 그림 추가는 PC 설치판에서 해 주세요.";
}
const HOST_BRIDGE_VERSION = "2.3.0";
let bridgeRef = null;
function installHostBridge() {
  if (bridgeRef) return;
  bridgeRef = {
    version: HOST_BRIDGE_VERSION,
    React: React$3,
    ReactDOM,
    ReactDOMClient,
    ReactJSXRuntime,
    PIXI: null,
    // ensurePluginDeps() 로 지연 채움
    Zustand: { create },
    ZustandMiddleware: { persist },
    host: {
      components: { Icon, ColorField, WindowActions, HintTip },
      stores: { useAuthStore, useLobbyStore, useRulesetStore, alertDialog, confirmDialog },
      net: { getSocket, getServerUrl, getAuthToken },
      lib: { resolveAssetUrl, uploadAsset, snap, clamp, compose, resolveRuleset },
      expansions: { useExpansionRegistry },
      ext: {
        readEntry: (id2, rel) => extApi().readEntry(id2, rel),
        loadAsset: (id2, rel) => extApi().loadAsset(id2, rel),
        fileUrl: extFileUrl,
        scanAssets: (id2) => extApi().scanAssets(id2)
      }
    }
  };
  window.tacoyakiHost = bridgeRef;
}
async function ensurePluginDeps() {
  if (!bridgeRef) installHostBridge();
  if (bridgeRef && !bridgeRef.PIXI) {
    await __vitePreload(() => import("./init-BYTeb6H3.js"), true ? __vite__mapDeps([9,10]) : void 0, import.meta.url);
    bridgeRef.PIXI = await __vitePreload(() => import("./index-DCtk3S7A.js"), true ? __vite__mapDeps([11,10]) : void 0, import.meta.url);
  }
}
function parts(v2) {
  const m2 = /^(\d+)(?:\.(\d+))?(?:\.(\d+))?/.exec(String(v2).trim());
  if (!m2) return [0, 0, 0];
  return [Number(m2[1] ?? 0), Number(m2[2] ?? 0), Number(m2[3] ?? 0)];
}
function compareVersions(a, b) {
  const x = parts(a);
  const y2 = parts(b);
  for (let i = 0; i < 3; i++) {
    if (x[i] !== y2[i]) return x[i] - y2[i];
  }
  return 0;
}
function satisfiesHostReq(required, hostVersion = HOST_BRIDGE_VERSION) {
  if (!required) return true;
  return compareVersions(hostVersion, required) >= 0;
}
function hostReqMessage(required, hostVersion = HOST_BRIDGE_VERSION) {
  return `이 확장팩은 프로그램 ${required} 판 이상이 필요해요(지금은 ${hostVersion} 판). 프로그램을 새로 받아 주세요.`;
}
const useExpansionIssues = create((set) => ({
  byId: {},
  note: (id2, message) => set((s) => ({ byId: { ...s.byId, [id2]: { id: id2, message, at: Date.now() } } })),
  clear: (id2) => set((s) => {
    if (!s.byId[id2]) return s;
    const next = { ...s.byId };
    delete next[id2];
    return { byId: next };
  })
}));
function noteExpansionIssue(id2, message) {
  useExpansionIssues.getState().note(id2, message);
}
function clearExpansionIssue(id2) {
  useExpansionIssues.getState().clear(id2);
}
const loadedPlugins = /* @__PURE__ */ new Set();
function pluginGlobalName(id2) {
  return "Tacoyaki" + id2.charAt(0).toUpperCase() + id2.slice(1);
}
function pluginGlobal(id2) {
  return window[pluginGlobalName(id2)];
}
async function ensureStyleLink(m2) {
  if (!m2.style) return "";
  const key = `ext-style-${m2.id}`;
  const ver = encodeURIComponent(String(m2.version || "0"));
  if (!isElectron()) {
    const cur = document.getElementById(key);
    if (cur instanceof HTMLStyleElement && cur.dataset.v === ver) return "";
    const css = await extApi().readEntry(m2.id, m2.style);
    if (!css) return "확장팩 화면 서식(css)을 읽지 못해 꾸밈 없이 열렸습니다. 확장팩을 다시 설치해 보세요.";
    const el2 = cur instanceof HTMLStyleElement ? cur : document.createElement("style");
    el2.id = key;
    el2.dataset.v = ver;
    el2.textContent = css;
    if (!cur) document.head.appendChild(el2);
    return "";
  }
  const href = `dottown://${m2.id}/${m2.style}?v=${ver}`;
  const old = document.getElementById(key);
  if (old instanceof HTMLLinkElement) {
    if (old.getAttribute("href") !== href) old.setAttribute("href", href);
    return "";
  }
  const link = document.createElement("link");
  link.id = key;
  link.rel = "stylesheet";
  link.href = href;
  document.head.appendChild(link);
  return "";
}
function loadScriptOnce(id2, url2) {
  return new Promise((resolve, reject) => {
    if (!url2) {
      reject(new Error("확장팩 코드 파일을 찾지 못했습니다. 확장팩을 다시 설치해 주세요."));
      return;
    }
    const domId = `ext-script-${id2}`;
    if (document.getElementById(domId)) {
      resolve();
      return;
    }
    const w2 = window;
    const onErr = (ev) => {
      w2.__extScriptErr = `${ev.message} @ ${ev.filename || ""}:${ev.lineno || 0}`;
    };
    window.addEventListener("error", onErr);
    const s = document.createElement("script");
    s.id = domId;
    s.src = url2;
    s.onload = () => {
      setTimeout(() => {
        window.removeEventListener("error", onErr);
        resolve();
      }, 0);
    };
    s.onerror = () => {
      window.removeEventListener("error", onErr);
      reject(new Error(`확장팩 코드를 불러오지 못했습니다(404 등): ${url2}`));
    };
    document.head.appendChild(s);
  });
}
async function runPluginCode(m2, url2) {
  const w2 = window;
  if (!isElectron()) {
    await loadScriptOnce(m2.id, url2);
    return;
  }
  const code = await extApi().readEntry(m2.id, m2.entry || "index.js");
  if (code) {
    try {
      new Function(code)();
    } catch (e) {
      w2.__extScriptErr = String(e?.stack || e);
    }
    return;
  }
  await loadScriptOnce(m2.id, url2);
}
async function loadPlugin(m2) {
  if (!satisfiesHostReq(m2.hostReq)) {
    throw new Error(hostReqMessage(String(m2.hostReq)));
  }
  const existing = pluginGlobal(m2.id);
  if (loadedPlugins.has(m2.id) && existing?.init) {
    existing.init();
    return "";
  }
  await ensurePluginDeps();
  const th2 = window.tacoyakiHost;
  if (!th2 || !th2.host) {
    throw new Error(`브릿지가 준비되지 않았습니다 [bridge=${!!th2}, host=${!!th2?.host}, PIXI=${typeof th2?.PIXI}]`);
  }
  await prepareFileUrls(m2.id);
  const styleWarn = await ensureStyleLink(m2);
  const entry = m2.entry || "index.js";
  const url2 = extFileUrl(m2.id, entry, m2.version || "0");
  await runPluginCode(m2, url2);
  loadedPlugins.add(m2.id);
  const g = pluginGlobal(m2.id);
  if (!g?.init) {
    const w2 = window;
    const name = pluginGlobalName(m2.id);
    const keys = Object.keys(w2[name] || {});
    const diag = [
      `bridge=${!!w2.tacoyakiHost}`,
      `host=${!!w2.tacoyakiHost?.host}`,
      `PIXI=${typeof w2.tacoyakiHost?.PIXI}`,
      `ver=${w2.tacoyakiHost?.version}`,
      `전역=${typeof w2[name]}`,
      `keys=${JSON.stringify(keys)}`,
      `module=${typeof w2.module}`,
      `exports=${typeof w2.exports}`,
      `define=${typeof w2.define}`,
      `scriptErr=${w2.__extScriptErr || "none"}`
    ].join(", ");
    throw new Error(`플러그인 진입점(${name})을 찾지 못했습니다. [${diag}]`);
  }
  g.init();
  return styleWarn;
}
async function activate(m2) {
  try {
    const warn = await loadPlugin(m2);
    clearExpansionIssue(m2.id);
    if (warn) noteExpansionIssue(m2.id, warn);
  } catch (e) {
    noteExpansionIssue(m2.id, e?.message || String(e));
    throw e;
  }
}
async function deactivate(m2) {
  clearExpansionIssue(m2.id);
  pluginGlobal(m2.id)?.dispose?.();
  useExpansionRegistry.getState().unregister(m2.id);
  loadedPlugins.delete(m2.id);
  releaseFileUrls(m2.id);
}
async function fetchManifest(id2) {
  const list2 = await extApi().list();
  return list2.find((x) => x.id === id2);
}
async function initExpansions() {
  installHostBridge();
  if (!extSupported()) return;
  let list2 = [];
  try {
    list2 = await extApi().list();
  } catch {
    return;
  }
  for (const m2 of list2) {
    if (!m2.enabled || !m2.activatedByUser) continue;
    try {
      await activate(m2);
    } catch {
    }
  }
}
async function loadExpansion(id2) {
  if (!extSupported()) return { ok: false, error: "확장팩을 사용할 수 없는 환경입니다." };
  const r2 = await extApi().setEnabled(id2, true);
  if (!r2.ok) return r2;
  try {
    const m2 = await fetchManifest(id2);
    if (m2) await activate(m2);
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e.message };
  }
}
function forgetPlugin(id2) {
  pluginGlobal(id2)?.dispose?.();
  useExpansionRegistry.getState().unregister(id2);
  loadedPlugins.delete(id2);
  document.getElementById(`ext-script-${id2}`)?.remove();
  document.getElementById(`ext-style-${id2}`)?.remove();
  delete window[pluginGlobalName(id2)];
  releaseFileUrls(id2);
}
async function registerLoadedExpansion(id2) {
  const m2 = await fetchManifest(id2);
  if (!m2 || !m2.enabled || !m2.activatedByUser) return;
  forgetPlugin(id2);
  await activate(m2);
}
async function unloadExpansion(id2) {
  if (!extSupported()) return { ok: false, error: "확장팩을 사용할 수 없는 환경입니다." };
  const m2 = await fetchManifest(id2);
  const r2 = await extApi().remove(id2);
  if (m2) await deactivate(m2);
  return r2;
}
async function deleteExpansion(id2) {
  if (!extSupported()) return { ok: false, error: "확장팩을 사용할 수 없는 환경입니다." };
  const m2 = await fetchManifest(id2);
  if (m2) await deactivate(m2);
  return extApi().uninstall(id2);
}
const Lobby = lazyChunk(() => __vitePreload(() => import("./Lobby-DpqddBwG.js"), true ? __vite__mapDeps([12,6,13,14,7,15,16]) : void 0, import.meta.url));
const Room = lazyChunk(() => __vitePreload(() => import("./Room-BOpgssRM.js"), true ? __vite__mapDeps([17,6,1,2,3,4,5,7,9,10,11,18]) : void 0, import.meta.url));
const Settings = lazyChunk(() => __vitePreload(() => import("./Settings-DvJ2Y-Kt.js"), true ? __vite__mapDeps([19,18,5,6,2]) : void 0, import.meta.url));
const ProfilePanel = lazyChunk(() => __vitePreload(() => import("./ProfilePanel-D-O557yh.js"), true ? __vite__mapDeps([8,6,4,2]) : void 0, import.meta.url));
const VisitedLobby = lazyChunk(() => __vitePreload(() => import("./VisitedLobby-ZrbJ5CWm.js"), true ? __vite__mapDeps([20,4,13,6,14,7,15,16]) : void 0, import.meta.url));
const DmWindow = lazyChunk(() => __vitePreload(() => import("./DmWindow-CfU4iDFd.js"), true ? [] : void 0, import.meta.url));
const FriendWindow = lazyChunk(() => __vitePreload(() => import("./FriendWindow-CyumR7Tr.js"), true ? [] : void 0, import.meta.url));
const AUTO_LOGIN_TIMEOUT_MS = 1e4;
function App() {
  const screen2 = useUIStore((s) => s.screen);
  const profileOpen = useUIStore((s) => !!s.windows.profile);
  const visitingId = useLobbyStore((s) => s.visitingId);
  const setVisiting = useLobbyStore((s) => s.setVisiting);
  const overlays = expansionOverlayEntries(useExpansionRegistry((s) => s.byId));
  const dmOpen = useDmStore((s) => s.open);
  const friendOpen = useFriendStore((s) => s.open);
  const account = useAuthStore((s) => s.account);
  const theme = useUIStore((s) => s.appearanceLock?.theme ?? s.theme);
  const accent = useUIStore((s) => s.appearanceLock?.accent ?? s.accent);
  const uiScale = useUIStore((s) => s.uiScale);
  const mobile = useIsMobile();
  const bodyFont = useUIStore((s) => s.bodyFont);
  const headingFont = useUIStore((s) => s.headingFont);
  const uiAccent = useUIStore((s) => s.appearanceLock?.uiAccent ?? s.uiAccent);
  const [serverReady, setServerReady] = reactExports.useState(false);
  const [autoTried, setAutoTried] = reactExports.useState(
    () => !isAutoLoginEnabled() && !(!isElectron() && getServerUrl() && getAuthToken())
  );
  const [autoUser, setAutoUser] = reactExports.useState(void 0);
  reactExports.useEffect(() => {
    if (autoTried) return;
    let cancelled = false;
    void (async () => {
      try {
        if (isAutoLoginEnabled()) {
          const creds = await getAutoLogin();
          if (cancelled) return;
          if (creds && creds.username && creds.password) {
            if (creds.server) setServerUrl(creds.server);
            setAutoUser(creds.username);
            await Promise.race([
              useAuthStore.getState().login(creds.username, creds.password),
              new Promise((resolve) => setTimeout(resolve, AUTO_LOGIN_TIMEOUT_MS))
            ]);
            if (!cancelled) setServerReady(true);
            return;
          }
          void clearAutoLogin();
        }
        if (!isElectron() && getServerUrl() && getAuthToken()) {
          const resumed = await Promise.race([
            useAuthStore.getState().resume(),
            new Promise((resolve) => setTimeout(() => resolve(false), AUTO_LOGIN_TIMEOUT_MS))
          ]);
          if (!cancelled && resumed) setServerReady(true);
        }
      } catch {
      } finally {
        if (!cancelled) setAutoTried(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);
  const hadAccount = reactExports.useRef(false);
  reactExports.useEffect(() => {
    if (account) {
      hadAccount.current = true;
    } else if (hadAccount.current) {
      hadAccount.current = false;
      setServerReady(false);
    }
  }, [account]);
  const warnedOutdated = reactExports.useRef(false);
  reactExports.useEffect(() => {
    if (!account) {
      warnedOutdated.current = false;
      return;
    }
    if (warnedOutdated.current) return;
    warnedOutdated.current = true;
    void checkServerVersion().then((r2) => {
      if (!r2 || !r2.behind) return;
      const seenKey = `orpg-ver-notice:${r2.url}:${r2.ver ?? "none"}`;
      if (localStorage.getItem(seenKey)) return;
      localStorage.setItem(seenKey, "1");
      const verLine = r2.ver ? `서버가 알린 판: ${r2.ver}` : "서버가 판을 알리지 않습니다(아주 오래된 서버)";
      void alertDialog({
        title: r2.tooOld ? "접속한 서버가 너무 옛 판입니다" : "접속한 서버가 옛 판입니다",
        message: `이 안내는 프로그램이 아니라, 지금 접속한 「서버」에 대한 것입니다.
프로그램을 다시 설치해도 서버를 그대로 두면 이 창은 계속 뜹니다.

서버 주소: ${r2.url}
${verLine}
필요한 판: ${r2.tooOld ? MIN_SERVER_VERSION + " 이상" : RECOMMENDED_SERVER_VERSION}

` + (r2.tooOld ? "이 판에서는 일부 화면이 동작하지 않습니다. 서버를 갱신해 주세요.\n\n" : "지금도 쓸 수는 있지만 새 기능 일부가 빠집니다.\n\n") + "서버 갱신하는 법\n1. 새로 받은 「타코야키 박스 서버 폴더」의 파일 전부를 내 깃허브 저장소에 덮어 올리고 커밋합니다.\n2. Railway 대시보드에서 그 커밋의 배포가 초록색(Success)인지 확인합니다. 실패하면 예전 배포가 계속 돌아 판이 그대로입니다.\n3. 브라우저로 「서버주소/health」를 열어 ver 날짜가 바뀌었는지 확인합니다.\n(내 PC 에서 .bat 으로 켜는 경우에는 새 서버 폴더로 바꾼 뒤 다시 실행하면 됩니다.)"
      });
    });
  }, [account]);
  reactExports.useEffect(() => installMobileEnv(), []);
  reactExports.useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);
  reactExports.useEffect(() => {
    document.documentElement.setAttribute("data-accent", accent);
  }, [accent]);
  reactExports.useEffect(() => {
    const el2 = document.documentElement;
    const zoom = mobile ? 1 : uiScale || 1;
    el2.style.setProperty("--ui-zoom", zoom === 1 ? "normal" : String(zoom));
    el2.style.setProperty("--font-ui", (FONT_STACKS[bodyFont] ?? FONT_STACKS.gothic).stack);
    el2.style.setProperty("--font-head", (FONT_STACKS[headingFont] ?? FONT_STACKS.gothic).stack);
    if (uiAccent) {
      el2.style.setProperty("--accent", uiAccent);
      el2.style.setProperty("--accent-d", `color-mix(in srgb, ${uiAccent} 78%, #000)`);
      const tx = readableText(uiAccent);
      if (tx) el2.style.setProperty("--on-accent", tx);
      else el2.style.removeProperty("--on-accent");
    } else {
      el2.style.removeProperty("--accent");
      el2.style.removeProperty("--accent-d");
      el2.style.removeProperty("--on-accent");
    }
  }, [uiScale, mobile, bodyFont, headingFont, uiAccent]);
  reactExports.useEffect(() => {
    function onClick(e) {
      const el2 = e.target.closest("button,[data-sfx]");
      if (!el2) return;
      const tag = el2.getAttribute("data-sfx");
      if (tag === "none") return;
      playSfx(tag || "button");
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  reactExports.useEffect(() => {
    if (isElectron()) return;
    function onCtx(e) {
      if (e.defaultPrevented) return;
      const t2 = e.target;
      if (!t2) return;
      if (t2.tagName === "IMG" || t2.closest(".cmty-gallery,.cmty-article,.img-lightbox,.lobby-gallery")) e.preventDefault();
    }
    document.addEventListener("contextmenu", onCtx);
    return () => document.removeEventListener("contextmenu", onCtx);
  }, []);
  reactExports.useEffect(() => installFocusGuard(), []);
  reactExports.useEffect(() => {
    installHostBridge();
    void initExpansions();
  }, []);
  reactExports.useEffect(() => {
    let unsub;
    let cancelled = false;
    void __vitePreload(async () => {
      const { useNetStore: useNetStore2 } = await Promise.resolve().then(() => useNetStore$1);
      return { useNetStore: useNetStore2 };
    }, true ? void 0 : void 0, import.meta.url).then(({ useNetStore: useNetStore2 }) => {
      if (cancelled) return;
      if (useNetStore2.getState().roomId) useLobbyStore.getState().startPlaytime();
      unsub = useNetStore2.subscribe((s, prev) => {
        if (s.roomId === prev.roomId) return;
        const lobby = useLobbyStore.getState();
        if (prev.roomId) lobby.commitPlaytime();
        if (s.roomId) lobby.startPlaytime();
      });
    });
    return () => {
      cancelled = true;
      unsub?.();
    };
  }, []);
  if (!autoTried)
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        style: {
          position: "fixed",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 10,
          background: "var(--bg, #0e1220)",
          color: "var(--tx2, #aeb6cc)"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 14, fontWeight: 600, letterSpacing: 0.2 }, children: "로그인 중…" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 11.5, color: "var(--tx3, #7b839c)" }, children: getServerUrl().replace(/^https?:\/\//, "") || "서버 연결 대기" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              onClick: () => {
                setServerReady(true);
                setAutoTried(true);
              },
              style: {
                marginTop: 4,
                background: "transparent",
                border: 0,
                color: "var(--tx3, #7b839c)",
                fontSize: 11.5,
                fontWeight: 700,
                cursor: "pointer",
                textDecoration: "underline"
              },
              children: "로그인 화면으로"
            }
          )
        ]
      }
    );
  if (!serverReady) return /* @__PURE__ */ jsxRuntimeExports.jsx(ServerConnect, { onReady: () => setServerReady(true) });
  if (!account) return /* @__PURE__ */ jsxRuntimeExports.jsx(Login, { onBack: () => setServerReady(false), defaultUsername: autoUser });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(reactExports.Suspense, { fallback: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { position: "fixed", inset: 0, background: "var(--bg, #0e1220)" } }), children: [
    screen2 === "lobby" && /* @__PURE__ */ jsxRuntimeExports.jsx(Lobby, {}),
    screen2 === "lobby" && account?.role === "guest" && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          position: "fixed",
          top: 8,
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 5e3,
          pointerEvents: "none",
          background: "color-mix(in srgb, var(--accent, #7c9cff) 24%, #1a1d25)",
          color: "#eef0f6",
          border: "1px solid color-mix(in srgb, var(--accent, #7c9cff) 55%, transparent)",
          borderRadius: 999,
          padding: "5px 14px",
          fontSize: 12.5,
          fontWeight: 600,
          boxShadow: "0 4px 16px rgba(0,0,0,.34)"
        },
        children: "손님 계정입니다. 세션 개설·로비 꾸미기는 승인 후 가능해요"
      }
    ),
    screen2 === "room" && /* @__PURE__ */ jsxRuntimeExports.jsx(Room, {}),
    screen2 === "settings" && /* @__PURE__ */ jsxRuntimeExports.jsx(Settings, {}),
    (screen2 === "room" || screen2 === "settings") && /* @__PURE__ */ jsxRuntimeExports.jsx(BgmEngine, {}),
    !isElectron() && account && /* @__PURE__ */ jsxRuntimeExports.jsx(AudioUnlock, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(LazyWindow, { children: profileOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(ProfilePanel, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(LazyWindow, { children: visitingId && /* @__PURE__ */ jsxRuntimeExports.jsx(VisitedLobby, { userId: visitingId, onClose: () => setVisiting(null) }) }),
    overlays.map(({ key, Comp: Overlay }) => /* @__PURE__ */ jsxRuntimeExports.jsx(LazyWindow, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Overlay, {}) }, key)),
    /* @__PURE__ */ jsxRuntimeExports.jsx(LazyWindow, { children: account && dmOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(DmWindow, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(LazyWindow, { children: account && friendOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(FriendWindow, {}) }),
    account && /* @__PURE__ */ jsxRuntimeExports.jsx(DmToast, {}),
    account && screen2 === "lobby" && /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarToast, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(WindowDock, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHost, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(BusyOverlay, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ImageLightbox, {})
  ] });
}
class ErrorBoundary extends reactExports.Component {
  state = { error: null };
  static getDerivedStateFromError(error) {
    return { error };
  }
  componentDidCatch(error, info) {
    logRendererError({
      message: error.message,
      stack: `${error.stack ?? ""}

── Component stack ──${info.componentStack ?? ""}`,
      source: "react-error-boundary"
    });
  }
  reset = () => this.setState({ error: null });
  reload = () => window.location.reload();
  render() {
    const { error } = this.state;
    if (!error) return this.props.children;
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: overlay, role: "alert", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: card, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 40, lineHeight: 1 }, children: "⚠️" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { style: title, children: "문제가 발생했습니다" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: desc, children: "화면을 그리는 중 오류가 났어요. 다시 시도하거나 새로고침해 주세요." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("pre", { style: pre, children: error.message || String(error) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: row, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { style: btnPri, onClick: this.reload, children: "새로고침" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { style: btn, onClick: this.reset, children: "다시 시도" }),
        canOpenLogFolder() && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { style: btn, onClick: openLogFolder, children: "로그 폴더 열기" })
      ] })
    ] }) });
  }
}
const overlay = {
  position: "fixed",
  inset: 0,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: "#070707",
  color: "#e8e8e8",
  padding: 24,
  zIndex: 99999,
  fontFamily: "system-ui, sans-serif"
};
const card = {
  maxWidth: 460,
  width: "100%",
  textAlign: "center",
  background: "#141414",
  border: "1px solid #2a2a2a",
  borderRadius: 12,
  padding: "32px 28px"
};
const title = { margin: "14px 0 6px", fontSize: 20, fontWeight: 700 };
const desc = { margin: "0 0 16px", fontSize: 13.5, lineHeight: 1.6, color: "#a8a8a8" };
const pre = {
  textAlign: "left",
  background: "#0b0b0b",
  border: "1px solid #2a2a2a",
  borderRadius: 8,
  padding: 12,
  fontSize: 12,
  color: "#d88",
  maxHeight: 160,
  overflow: "auto",
  whiteSpace: "pre-wrap",
  wordBreak: "break-word"
};
const row = { display: "flex", gap: 10, justifyContent: "center", marginTop: 18 };
const btnBase = {
  padding: "9px 18px",
  borderRadius: 8,
  fontSize: 13.5,
  fontWeight: 600,
  cursor: "pointer",
  border: "1px solid #333"
};
const btnPri = { ...btnBase, background: "#5b6cff", borderColor: "#5b6cff", color: "#fff" };
const btn = { ...btnBase, background: "transparent", color: "#ccc" };
window.addEventListener("error", (e) => {
  logRendererError({ message: e.message, stack: e.error?.stack, source: "window.onerror" });
});
window.addEventListener("unhandledrejection", (e) => {
  const r2 = e.reason;
  logRendererError({ message: r2?.message ?? String(e.reason), stack: r2?.stack, source: "unhandledrejection" });
});
void hydrateLocalChat();
client.createRoot(document.getElementById("root")).render(
  /* @__PURE__ */ jsxRuntimeExports.jsx(React$2.StrictMode, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(ErrorBoundary, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(App, {}) }) })
);
export {
  replaceAllLobbyMedia as $,
  playSfx as A,
  dmAvatarUrl as B,
  ColorField as C,
  DESK_ICONS as D,
  usePopoutStore as E,
  WindowActionsSlot as F,
  useNetStore as G,
  uploadAsset as H,
  Icon as I,
  fetchAssetDataUrl as J,
  tabKeyOf as K,
  LOBBY_COLOR_VARS as L,
  resolveAssetUrl as M,
  getServerUrl as N,
  getAuthToken as O,
  PopoutContext as P,
  create as Q,
  HintTip as R,
  promptText as S,
  confirmDismissDialog as T,
  alertDialog as U,
  useChatStore as V,
  WindowActions as W,
  createRoot as X,
  replaceAllTracks as Y,
  replaceAllPortraits as Z,
  __vitePreload as _,
  useDmStore as a,
  ZOOM_MIN as a$,
  getAllTracks as a0,
  getAllPortraits as a1,
  getAllLobbyImages as a2,
  getAllLobbyTracks as a3,
  getAllLobbyLogs as a4,
  strToU8 as a5,
  zipSync as a6,
  unzipSync as a7,
  strFromU8 as a8,
  isRollableDice as a9,
  useMapStore as aA,
  useBgmStore as aB,
  useHandoutStore as aC,
  withBusy as aD,
  hydrateAssetsDeep as aE,
  uploadAssetsDeep as aF,
  installFromBytes as aG,
  loadExpansion as aH,
  unloadExpansion as aI,
  deleteExpansion as aJ,
  registerLoadedExpansion as aK,
  useNotifStore as aL,
  upcomingEvents as aM,
  calAckSet as aN,
  ddayLabel as aO,
  fmtDayShort as aP,
  ackCalEvents as aQ,
  snapXY as aR,
  snap as aS,
  useCharacterStore as aT,
  activeCharacter as aU,
  CAL_EVENT_COLORS as aV,
  WEEKDAYS as aW,
  CAL_REPEAT_LABEL as aX,
  frameValues as aY,
  FRAME_H as aZ,
  ZOOM_MAX as a_,
  useAdminStore as aa,
  cmty as ab,
  useRulesetStore as ac,
  allRulesets as ad,
  extSupported as ae,
  useExpansionIssues as af,
  FONT_STACKS as ag,
  SFX_LIST as ah,
  DEFAULT_CARD_PROFILE as ai,
  isElectron as aj,
  unavailableNote as ak,
  fetchLobbyStamp as al,
  extApi as am,
  pullLobbyFromServer as an,
  lobbyImagesMissing as ao,
  useLobbyMusicStore as ap,
  publishLobby as aq,
  lobbyImageRefCount as ar,
  buildLobbySnapshot as as,
  musicForPublish as at,
  publishLobbyMusic as au,
  clearLobbyMusicShort as av,
  markLobbyMusicSeen as aw,
  writePublishedMusicSig as ax,
  markLobbyServerSeen as ay,
  pullLobbyMusicFromServer as az,
  useLobbyStore as b,
  blankDeckCard as b$,
  GALLERY_DEFAULT_COLORS as b0,
  currentTrack as b1,
  setElementVolume as b2,
  releaseElementAudio as b3,
  getSocket as b4,
  useExpansionRegistry as b5,
  expansionIcons as b6,
  expansionWidgetDefs as b7,
  totalUnread as b8,
  readableText as b9,
  charOfToken as bA,
  tokenVisibility as bB,
  canEditText as bC,
  activeStanding as bD,
  playSound as bE,
  RestartImg as bF,
  charPoolKey as bG,
  sceneStack as bH,
  doomedImportTags as bI,
  expansionRoomActions as bJ,
  BoxIcon as bK,
  activeHeadshot as bL,
  VisualCardOverlay as bM,
  GLOBAL_MAP_ID as bN,
  visibleTracks as bO,
  MAX_BGM_TRACKS as bP,
  DEFAULT_TRACK_VOLUME as bQ,
  expansionProfileActions as bR,
  parseMarkup as bS,
  safeImgUrl as bT,
  safeColor as bU,
  safeSize as bV,
  safeCssDecls as bW,
  markupToHtml as bX,
  htmlToMarkup as bY,
  useDeckStore as bZ,
  countDeckCards as b_,
  posFromSlot as ba,
  effectiveUiScale as bb,
  planIconReset as bc,
  ICON_SIZE_DEFAULT as bd,
  ICON_LABEL_MAX as be,
  ICON_SIZE_MAX as bf,
  ICON_SIZE_MIN as bg,
  clampIconPos as bh,
  slotFromPos as bi,
  planIconDrop as bj,
  lobbyRestorePending as bk,
  consumeLobbyPublishHold as bl,
  snapshotLooksBlank as bm,
  lobbyMusicPublishBlocked as bn,
  readPublishedMusicSig as bo,
  TASKBAR_H as bp,
  DEFAULT_BACKDROP_BLUR as bq,
  MAX_TOKEN_CELLS as br,
  isAssetRef as bs,
  DEFAULT_GRID as bt,
  isPhoneDevice as bu,
  markLiveDrag as bv,
  clearAllLiveDrag as bw,
  canEraseStroke as bx,
  canControlToken as by,
  canSeeToken as bz,
  useCommunityStore as c,
  deriveBuildAndDB as c0,
  SHEET_PRESETS as c1,
  DEFAULT_SHEET_THEME as c2,
  resolveRuleset as c3,
  rsCharacteristics as c4,
  rsMadness as c5,
  computeSheetVars as c6,
  deriveStats as c7,
  MAX_STANDINGS as c8,
  charEdits as c9,
  COMPOSE_H_DEFAULT as cA,
  touch as cB,
  COMPOSE_H_MIN as cC,
  COMPOSE_H_MAX as cD,
  loadOlderChat as cE,
  loadOlderLocalChat as cF,
  findStandingByCommand as cG,
  extractPrompts as cH,
  expandMacro as cI,
  getDefaultExportFromCjs as cJ,
  coerceImportedCharacter as ca,
  rollCheck as cb,
  customRollOpts as cc,
  deriveSanMax as cd,
  rollSan as ce,
  sheetRollTarget as cf,
  rollSum as cg,
  sheetBagOf as ch,
  sheetCells as ci,
  sheetRows as cj,
  sheetGauge as ck,
  sheetNum as cl,
  sheetText as cm,
  findSheetField as cn,
  characterSheetKind as co,
  persist as cp,
  activeRuleset as cq,
  SUCCESS_LABEL as cr,
  EMPTY_FMT as cs,
  fmtActive as ct,
  applyFormatting as cu,
  reviveImeFocus as cv,
  reactDomExports as cw,
  register as cx,
  RUNTIME_CHAT_LIMIT as cy,
  isLiveRoll as cz,
  useUIStore as d,
  useFriendStore as e,
  useViewportSize as f,
  fetchHome as g,
  fetchLobbyResult as h,
  isMobile as i,
  jsxRuntimeExports as j,
  clamp as k,
  layoutDeskIcons as l,
  frameImageStyle as m,
  frameBoxStyle as n,
  useIsMobile as o,
  eventsOnDay as p,
  postGuestbook as q,
  reactExports as r,
  confirmDialog as s,
  deleteGuestbookEntry as t,
  useAuthStore as u,
  beginPanelDrag as v,
  isGroupConvo as w,
  groupConvoId as x,
  groupName as y,
  enterSendsMessage as z
};
;window.__tkIdx={server:getServerUrl,conn:useNetStore,maps:useMapStore,chars:useCharacterStore,ui:useUIStore,acct:useAuthStore,sock:getSocket,up:uploadAssetsDeep,upFail:hasDataUrl,normChar:coerceImportedCharacter,newChar:makeBlankCharacter,activeChar:activeCharacter,alert:alertDialog,confirm:confirmDialog,busy:withBusy,unzip:unzipSync,u8s:strFromU8,fmt:applyFormatting,md:markupToHtml,emptyFmt:EMPTY_FMT,chat:useChatStore};
