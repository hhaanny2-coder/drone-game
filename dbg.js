(function polyfill() {
  const relList = document.createElement("link").relList;
  if (relList && relList.supports && relList.supports("modulepreload")) {
    return;
  }
  for (const link of document.querySelectorAll('link[rel="modulepreload"]')) {
    processPreload(link);
  }
  new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type !== "childList") {
        continue;
      }
      for (const node of mutation.addedNodes) {
        if (node.tagName === "LINK" && node.rel === "modulepreload")
          processPreload(node);
      }
    }
  }).observe(document, { childList: true, subtree: true });
  function getFetchOpts(link) {
    const fetchOpts = {};
    if (link.integrity) fetchOpts.integrity = link.integrity;
    if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
    if (link.crossOrigin === "use-credentials")
      fetchOpts.credentials = "include";
    else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
    else fetchOpts.credentials = "same-origin";
    return fetchOpts;
  }
  function processPreload(link) {
    if (link.ep)
      return;
    link.ep = true;
    const fetchOpts = getFetchOpts(link);
    fetch(link.href, fetchOpts);
  }
})();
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
var l$1 = Symbol.for("react.element"), n$1 = Symbol.for("react.portal"), p$2 = Symbol.for("react.fragment"), q$1 = Symbol.for("react.strict_mode"), r = Symbol.for("react.profiler"), t = Symbol.for("react.provider"), u = Symbol.for("react.context"), v$1 = Symbol.for("react.forward_ref"), w = Symbol.for("react.suspense"), x = Symbol.for("react.memo"), y = Symbol.for("react.lazy"), z$1 = Symbol.iterator;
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
    b.then(function(b2) {
      if (0 === a._status || -1 === a._status) a._status = 1, a._result = b2;
    }, function(b2) {
      if (0 === a._status || -1 === a._status) a._status = 2, a._result = b2;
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
  return { $$typeof: x, type: a, compare: void 0 === b ? null : b };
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
        var m2 = 2 * (d + 1) - 1, C2 = a[m2], n2 = m2 + 1, x2 = a[n2];
        if (0 > g(C2, c)) n2 < e && 0 > g(x2, C2) ? (a[d] = x2, a[n2] = c, d = n2) : (a[d] = C2, a[m2] = c, d = m2);
        else if (n2 < e && 0 > g(x2, c)) a[d] = x2, a[n2] = c, d = n2;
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
var ac = ca.unstable_scheduleCallback, bc = ca.unstable_cancelCallback, cc = ca.unstable_shouldYield, dc = ca.unstable_requestPaint, B = ca.unstable_now, ec = ca.unstable_getCurrentPriorityLevel, fc = ca.unstable_ImmediatePriority, gc = ca.unstable_UserBlockingPriority, hc = ca.unstable_NormalPriority, ic = ca.unstable_LowPriority, jc = ca.unstable_IdlePriority, kc = null, lc = null;
function mc(a) {
  if (lc && "function" === typeof lc.onCommitFiberRoot) try {
    lc.onCommitFiberRoot(kc, a, void 0, 128 === (a.current.flags & 128));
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
  function b(b2) {
    return ad(b2, a);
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
    C = 1, fd(a, b, c, d);
  } finally {
    C = e, cd.transition = f2;
  }
}
function gd(a, b, c, d) {
  var e = C, f2 = cd.transition;
  cd.transition = null;
  try {
    C = 4, fd(a, b, c, d);
  } finally {
    C = e, cd.transition = f2;
  }
}
function fd(a, b, c, d) {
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
  function b(b2, d, e, f2, g) {
    this._reactName = b2;
    this._targetInst = e;
    this.type = d;
    this.nativeEvent = f2;
    this.target = g;
    this.currentTarget = null;
    for (var c in a) a.hasOwnProperty(c) && (b2 = a[c], this[c] = b2 ? b2(f2) : f2[c]);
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
}, defaultPrevented: 0, isTrusted: 0 }, td = rd(sd), ud = A({}, sd, { view: 0, detail: 0 }), vd = rd(ud), wd, xd, yd, Ad = A({}, ud, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: zd, button: 0, buttons: 0, relatedTarget: function(a) {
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
  0 < b.length && (c = new td("onChange", "change", null, c, d), a.push({ event: c, listeners: b }));
}
var pe = null, qe = null;
function re(a) {
  se(a, 0);
}
function te(a) {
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
  if ("value" === a.propertyName && te(qe)) {
    var b = [];
    ne(b, qe, a, xb(a));
    Jb(re, b);
  }
}
function Ce(a, b, c) {
  "focusin" === a ? (Ae(), pe = b, qe = c, pe.attachEvent("onpropertychange", Be)) : "focusout" === a && Ae();
}
function De(a) {
  if ("selectionchange" === a || "keyup" === a || "keydown" === a) return te(qe);
}
function Ee(a, b) {
  if ("click" === a) return te(b);
}
function Fe(a, b) {
  if ("input" === a || "change" === a) return te(b);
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
  Te || null == Qe || Qe !== Xa(d) || (d = Qe, "selectionStart" in d && Ne(d) ? d = { start: d.selectionStart, end: d.selectionEnd } : (d = (d.ownerDocument && d.ownerDocument.defaultView || window).getSelection(), d = { anchorNode: d.anchorNode, anchorOffset: d.anchorOffset, focusNode: d.focusNode, focusOffset: d.focusOffset }), Se && Ie(Se, d) || (Se = d, d = oe(Re, "onSelect"), 0 < d.length && (b = new td("onSelect", "select", null, b, c), a.push({ event: b, listeners: d }), b.target = Qe)));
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
    da.forEach(function(b2) {
      "selectionchange" !== b2 && (mf.has(b2) || qf(b2, false, a), qf(b2, true, a));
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
      e = fd;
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
        var k3 = td, n2 = a;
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
        var t2 = 0 !== (b & 4), J2 = !t2 && "scroll" === a, x2 = t2 ? null !== h2 ? h2 + "Capture" : null : h2;
        t2 = [];
        for (var w2 = d2, u2; null !== w2; ) {
          u2 = w2;
          var F2 = u2.stateNode;
          5 === u2.tag && null !== F2 && (u2 = F2, null !== x2 && (F2 = Kb(w2, x2), null != F2 && t2.push(tf(w2, F2, u2))));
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
            x2 = "onMouseEnter";
            w2 = "mouse";
            if ("pointerout" === a || "pointerover" === a) t2 = Td, F2 = "onPointerLeave", x2 = "onPointerEnter", w2 = "pointer";
            J2 = null == k3 ? h2 : ue(k3);
            u2 = null == n2 ? h2 : ue(n2);
            h2 = new t2(F2, w2 + "leave", k3, c, e2);
            h2.target = J2;
            h2.relatedTarget = u2;
            F2 = null;
            Wc(e2) === d2 && (t2 = new t2(x2, w2 + "enter", n2, c, e2), t2.target = u2, t2.relatedTarget = J2, F2 = t2);
            J2 = F2;
            if (k3 && n2) b: {
              t2 = k3;
              x2 = n2;
              w2 = 0;
              for (u2 = t2; u2; u2 = vf(u2)) w2++;
              u2 = 0;
              for (F2 = x2; F2; F2 = vf(F2)) u2++;
              for (; 0 < w2 - u2; ) t2 = vf(t2), w2--;
              for (; 0 < u2 - w2; ) x2 = vf(x2), u2--;
              for (; w2--; ) {
                if (t2 === x2 || null !== x2 && t2 === x2.alternate) break b;
                t2 = vf(t2);
                x2 = vf(x2);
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
        var b2 = e.refs;
        null === a2 ? delete b2[f2] : b2[f2] = a2;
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
  function b(b2, c2) {
    if (a) {
      var d2 = b2.deletions;
      null === d2 ? (b2.deletions = [c2], b2.flags |= 16) : d2.push(c2);
    }
  }
  function c(c2, d2) {
    if (!a) return null;
    for (; null !== d2; ) b(c2, d2), d2 = d2.sibling;
    return null;
  }
  function d(a2, b2) {
    for (a2 = /* @__PURE__ */ new Map(); null !== b2; ) null !== b2.key ? a2.set(b2.key, b2) : a2.set(b2.index, b2), b2 = b2.sibling;
    return a2;
  }
  function e(a2, b2) {
    a2 = Pg(a2, b2);
    a2.index = 0;
    a2.sibling = null;
    return a2;
  }
  function f2(b2, c2, d2) {
    b2.index = d2;
    if (!a) return b2.flags |= 1048576, c2;
    d2 = b2.alternate;
    if (null !== d2) return d2 = d2.index, d2 < c2 ? (b2.flags |= 2, c2) : d2;
    b2.flags |= 2;
    return c2;
  }
  function g(b2) {
    a && null === b2.alternate && (b2.flags |= 2);
    return b2;
  }
  function h(a2, b2, c2, d2) {
    if (null === b2 || 6 !== b2.tag) return b2 = Qg(c2, a2.mode, d2), b2.return = a2, b2;
    b2 = e(b2, c2);
    b2.return = a2;
    return b2;
  }
  function k2(a2, b2, c2, d2) {
    var f3 = c2.type;
    if (f3 === ya) return m2(a2, b2, c2.props.children, d2, c2.key);
    if (null !== b2 && (b2.elementType === f3 || "object" === typeof f3 && null !== f3 && f3.$$typeof === Ha && Ng(f3) === b2.type)) return d2 = e(b2, c2.props), d2.ref = Lg(a2, b2, c2), d2.return = a2, d2;
    d2 = Rg(c2.type, c2.key, c2.props, null, a2.mode, d2);
    d2.ref = Lg(a2, b2, c2);
    d2.return = a2;
    return d2;
  }
  function l2(a2, b2, c2, d2) {
    if (null === b2 || 4 !== b2.tag || b2.stateNode.containerInfo !== c2.containerInfo || b2.stateNode.implementation !== c2.implementation) return b2 = Sg(c2, a2.mode, d2), b2.return = a2, b2;
    b2 = e(b2, c2.children || []);
    b2.return = a2;
    return b2;
  }
  function m2(a2, b2, c2, d2, f3) {
    if (null === b2 || 7 !== b2.tag) return b2 = Tg(c2, a2.mode, d2, f3), b2.return = a2, b2;
    b2 = e(b2, c2);
    b2.return = a2;
    return b2;
  }
  function q2(a2, b2, c2) {
    if ("string" === typeof b2 && "" !== b2 || "number" === typeof b2) return b2 = Qg("" + b2, a2.mode, c2), b2.return = a2, b2;
    if ("object" === typeof b2 && null !== b2) {
      switch (b2.$$typeof) {
        case va:
          return c2 = Rg(b2.type, b2.key, b2.props, null, a2.mode, c2), c2.ref = Lg(a2, null, b2), c2.return = a2, c2;
        case wa:
          return b2 = Sg(b2, a2.mode, c2), b2.return = a2, b2;
        case Ha:
          var d2 = b2._init;
          return q2(a2, d2(b2._payload), c2);
      }
      if (eb(b2) || Ka(b2)) return b2 = Tg(b2, a2.mode, c2, null), b2.return = a2, b2;
      Mg(a2, b2);
    }
    return null;
  }
  function r2(a2, b2, c2, d2) {
    var e2 = null !== b2 ? b2.key : null;
    if ("string" === typeof c2 && "" !== c2 || "number" === typeof c2) return null !== e2 ? null : h(a2, b2, "" + c2, d2);
    if ("object" === typeof c2 && null !== c2) {
      switch (c2.$$typeof) {
        case va:
          return c2.key === e2 ? k2(a2, b2, c2, d2) : null;
        case wa:
          return c2.key === e2 ? l2(a2, b2, c2, d2) : null;
        case Ha:
          return e2 = c2._init, r2(
            a2,
            b2,
            e2(c2._payload),
            d2
          );
      }
      if (eb(c2) || Ka(c2)) return null !== e2 ? null : m2(a2, b2, c2, d2, null);
      Mg(a2, c2);
    }
    return null;
  }
  function y2(a2, b2, c2, d2, e2) {
    if ("string" === typeof d2 && "" !== d2 || "number" === typeof d2) return a2 = a2.get(c2) || null, h(b2, a2, "" + d2, e2);
    if ("object" === typeof d2 && null !== d2) {
      switch (d2.$$typeof) {
        case va:
          return a2 = a2.get(null === d2.key ? c2 : d2.key) || null, k2(b2, a2, d2, e2);
        case wa:
          return a2 = a2.get(null === d2.key ? c2 : d2.key) || null, l2(b2, a2, d2, e2);
        case Ha:
          var f3 = d2._init;
          return y2(a2, b2, c2, f3(d2._payload), e2);
      }
      if (eb(d2) || Ka(d2)) return a2 = a2.get(c2) || null, m2(b2, a2, d2, e2, null);
      Mg(b2, d2);
    }
    return null;
  }
  function n2(e2, g2, h2, k3) {
    for (var l3 = null, m3 = null, u2 = g2, w2 = g2 = 0, x2 = null; null !== u2 && w2 < h2.length; w2++) {
      u2.index > w2 ? (x2 = u2, u2 = null) : x2 = u2.sibling;
      var n3 = r2(e2, u2, h2[w2], k3);
      if (null === n3) {
        null === u2 && (u2 = x2);
        break;
      }
      a && u2 && null === n3.alternate && b(e2, u2);
      g2 = f2(n3, g2, w2);
      null === m3 ? l3 = n3 : m3.sibling = n3;
      m3 = n3;
      u2 = x2;
    }
    if (w2 === h2.length) return c(e2, u2), I && tg(e2, w2), l3;
    if (null === u2) {
      for (; w2 < h2.length; w2++) u2 = q2(e2, h2[w2], k3), null !== u2 && (g2 = f2(u2, g2, w2), null === m3 ? l3 = u2 : m3.sibling = u2, m3 = u2);
      I && tg(e2, w2);
      return l3;
    }
    for (u2 = d(e2, u2); w2 < h2.length; w2++) x2 = y2(u2, e2, w2, h2[w2], k3), null !== x2 && (a && null !== x2.alternate && u2.delete(null === x2.key ? w2 : x2.key), g2 = f2(x2, g2, w2), null === m3 ? l3 = x2 : m3.sibling = x2, m3 = x2);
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
    for (var u2 = l3 = null, m3 = g2, w2 = g2 = 0, x2 = null, n3 = h2.next(); null !== m3 && !n3.done; w2++, n3 = h2.next()) {
      m3.index > w2 ? (x2 = m3, m3 = null) : x2 = m3.sibling;
      var t3 = r2(e2, m3, n3.value, k3);
      if (null === t3) {
        null === m3 && (m3 = x2);
        break;
      }
      a && m3 && null === t3.alternate && b(e2, m3);
      g2 = f2(t3, g2, w2);
      null === u2 ? l3 = t3 : u2.sibling = t3;
      u2 = t3;
      m3 = x2;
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
function zh() {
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
      zh();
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
      return zh(), Aj(a, b), null === a && sf(b.stateNode.containerInfo), S(b), null;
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
      return zh(), E(Wf), E(H), Eh(), a = b.flags, 0 !== (a & 65536) && 0 === (a & 128) ? (b.flags = a & -65537 | 128, b) : null;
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
      return zh(), null;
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
            var t2 = n2.memoizedProps, J2 = n2.memoizedState, x2 = b.stateNode, w2 = x2.getSnapshotBeforeUpdate(b.elementType === b.type ? t2 : Ci(b.type, t2), J2);
            x2.__reactInternalSnapshotBeforeUpdate = w2;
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
  if (lc && "function" === typeof lc.onCommitFiberUnmount) try {
    lc.onCommitFiberUnmount(kc, c);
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
    b.forEach(function(b2) {
      var d = bk.bind(null, a, b2);
      c.has(b2) || (c.add(b2), b2.then(d, d));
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
        zh();
        E(Wf);
        E(H);
        Eh();
        break;
      case 5:
        Bh(d);
        break;
      case 4:
        zh();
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
              var x2 = Ni(f2, k2, b);
              ph(f2, x2);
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
            var x2 = f2.sibling;
            if (null !== x2) {
              x2.return = f2.return;
              V = x2;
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
        if (lc && "function" === typeof lc.onPostCommitFiberRoot) try {
          lc.onPostCommitFiberRoot(kc, a);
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
function fl(a, b, c, d) {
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
  fl(a, b, null, null);
};
ml.prototype.unmount = ll.prototype.unmount = function() {
  var a = this._internalRoot;
  if (null !== a) {
    this._internalRoot = null;
    var b = a.containerInfo;
    Rk(function() {
      fl(null, a, null, null);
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
    fl(b, k2, c, d);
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
    fl(b, g, a, e);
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
        var b2 = ih(a, 1);
        if (null !== b2) {
          var c2 = R();
          gi(b2, a, 1, c2);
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
    kc = vl.inject(ul), lc = vl;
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
  } catch (err) {
    console.error(err);
  }
}
{
  checkDCE();
  reactDom.exports = reactDom_production_min;
}
var reactDomExports = reactDom.exports;
var createRoot;
var m = reactDomExports;
{
  createRoot = m.createRoot;
  m.hydrateRoot;
}
function FileButton({
  children,
  onClick,
  className,
  ...rest
}) {
  const classes = ["file-button", className].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: classes, onClick, ...rest, children });
}
const TILE_SIZE = 256;
const START = { lat: 30.0892617, lon: 31.1862559 };
function worldX(lon, zoom) {
  return (lon + 180) / 360 * TILE_SIZE * Math.pow(2, zoom);
}
function worldY(lat, zoom) {
  const s = Math.sin(lat * Math.PI / 180);
  return (0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * TILE_SIZE * Math.pow(2, zoom);
}
function distanceMeters(a, b) {
  const rad = Math.PI / 180;
  const dLat = (b.lat - a.lat) * rad;
  const dLon = (b.lon - a.lon) * rad;
  const s = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  return 6371e3 * 2 * Math.atan2(Math.sqrt(s), Math.sqrt(1 - s));
}
const CRATES = [
  { lat: 30.088224, lon: 31.187305 },
  { lat: 30.090628, lon: 31.184376 },
  { lat: 30.086989, lon: 31.182949 },
  { lat: 30.086144, lon: 31.188957 },
  { lat: 30.08439, lon: 31.18738 },
  { lat: 30.084065, lon: 31.185803 }
];
const METRES_PER_DEG_LAT = 111132;
const metresPerDegLon = (lat) => 111320 * Math.cos(lat * Math.PI / 180);
function toGeo(anchor, x2, y2) {
  return { lat: anchor.lat + y2 / METRES_PER_DEG_LAT, lon: anchor.lon + x2 / metresPerDegLon(anchor.lat) };
}
function planCrates(anchor, blocked) {
  const crates = [];
  for (let index = 0; index < 6; index += 1) {
    let spot = null;
    for (let ring = 0; ring < 10 && !spot; ring += 1) {
      const radius = 110 + ring * 42;
      const bearing = (index * 60 + ring * 19) * Math.PI / 180;
      const candidate = toGeo(anchor, Math.sin(bearing) * radius, Math.cos(bearing) * radius);
      if (!blocked(candidate.lat, candidate.lon)) spot = candidate;
    }
    crates.push(spot ?? toGeo(anchor, Math.sin(index * 1.7) * 260, Math.cos(index * 1.7) * 260));
  }
  return crates;
}
const SPRITE_SIZE = 240;
const SUPERSAMPLE = 3;
const MOTOR_ARM = 42;
const ROTOR_RADIUS = 32;
const MOTORS = [
  [-MOTOR_ARM, -MOTOR_ARM],
  [MOTOR_ARM, -MOTOR_ARM],
  [-MOTOR_ARM, MOTOR_ARM],
  [MOTOR_ARM, MOTOR_ARM]
];
const PALETTES = {
  own: {
    leg: "#1a1f25",
    arm: ["#0e1216", "#39424c", "#59646f", "#171c22"],
    armSheen: "rgba(198,216,238,0.32)",
    bell: ["#9aa4b0", "#4e5761", "#242a31", "#12161a"],
    bellEdge: "rgba(6,8,11,0.85)",
    bellHub: "#0d1116",
    bellGlint: "rgba(214,228,244,0.6)",
    body: ["#8b96a3", "#49525c", "#262c33", "#171b21", "#0e1115"],
    bodyEdge: "rgba(4,6,9,0.9)",
    sheen: ["rgba(255,255,255,0.55)", "rgba(255,255,255,0.12)"],
    hatch: ["#5d6874", "#39414b", "#20262c"],
    hatchEdge: "rgba(8,10,14,0.75)",
    seam: "rgba(10,13,17,0.55)",
    screw: "rgba(190,205,222,0.35)",
    gimbal: ["#6b7581", "#2b323a", "#0d1116"],
    gimbalEdge: "rgba(0,0,0,0.85)",
    lensRing: "#080b0f",
    lens: ["rgba(176,220,255,0.95)", "rgba(38,92,152,0.9)", "rgba(4,9,16,0.95)"],
    antenna: "rgba(150,165,182,0.5)",
    ledFrontLeft: ["rgba(120,255,160,0.9)", "#9dffb8"],
    ledFrontRight: ["rgba(255,120,130,0.9)", "#ffb0b6"],
    rotorDisc: [
      "rgba(214,231,248,0.07)",
      "rgba(214,231,248,0.16)",
      "rgba(230,241,253,0.3)",
      "rgba(230,241,253,0)"
    ],
    rotorBlade: "rgba(246,251,255,",
    rotorHub: "rgba(190,206,226,0.45)"
  },
  enemy: {
    leg: "#2a0b0d",
    arm: ["#1c0507", "#6d1b1f", "#a83a38", "#2a080b"],
    armSheen: "rgba(255,196,190,0.32)",
    bell: ["#e39a94", "#8f3a3c", "#4a161a", "#200709"],
    bellEdge: "rgba(20,3,5,0.85)",
    bellHub: "#1a0608",
    bellGlint: "rgba(255,222,216,0.62)",
    body: ["#f0a49e", "#a83e40", "#5e1c20", "#330d10", "#1a0507"],
    bodyEdge: "rgba(22,4,6,0.9)",
    sheen: ["rgba(255,236,232,0.5)", "rgba(255,190,182,0.14)"],
    hatch: ["#b04442", "#6a2226", "#3a1013"],
    hatchEdge: "rgba(24,5,7,0.75)",
    seam: "rgba(26,6,8,0.55)",
    screw: "rgba(255,206,198,0.4)",
    gimbal: ["#c9706a", "#5a2024", "#1e0709"],
    gimbalEdge: "rgba(14,2,3,0.85)",
    lensRing: "#140305",
    // The red eye: the same camera lens, burning red instead of blue.
    lens: ["rgba(255,224,214,0.98)", "rgba(214,42,34,0.95)", "rgba(58,4,6,0.96)"],
    antenna: "rgba(255,158,148,0.55)",
    ledFrontLeft: ["rgba(255,90,80,0.9)", "#ff9a92"],
    ledFrontRight: ["rgba(255,90,80,0.9)", "#ff9a92"],
    rotorDisc: [
      "rgba(255,206,198,0.07)",
      "rgba(255,196,186,0.17)",
      "rgba(255,214,206,0.3)",
      "rgba(255,214,206,0)"
    ],
    rotorBlade: "rgba(255,206,196,",
    rotorHub: "rgba(255,178,168,0.5)"
  }
};
function circle(ctx, x2, y2, r2) {
  ctx.beginPath();
  ctx.arc(x2, y2, r2, 0, Math.PI * 2);
}
const sprites = {};
function buildDroneSprite(theme = "own") {
  const cached = sprites[theme];
  if (cached) return cached;
  const p2 = PALETTES[theme];
  const canvas = document.createElement("canvas");
  canvas.width = SPRITE_SIZE * SUPERSAMPLE;
  canvas.height = SPRITE_SIZE * SUPERSAMPLE;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;
  ctx.scale(SUPERSAMPLE, SUPERSAMPLE);
  ctx.translate(SPRITE_SIZE / 2, SPRITE_SIZE / 2);
  ctx.lineJoin = "round";
  ctx.strokeStyle = p2.leg;
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(side * 11, 6);
    ctx.quadraticCurveTo(side * 17, 14, side * 16, 22);
    ctx.stroke();
  }
  for (const [x2, y2] of MOTORS) {
    const length = Math.hypot(x2, y2);
    const ux = x2 / length;
    const uy = y2 / length;
    const startX = ux * 12;
    const startY = uy * 12;
    const endX = x2 - ux * 5;
    const endY = y2 - uy * 5;
    const across = ctx.createLinearGradient(startX - uy * 5, startY + ux * 5, startX + uy * 5, startY - ux * 5);
    across.addColorStop(0, p2.arm[0]);
    across.addColorStop(0.4, p2.arm[1]);
    across.addColorStop(0.62, p2.arm[2]);
    across.addColorStop(1, p2.arm[3]);
    ctx.strokeStyle = across;
    ctx.lineWidth = 8.5;
    ctx.beginPath();
    ctx.moveTo(startX, startY);
    ctx.lineTo(endX, endY);
    ctx.stroke();
    ctx.strokeStyle = p2.armSheen;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(startX - uy * 2.6, startY + ux * 2.6);
    ctx.lineTo(endX - uy * 2.6, endY + ux * 2.6);
    ctx.stroke();
  }
  for (const [x2, y2] of MOTORS) {
    const bell = ctx.createRadialGradient(x2 - 3.5, y2 - 4, 1, x2, y2, 12.5);
    bell.addColorStop(0, p2.bell[0]);
    bell.addColorStop(0.45, p2.bell[1]);
    bell.addColorStop(0.85, p2.bell[2]);
    bell.addColorStop(1, p2.bell[3]);
    ctx.fillStyle = bell;
    circle(ctx, x2, y2, 12.5);
    ctx.fill();
    ctx.strokeStyle = p2.bellEdge;
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = p2.bellHub;
    circle(ctx, x2, y2, 4.4);
    ctx.fill();
    ctx.fillStyle = p2.bellGlint;
    circle(ctx, x2 - 1.2, y2 - 1.4, 1.3);
    ctx.fill();
  }
  const body = ctx.createRadialGradient(-6, -9, 2, 0, 2, 30);
  body.addColorStop(0, p2.body[0]);
  body.addColorStop(0.28, p2.body[1]);
  body.addColorStop(0.62, p2.body[2]);
  body.addColorStop(0.88, p2.body[3]);
  body.addColorStop(1, p2.body[4]);
  ctx.beginPath();
  ctx.ellipse(0, 0, 18, 26, 0, 0, Math.PI * 2);
  ctx.fillStyle = body;
  ctx.fill();
  ctx.strokeStyle = p2.bodyEdge;
  ctx.lineWidth = 1;
  ctx.stroke();
  const sheen = ctx.createRadialGradient(-6, -10, 0.5, -5, -8, 12);
  sheen.addColorStop(0, p2.sheen[0]);
  sheen.addColorStop(0.5, p2.sheen[1]);
  sheen.addColorStop(1, "rgba(255,255,255,0)");
  ctx.beginPath();
  ctx.ellipse(-5, -9, 9, 11, -0.3, 0, Math.PI * 2);
  ctx.fillStyle = sheen;
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(0, 9, 13, 14, 0, 0, Math.PI * 2);
  const hatch = ctx.createLinearGradient(-12, 0, 12, 18);
  hatch.addColorStop(0, p2.hatch[0]);
  hatch.addColorStop(0.5, p2.hatch[1]);
  hatch.addColorStop(1, p2.hatch[2]);
  ctx.fillStyle = hatch;
  ctx.fill();
  ctx.strokeStyle = p2.hatchEdge;
  ctx.lineWidth = 0.9;
  ctx.stroke();
  ctx.strokeStyle = p2.seam;
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.moveTo(-11, 2);
  ctx.lineTo(11, 2);
  ctx.stroke();
  ctx.fillStyle = p2.screw;
  for (const [sx, sy] of [
    [-7, 14],
    [7, 14]
  ]) {
    circle(ctx, sx, sy, 0.9);
    ctx.fill();
  }
  ctx.beginPath();
  ctx.ellipse(0, -22, 8.5, 8, 0, 0, Math.PI * 2);
  const gimbal = ctx.createRadialGradient(-2.5, -25, 1, 0, -22, 9);
  gimbal.addColorStop(0, p2.gimbal[0]);
  gimbal.addColorStop(0.55, p2.gimbal[1]);
  gimbal.addColorStop(1, p2.gimbal[2]);
  ctx.fillStyle = gimbal;
  ctx.fill();
  ctx.strokeStyle = p2.gimbalEdge;
  ctx.lineWidth = 0.9;
  ctx.stroke();
  ctx.fillStyle = p2.lensRing;
  circle(ctx, 0, -23, 4.6);
  ctx.fill();
  const lens = ctx.createRadialGradient(-1.2, -24.4, 0.3, 0, -23, 3.6);
  lens.addColorStop(0, p2.lens[0]);
  lens.addColorStop(0.45, p2.lens[1]);
  lens.addColorStop(1, p2.lens[2]);
  ctx.fillStyle = lens;
  circle(ctx, 0, -23, 3.4);
  ctx.fill();
  ctx.strokeStyle = p2.antenna;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, 22);
  ctx.lineTo(0, 29);
  ctx.stroke();
  const leds = [
    { glow: p2.ledFrontLeft[0], fill: p2.ledFrontLeft[1], x: -MOTOR_ARM + 2 },
    { glow: p2.ledFrontRight[0], fill: p2.ledFrontRight[1], x: MOTOR_ARM - 2 }
  ];
  for (const led of leds) {
    ctx.save();
    ctx.shadowBlur = 6;
    ctx.shadowColor = led.glow;
    ctx.fillStyle = led.fill;
    circle(ctx, led.x, -MOTOR_ARM + 8, 1.9);
    ctx.fill();
    ctx.restore();
  }
  sprites[theme] = canvas;
  return canvas;
}
function drawRotors(ctx, now, theme = "own") {
  const p2 = PALETTES[theme];
  const spin = now / 1e3;
  for (const [x2, y2] of MOTORS) {
    const clockwise = x2 * y2 > 0;
    const phase = spin * (clockwise ? 34 : -34);
    const disc = ctx.createRadialGradient(x2, y2, 5, x2, y2, ROTOR_RADIUS);
    disc.addColorStop(0, p2.rotorDisc[0]);
    disc.addColorStop(0.62, p2.rotorDisc[1]);
    disc.addColorStop(0.9, p2.rotorDisc[2]);
    disc.addColorStop(1, p2.rotorDisc[3]);
    ctx.fillStyle = disc;
    ctx.beginPath();
    ctx.arc(x2, y2, ROTOR_RADIUS, 0, Math.PI * 2);
    ctx.fill();
    for (let blade = 0; blade < 2; blade += 1) {
      const base = phase + blade * Math.PI;
      for (let step = 0; step < 6; step += 1) {
        const from = base + step * 0.16;
        ctx.beginPath();
        ctx.arc(x2, y2, ROTOR_RADIUS - 2.5 - step * 0.5, from, from + 0.55);
        ctx.strokeStyle = `${p2.rotorBlade}${0.34 - step * 0.052})`;
        ctx.lineWidth = 2.4;
        ctx.stroke();
      }
    }
    ctx.beginPath();
    ctx.arc(x2, y2, 3.2, 0, Math.PI * 2);
    ctx.fillStyle = p2.rotorHub;
    ctx.fill();
  }
}
function drawDroneUnit(ctx, theme, now) {
  const sprite = buildDroneSprite(theme);
  ctx.drawImage(sprite, -SPRITE_SIZE / 2, -SPRITE_SIZE / 2, SPRITE_SIZE, SPRITE_SIZE);
  drawRotors(ctx, now, theme);
}
const TREE_A = "data:image/png;base64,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";
const TREE_B = "data:image/png;base64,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";
const TREE_C = "data:image/png;base64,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";
const TREE_PHOTOS = [TREE_A, TREE_B, TREE_C];
const images = [null, null, null];
const ready = [false, false, false];
function loadTreePhotos() {
  if (typeof Image === "undefined") return;
  TREE_PHOTOS.forEach((src, i) => {
    if (images[i]) return;
    const img = new Image();
    img.onload = () => {
      ready[i] = true;
    };
    img.src = src;
    images[i] = img;
  });
}
function treeImage(i) {
  const img = images[i % 3];
  return img && ready[i % 3] ? img : null;
}
const M_PER_DEG_LAT = 111132;
const M_PER_DEG_LON = 111320 * Math.cos(START.lat * Math.PI / 180);
const EX = 3.1;
const CELL = 24;
function toMetres(lat, lon) {
  return { x: (lon - START.lon) * M_PER_DEG_LON, y: (lat - START.lat) * M_PER_DEG_LAT };
}
function fromMetres(p2) {
  return { lat: START.lat + p2.y / M_PER_DEG_LAT, lon: START.lon + p2.x / M_PER_DEG_LON };
}
function hash(i, j, salt) {
  let h = Math.imul(i, 374761393) + Math.imul(j, 668265263) + Math.imul(salt, 1442695041);
  h = Math.imul(h ^ h >>> 13, 1274126177);
  return ((h ^ h >>> 16) >>> 0) / 4294967296;
}
const CRATE_CLEAR = (() => {
  const list = [];
  for (const crate of CRATES) list.push(toMetres(crate.lat, crate.lon));
  return list;
})();
const TAKE_OFF_CLEAR = 26;
const GOAL_CLEAR = 32;
let goalClear = null;
function setGoalClearing(spot) {
  goalClear = spot ? toMetres(spot.lat, spot.lon) : null;
}
function cellTrees(i, j, out) {
  const grove = 0.5 + 0.5 * Math.sin(i * 0.085 + 2.1) * Math.cos(j * 0.062 - 1.3);
  const r0 = hash(i, j, 1);
  let count;
  if (grove > 0.74) count = r0 > 0.35 ? 2 : 1;
  else if (grove > 0.52) count = r0 > 0.55 ? 1 : 0;
  else count = r0 > 0.92 ? 1 : 0;
  for (let k2 = 0; k2 < count; k2 += 1) {
    const x2 = (i + hash(i, j, 10 + k2)) * CELL;
    const y2 = (j + hash(i, j, 20 + k2)) * CELL;
    const roll = hash(i, j, 30 + k2);
    const size = 0.75 + hash(i, j, 40 + k2) * 0.6;
    let kind;
    let canopy;
    let height;
    if (roll < 0.55) {
      kind = 0;
      canopy = 9 * size;
      height = 18 * size;
    } else if (roll < 0.8) {
      kind = 1;
      canopy = 8 * size;
      height = 7.5 * size;
    } else {
      kind = 2;
      canopy = 8.5 * size;
      height = 15 * size;
    }
    if (Math.hypot(x2, y2) < TAKE_OFF_CLEAR) continue;
    if (goalClear && Math.hypot(x2 - goalClear.x, y2 - goalClear.y) < GOAL_CLEAR) continue;
    let onCrate = false;
    for (const c of CRATE_CLEAR) {
      if (Math.hypot(x2 - c.x, y2 - c.y) < 12) {
        onCrate = true;
        break;
      }
    }
    if (onCrate) continue;
    out.push({
      x: x2,
      y: y2,
      kind,
      canopy,
      height,
      radius: Math.max(2.6, canopy * 0.28),
      flip: hash(i, j, 50 + k2) > 0.5
    });
  }
}
function treesAround(x2, y2, reach) {
  const list = [];
  const i0 = Math.floor((x2 - reach) / CELL);
  const i1 = Math.floor((x2 + reach) / CELL);
  const j0 = Math.floor((y2 - reach) / CELL);
  const j1 = Math.floor((y2 + reach) / CELL);
  for (let i = i0; i <= i1; i += 1) {
    for (let j = j0; j <= j1; j += 1) cellTrees(i, j, list);
  }
  return list;
}
function treeBlockedAt(lat, lon, altitude) {
  const p2 = toMetres(lat, lon);
  const reach = 12;
  const i0 = Math.floor((p2.x - reach) / CELL);
  const i1 = Math.floor((p2.x + reach) / CELL);
  const j0 = Math.floor((p2.y - reach) / CELL);
  const j1 = Math.floor((p2.y + reach) / CELL);
  const found = [];
  for (let i = i0; i <= i1; i += 1) {
    for (let j = j0; j <= j1; j += 1) cellTrees(i, j, found);
  }
  for (const tree of found) {
    if (altitude >= tree.height) continue;
    const dx = tree.x - p2.x;
    const dy = tree.y - p2.y;
    if (dx * dx + dy * dy < tree.radius * tree.radius) return true;
  }
  return false;
}
function clearAnchor(anchor) {
  const m2 = toMetres(anchor.lat, anchor.lon);
  for (let ring = 0; ring <= 6; ring += 1) {
    const r2 = ring * 9;
    const steps = ring === 0 ? 1 : 8;
    for (let s = 0; s < steps; s += 1) {
      const a = s / steps * Math.PI * 2;
      const spot = fromMetres({ x: m2.x + Math.cos(a) * r2, y: m2.y + Math.sin(a) * r2 });
      if (!treeBlockedAt(spot.lat, spot.lon, 0)) return spot;
    }
  }
  return anchor;
}
function drawTrees(ctx, f2, w2, h, pxPerMetre, now) {
  const cx = w2 / 2;
  const cy = h * 0.58;
  const p2 = toMetres(f2.lat, f2.lon);
  const reach = Math.hypot(w2, h) / 2 / pxPerMetre + CELL;
  let trees = treesAround(p2.x, p2.y, reach);
  if (trees.length === 0) return;
  if (trees.length > 520) {
    trees.sort((a, b) => Math.hypot(a.x - p2.x, a.y - p2.y) - Math.hypot(b.x - p2.x, b.y - p2.y));
    trees = trees.slice(0, 520);
  }
  trees.sort((a, b) => b.y - a.y);
  const sway = Math.sin(now / 1400) * 0.5 + Math.sin(now / 700) * 0.25;
  for (const tree of trees) {
    const sx = cx + (tree.x - p2.x) * pxPerMetre;
    const sy = cy - (tree.y - p2.y) * pxPerMetre;
    const width = tree.canopy * pxPerMetre * EX;
    if (width < 3) continue;
    if (sx < -width || sx > w2 + width || sy < -width * 2 || sy > h + width) continue;
    const height = width * (tree.kind === 1 ? 0.95 : 1.845);
    ctx.fillStyle = "rgba(24,44,20,0.22)";
    ctx.beginPath();
    ctx.ellipse(sx + height * 0.08, sy, width * 0.34, Math.max(1.4, width * 0.1), 0, 0, Math.PI * 2);
    ctx.fill();
    const image = treeImage(tree.kind);
    if (image) {
      ctx.save();
      ctx.translate(sx, sy);
      const lean = (tree.kind === 0 ? 0.012 : 8e-3) * sway * (tree.flip ? -1 : 1);
      ctx.rotate(lean);
      if (tree.flip) ctx.scale(-1, 1);
      ctx.drawImage(image, -width / 2, -height, width, height);
      ctx.restore();
    } else {
      ctx.fillStyle = "#3f6a30";
      ctx.beginPath();
      ctx.ellipse(sx, sy - height * 0.7, width / 2, height * 0.3, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}
const TREE_FIELD_CREDIT = "أشجار: PNG all · CC BY-SA 4.0 · Wikimedia Commons";
const GRASS_TILE = 256;
let grassTile = null;
function rnd(seed) {
  let s = seed >>> 0;
  return () => {
    s = s * 1664525 + 1013904223 >>> 0;
    return s / 4294967296;
  };
}
function makeGrassTile() {
  const c = document.createElement("canvas");
  c.width = GRASS_TILE;
  c.height = GRASS_TILE;
  const g = c.getContext("2d");
  g.fillStyle = "#4d7a39";
  g.fillRect(0, 0, GRASS_TILE, GRASS_TILE);
  const r2 = rnd(20261219);
  for (let i = 0; i < 90; i++) {
    const x2 = r2() * GRASS_TILE;
    const y2 = r2() * GRASS_TILE;
    const rad = 12 + r2() * 46;
    const light = r2() > 0.5;
    const grad = g.createRadialGradient(x2, y2, 0, x2, y2, rad);
    grad.addColorStop(0, light ? "rgba(126,166,84,0.42)" : "rgba(52,86,40,0.42)");
    grad.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = grad;
    g.beginPath();
    g.arc(x2, y2, rad, 0, Math.PI * 2);
    g.fill();
  }
  const blades = ["#6f9c4c", "#5d8a42", "#7fae57", "#456f33", "#88b45f"];
  for (let i = 0; i < 2600; i++) {
    const x2 = r2() * GRASS_TILE;
    const y2 = r2() * GRASS_TILE;
    const len = 1.4 + r2() * 3.4;
    const tilt = (r2() - 0.5) * 1.5;
    g.strokeStyle = blades[i * 7 % blades.length];
    g.globalAlpha = 0.35 + r2() * 0.5;
    g.lineWidth = 0.7 + r2() * 0.7;
    for (const dx of [-GRASS_TILE, 0, GRASS_TILE]) {
      for (const dy of [-GRASS_TILE, 0, GRASS_TILE]) {
        g.beginPath();
        g.moveTo(x2 + dx, y2 + dy);
        g.lineTo(x2 + dx + tilt, y2 + dy - len);
        g.stroke();
      }
    }
  }
  g.globalAlpha = 1;
  return c;
}
function hash2(i, j, salt) {
  let h = i * 374761393 + j * 668265263 + salt * 2147483647;
  h = (h ^ h >>> 13) * 1274126177;
  return ((h ^ h >>> 16) >>> 0) / 4294967296;
}
const FIELD_COLORS = [
  "rgba(112,152,74,0.40)",
  "rgba(84,124,58,0.40)",
  "rgba(128,160,80,0.34)",
  "rgba(70,108,52,0.38)",
  "rgba(146,170,92,0.30)"
];
function drawGround(ctx, f2, w2, h, pxPerMetre) {
  const cx = w2 / 2;
  const cy = h / 2;
  const here = toMetres(f2.lat, f2.lon);
  if (!grassTile) grassTile = makeGrassTile();
  ctx.fillStyle = "#4d7a39";
  ctx.fillRect(0, 0, w2, h);
  const pattern = ctx.createPattern(grassTile, "repeat");
  if (pattern) {
    const ox = -here.x * pxPerMetre % GRASS_TILE;
    const oy = here.y * pxPerMetre % GRASS_TILE;
    ctx.save();
    ctx.translate(ox, oy);
    ctx.fillStyle = pattern;
    ctx.fillRect(-GRASS_TILE, -GRASS_TILE, w2 + GRASS_TILE * 2, h + GRASS_TILE * 2);
    ctx.restore();
  }
  const CELL2 = 130;
  const wx = here.x;
  const wy = here.y;
  const reach = Math.max(w2, h) / 2 / pxPerMetre + CELL2;
  const i0 = Math.floor((wx - reach) / CELL2);
  const i1 = Math.floor((wx + reach) / CELL2);
  const j0 = Math.floor((wy - reach) / CELL2);
  const j1 = Math.floor((wy + reach) / CELL2);
  for (let i = i0; i <= i1; i++) {
    for (let j = j0; j <= j1; j++) {
      const sx = cx + (i * CELL2 - wx) * pxPerMetre;
      const sy = cy - (j * CELL2 - wy) * pxPerMetre;
      const size = CELL2 * pxPerMetre + 1;
      if (sx > w2 || sy > h || sx + size < 0 || sy + size < 0) continue;
      const r2 = hash2(i, j, 3);
      ctx.fillStyle = FIELD_COLORS[Math.floor(r2 * FIELD_COLORS.length) % FIELD_COLORS.length];
      ctx.fillRect(sx, sy - size, size, size);
      if (hash2(i, j, 7) > 0.55) {
        const bands = 3 + Math.floor(hash2(i, j, 11) * 4);
        const vertical = hash2(i, j, 13) > 0.5;
        ctx.fillStyle = "rgba(255,255,255,0.045)";
        for (let b = 0; b < bands; b++) {
          const t2 = b / bands;
          if (vertical) {
            ctx.fillRect(sx + size * t2, sy - size, size / bands * 0.5, size);
          } else {
            ctx.fillRect(sx, sy - size + size * t2, size, size / bands * 0.5);
          }
        }
      }
    }
  }
}
const GOAL_DISTANCE = 300;
const GOAL_RADIUS = 22;
const GOAL_TOUCH_ALT = 12;
const START_HEADING$1 = 205 * Math.PI / 180;
function makeGoal(anchor, distance = GOAL_DISTANCE) {
  const here = toMetres(anchor.lat, anchor.lon);
  const x2 = here.x + Math.sin(START_HEADING$1) * distance;
  const y2 = here.y + Math.cos(START_HEADING$1) * distance;
  return fromMetres({ x: x2, y: y2 });
}
function drawGoal(ctx, f2, w2, h, pxPerMetre, now, goal, padRadius = GOAL_RADIUS) {
  const cx = w2 / 2;
  const cy = h * 0.58;
  const here = toMetres(f2.lat, f2.lon);
  const there = toMetres(goal.lat, goal.lon);
  const sx = cx + (there.x - here.x) * pxPerMetre;
  const sy = cy - (there.y - here.y) * pxPerMetre;
  const radius = Math.max(9, padRadius * pxPerMetre);
  const pulse = (Math.sin(now / 700) + 1) / 2;
  if (sx < 24 || sx > w2 - 24 || sy < 34 || sy > h - 24) {
    const gap = Math.hypot(there.x - here.x, there.y - here.y);
    const angle = Math.atan2(sy - cy, sx - cx);
    const ax = Math.max(30, Math.min(w2 - 30, sx));
    const ay = Math.max(40, Math.min(h - 30, sy));
    ctx.save();
    ctx.translate(ax, ay);
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.moveTo(13, 0);
    ctx.lineTo(-6, 8);
    ctx.lineTo(-6, -8);
    ctx.closePath();
    ctx.fillStyle = "rgba(242,255,246,0.92)";
    ctx.fill();
    ctx.strokeStyle = "rgba(28,58,42,0.7)";
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();
    ctx.save();
    ctx.font = '600 11px "Noto Naskh Arabic", "Segoe UI", Tahoma, system-ui, sans-serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const label = `${Math.round(gap)} م`;
    const labelW = ctx.measureText(label).width + 14;
    const lx = Math.max(labelW / 2 + 4, Math.min(w2 - labelW / 2 - 4, ax));
    const ly = Math.max(16, Math.min(h - 16, ay - 20));
    ctx.fillStyle = "rgba(9,15,22,0.66)";
    ctx.beginPath();
    ctx.roundRect(lx - labelW / 2, ly - 9, labelW, 18, 9);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.95)";
    ctx.fillText(label, lx, ly);
    ctx.restore();
    return;
  }
  ctx.save();
  ctx.beginPath();
  ctx.arc(sx, sy, radius, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(248,252,246,0.55)";
  ctx.fill();
  ctx.lineWidth = Math.max(2, radius * 0.12);
  ctx.strokeStyle = "rgba(255,255,255,0.98)";
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(sx, sy, radius + 4 + pulse * radius * 0.9, 0, Math.PI * 2);
  ctx.strokeStyle = `rgba(143,208,189,${0.5 - pulse * 0.35})`;
  ctx.lineWidth = 2;
  ctx.stroke();
  const bar = radius * 0.46;
  ctx.strokeStyle = "rgba(20,48,34,0.92)";
  ctx.lineWidth = Math.max(2, radius * 0.16);
  ctx.lineCap = "butt";
  ctx.beginPath();
  ctx.moveTo(sx - bar, sy - bar);
  ctx.lineTo(sx - bar, sy + bar);
  ctx.moveTo(sx + bar, sy - bar);
  ctx.lineTo(sx + bar, sy + bar);
  ctx.moveTo(sx - bar, sy);
  ctx.lineTo(sx + bar, sy);
  ctx.stroke();
  const beam = ctx.createLinearGradient(sx, sy - radius * 9, sx, sy);
  beam.addColorStop(0, "rgba(143,208,189,0)");
  beam.addColorStop(1, `rgba(143,208,189,${0.22 + pulse * 0.1})`);
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(sx - radius * 0.5, sy - radius * 9);
  ctx.lineTo(sx + radius * 0.5, sy - radius * 9);
  ctx.lineTo(sx + radius, sy);
  ctx.lineTo(sx - radius, sy);
  ctx.closePath();
  ctx.fill();
  ctx.font = '600 11px "Noto Naskh Arabic", "Segoe UI", Tahoma, system-ui, sans-serif';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const text = "الهدف";
  const boxW = ctx.measureText(text).width + 16;
  const boxY = sy - radius - 22;
  ctx.fillStyle = "rgba(9,15,22,0.66)";
  ctx.beginPath();
  ctx.roundRect(sx - boxW / 2, boxY, boxW, 18, 9);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.96)";
  ctx.fillText(text, sx, boxY + 9.5);
  ctx.restore();
}
let minimapInsetTop = 0;
let minimapSpot = null;
function setMinimapSpot(spot) {
  minimapSpot = spot;
}
function setMinimapInsetTop(value) {
  minimapInsetTop = value;
}
function drawMinimap(ctx, w2, h, f2, goal, nextCrate, now, mapRange = 320) {
  const R2 = 30;
  const mx = minimapSpot ? minimapSpot.x * w2 : w2 / 2;
  const my = minimapSpot ? minimapSpot.y * h : 46 + minimapInsetTop;
  const range = mapRange;
  const mpp = range / R2;
  const here = toMetres(f2.lat, f2.lon);
  const there = toMetres(goal.lat, goal.lon);
  const dx = (there.x - here.x) / mpp;
  const dy = (there.y - here.y) / mpp;
  const gap = Math.hypot(there.x - here.x, there.y - here.y);
  ctx.save();
  ctx.beginPath();
  ctx.arc(mx, my, R2, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(9,15,22,0.62)";
  ctx.fill();
  ctx.save();
  ctx.clip();
  const wash = ctx.createRadialGradient(mx, my, 2, mx, my, R2);
  wash.addColorStop(0, "rgba(96,140,72,0.55)");
  wash.addColorStop(1, "rgba(52,86,52,0.18)");
  ctx.fillStyle = wash;
  ctx.fillRect(mx - R2, my - R2, R2 * 2, R2 * 2);
  const reach = Math.hypot(dx, dy);
  const k2 = reach > R2 - 8 ? (R2 - 8) / reach : 1;
  ctx.beginPath();
  ctx.moveTo(mx, my);
  ctx.lineTo(mx + dx * k2, my - dy * k2);
  ctx.setLineDash([3, 3]);
  ctx.strokeStyle = "rgba(143,208,189,0.7)";
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.setLineDash([]);
  if (nextCrate) {
    const crate = toMetres(nextCrate.lat, nextCrate.lon);
    const px = mx + (crate.x - here.x) / mpp;
    const py = my - (crate.y - here.y) / mpp;
    if (Math.hypot(px - mx, py - my) < R2 - 3) {
      ctx.beginPath();
      ctx.arc(px, py, 2.6, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(143,208,189,0.85)";
      ctx.fill();
    }
  }
  const gx = mx + dx * k2;
  const gy = my - dy * k2;
  const pulse = (Math.sin(now / 500) + 1) / 2;
  ctx.beginPath();
  ctx.arc(gx, gy, 4.6 + pulse * 1.6, 0, Math.PI * 2);
  ctx.fillStyle = "#f2fff6";
  ctx.fill();
  ctx.beginPath();
  ctx.arc(gx, gy, 2, 0, Math.PI * 2);
  ctx.fillStyle = "#2d6b4d";
  ctx.fill();
  ctx.translate(mx, my);
  ctx.rotate(f2.heading);
  ctx.beginPath();
  ctx.moveTo(0, -6.5);
  ctx.lineTo(4.6, 5);
  ctx.lineTo(0, 2.6);
  ctx.lineTo(-4.6, 5);
  ctx.closePath();
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  ctx.strokeStyle = "rgba(9,15,22,0.8)";
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.restore();
  ctx.beginPath();
  ctx.arc(mx, my, R2, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(255,255,255,0.45)";
  ctx.lineWidth = 1.4;
  ctx.stroke();
  ctx.font = '600 9px "Noto Naskh Arabic", "Segoe UI", Tahoma, system-ui, sans-serif';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "rgba(255,255,255,0.8)";
  ctx.fillText("ش", mx, my - R2 + 7);
  ctx.font = '600 10px "Noto Naskh Arabic", "Segoe UI", Tahoma, system-ui, sans-serif';
  ctx.fillStyle = "rgba(9,15,22,0.66)";
  const label = `${Math.round(gap)} م`;
  const boxW = ctx.measureText(label).width + 12;
  ctx.beginPath();
  ctx.roundRect(mx - boxW / 2, my + R2 - 9, boxW, 16, 8);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.94)";
  ctx.fillText(label, mx, my + R2 - 1);
  ctx.restore();
}
const MAX_FORWARD = 46;
const START_HEADING = 205 * Math.PI / 180;
const GROUND_TOP = 320;
const SKY_TOP = 12e3;
const SPACE_START = 1e5;
const MOON_DISTANCE = 3844e5;
const MOON_APPROACH = 6e7;
const MIN_ZOOM = 16;
const MAX_ZOOM = 18;
function boundsAround(lat, lon, radius = 700) {
  const dLat = radius / 111132;
  const dLon = radius / (111320 * Math.cos(lat * Math.PI / 180));
  return { south: lat - dLat, north: lat + dLat, west: lon - dLon, east: lon + dLon };
}
boundsAround(START.lat, START.lon);
function createFlight(anchor = START) {
  return {
    lat: anchor.lat,
    lon: anchor.lon,
    heading: START_HEADING,
    speed: 0,
    vx: 0,
    vy: 0,
    bank: 0,
    zoom: 17,
    distance: 0,
    altitude: 0,
    trail: [],
    lastTrailAt: 0,
    clock: 0,
    bounds: boundsAround(anchor.lat, anchor.lon)
  };
}
function stepFlight(f2, input, dt) {
  const ax = Math.max(-1, Math.min(1, input.turn));
  const ay = Math.max(-1, Math.min(1, input.throttle));
  const ease2 = Math.min(1, dt * 2.6);
  f2.vx += (ax * MAX_FORWARD - f2.vx) * ease2;
  f2.vy += (ay * MAX_FORWARD - f2.vy) * ease2;
  f2.speed = Math.hypot(f2.vx, f2.vy);
  const targetBank = -ax * 0.4;
  f2.bank += (targetBank - f2.bank) * Math.min(1, dt * 5);
  if (Math.hypot(ax, ay) > 0.08 && f2.speed > 0.5) {
    const target = Math.atan2(f2.vx, f2.vy);
    const diff = (target - f2.heading + Math.PI * 3) % (Math.PI * 2) - Math.PI;
    f2.heading = (f2.heading + diff * Math.min(1, dt * 7) + Math.PI * 2) % (Math.PI * 2);
  }
  const vx = f2.vx;
  const vy = f2.vy;
  f2.lat += vy * dt / 111320;
  f2.lon += vx * dt / (111320 * Math.cos(f2.lat * Math.PI / 180));
  f2.lat = Math.max(f2.bounds.south, Math.min(f2.bounds.north, f2.lat));
  f2.lon = Math.max(f2.bounds.west, Math.min(f2.bounds.east, f2.lon));
  if (input.climb > 0) {
    const alt = f2.altitude;
    let rate;
    if (alt < 40) rate = 12;
    else if (alt < MOON_DISTANCE - MOON_APPROACH) rate = Math.max(30, alt * 0.85);
    else rate = 5e6;
    f2.altitude = Math.min(MOON_DISTANCE, alt + rate * dt * input.climb);
  } else if (input.climb < 0 && f2.altitude > 0) {
    const alt = f2.altitude;
    let rate;
    if (alt <= 40) rate = 12;
    else if (alt < MOON_DISTANCE - MOON_APPROACH) rate = Math.max(30, alt * 0.7);
    else rate = 5e6;
    f2.altitude = Math.max(0, alt + rate * dt * input.climb);
  }
  f2.distance += f2.speed * dt;
  f2.clock += dt;
  if (f2.clock - f2.lastTrailAt > 0.6) {
    f2.lastTrailAt = f2.clock;
    f2.trail.push({ lat: f2.lat, lon: f2.lon });
    if (f2.trail.length > 280) f2.trail.shift();
  }
}
function roundedRect(ctx, x2, y2, w2, h, r2) {
  const radius = Math.min(r2, w2 / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x2 + radius, y2);
  ctx.lineTo(x2 + w2 - radius, y2);
  ctx.quadraticCurveTo(x2 + w2, y2, x2 + w2, y2 + radius);
  ctx.lineTo(x2 + w2, y2 + h - radius);
  ctx.quadraticCurveTo(x2 + w2, y2 + h, x2 + w2 - radius, y2 + h);
  ctx.lineTo(x2 + radius, y2 + h);
  ctx.quadraticCurveTo(x2, y2 + h, x2, y2 + h - radius);
  ctx.lineTo(x2, y2 + radius);
  ctx.quadraticCurveTo(x2, y2, x2 + radius, y2);
  ctx.closePath();
}
const DRONE_DRAW = 134;
function drawShadow(ctx, cx, cy, bank) {
  ctx.save();
  ctx.translate(cx + 7 + Math.sin(bank) * 6, cy + 9);
  const shadow = ctx.createRadialGradient(0, 0, 3, 0, 0, 26);
  shadow.addColorStop(0, "rgba(0,0,0,0.5)");
  shadow.addColorStop(0.5, "rgba(0,0,0,0.24)");
  shadow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = shadow;
  ctx.beginPath();
  ctx.ellipse(0, 0, 26, 18, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(225,238,252,0.10)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(0, 0, 18, 12, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}
function drawSpeedStreaks(ctx, speed, now) {
  if (speed < 60) return;
  const strength = Math.min(1, (speed - 60) / 35);
  for (let lane = 0; lane < 7; lane += 1) {
    const offset2 = (lane - 3) * 13;
    const length = 46 + strength * 90 + Math.sin(now / 110 + lane) * 7;
    ctx.strokeStyle = `rgba(236,246,255,${0.04 + strength * 0.1})`;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(offset2 * 0.85, 66);
    ctx.lineTo(offset2, 66 + length);
    ctx.stroke();
  }
}
function drawDrone(ctx, cx, cy, heading, bank, now, speed) {
  drawShadow(ctx, cx, cy, bank);
  const squash = Math.max(0.62, Math.abs(Math.cos(bank)));
  const scale = DRONE_DRAW / SPRITE_SIZE;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(heading);
  ctx.scale(scale * squash, scale);
  drawSpeedStreaks(ctx, speed, now);
  drawDroneUnit(ctx, "own", now);
  ctx.restore();
}
let hudInsetTop = 0;
function setHudInsetTop(value) {
  hudInsetTop = value;
}
function drawCompass(ctx, w2, heading) {
  const radius = 22;
  const cx = w2 - radius - 12;
  const cy = radius + 12 + hudInsetTop;
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(9,15,22,0.55)";
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.28)";
  ctx.lineWidth = 1;
  ctx.stroke();
  for (let tick = 0; tick < 8; tick += 1) {
    const angle = tick / 8 * Math.PI * 2;
    const inner = tick % 2 === 0 ? radius - 7 : radius - 4;
    ctx.beginPath();
    ctx.moveTo(cx + Math.sin(angle) * inner, cy - Math.cos(angle) * inner);
    ctx.lineTo(cx + Math.sin(angle) * (radius - 2), cy - Math.cos(angle) * (radius - 2));
    ctx.strokeStyle = "rgba(255,255,255,0.45)";
    ctx.lineWidth = 1;
    ctx.stroke();
  }
  ctx.font = '600 9px system-ui, -apple-system, "Segoe UI", Tahoma, sans-serif';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "rgba(255,255,255,0.92)";
  ctx.fillText("ش", cx, cy - radius + 7);
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.sin(heading) * 13, cy - Math.cos(heading) * 13);
  ctx.strokeStyle = "#73a89a";
  ctx.lineWidth = 2.6;
  ctx.lineCap = "round";
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, 2.4, 0, Math.PI * 2);
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  ctx.restore();
}
function drawFlight(ctx, f2, w2, h, now, collected, withDrone = true, goal = null, padRadius = 22, mapRange = 320) {
  const cx = w2 / 2;
  const cy = h * 0.58;
  const camX = worldX(f2.lon, f2.zoom);
  const camY = worldY(f2.lat, f2.zoom);
  const scale = 1 / (156543.03392 * Math.cos(f2.lat * Math.PI / 180) / Math.pow(2, f2.zoom));
  drawGround(ctx, f2, w2, h, scale);
  ctx.fillStyle = "rgba(255,244,214,0.05)";
  ctx.fillRect(0, 0, w2, h);
  const vignette = ctx.createRadialGradient(cx, cy, Math.min(w2, h) * 0.22, cx, cy, Math.max(w2, h) * 0.72);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(0,0,0,0.22)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, w2, h);
  drawTrees(ctx, f2, w2, h, scale, now);
  const onTheGround = withDrone && f2.altitude < GROUND_TOP;
  if (goal && onTheGround) drawGoal(ctx, f2, w2, h, scale, now, goal, padRadius);
  if (f2.trail.length > 1) {
    ctx.save();
    ctx.strokeStyle = "rgba(115,168,154,0.7)";
    ctx.lineWidth = 2;
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.beginPath();
    let drawing = false;
    for (const point of f2.trail) {
      const sx = worldX(point.lon, f2.zoom) - camX + cx;
      const sy = worldY(point.lat, f2.zoom) - camY + cy;
      if (sx < -80 || sx > w2 + 80 || sy < -80 || sy > h + 80) {
        drawing = false;
        continue;
      }
      if (!drawing) {
        ctx.moveTo(sx, sy);
        drawing = true;
      } else {
        ctx.lineTo(sx, sy);
      }
    }
    ctx.stroke();
    ctx.restore();
  }
  const pulse = 0.5 + 0.5 * Math.sin(now / 260);
  for (let index = collected; index < CRATES.length; index += 1) {
    const crate = CRATES[index];
    const sx = worldX(crate.lon, f2.zoom) - camX + cx;
    const sy = worldY(crate.lat, f2.zoom) - camY + cy;
    const target = index === collected;
    const radius = target ? 13 : 7;
    if (sx < -30 || sx > w2 + 30 || sy < -30 || sy > h + 30) continue;
    ctx.save();
    if (target) {
      ctx.beginPath();
      ctx.arc(sx, sy, radius + 8 + pulse * 7, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(115,168,154,${0.45 - pulse * 0.25})`;
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    const glow = ctx.createRadialGradient(sx, sy, 1, sx, sy, radius + 12);
    glow.addColorStop(0, "rgba(115,168,154,0.55)");
    glow.addColorStop(1, "rgba(115,168,154,0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(sx, sy, radius + 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = target ? "#8fd0bd" : "rgba(143,208,189,0.6)";
    ctx.strokeStyle = "rgba(255,255,255,0.9)";
    ctx.lineWidth = 1.2;
    const size = target ? 9 : 6;
    roundedRect(ctx, sx - size, sy - size, size * 2, size * 2, 2.5);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(sx - size, sy);
    ctx.lineTo(sx + size, sy);
    ctx.moveTo(sx, sy - size);
    ctx.lineTo(sx, sy + size);
    ctx.strokeStyle = "rgba(10,30,26,0.65)";
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.restore();
  }
  const next = CRATES[collected];
  if (next) {
    const sx = worldX(next.lon, f2.zoom) - camX + cx;
    const sy = worldY(next.lat, f2.zoom) - camY + cy;
    if (sx < 12 || sx > w2 - 12 || sy < 12 || sy > h - 12) {
      const angle = Math.atan2(sy - cy, sx - cx);
      const margin = 22;
      const ax = Math.min(w2 - margin, Math.max(margin, sx));
      const ay = Math.min(h - margin, Math.max(margin, sy));
      ctx.save();
      ctx.translate(ax, ay);
      ctx.rotate(angle);
      ctx.beginPath();
      ctx.moveTo(9, 0);
      ctx.lineTo(-6, 6);
      ctx.lineTo(-6, -6);
      ctx.closePath();
      ctx.fillStyle = "rgba(143,208,189,0.9)";
      ctx.fill();
      ctx.restore();
    }
  }
  if (withDrone) {
    drawDrone(ctx, cx, cy, f2.heading, f2.bank, now, f2.speed);
    drawCompass(ctx, w2, f2.heading);
    if (goal && onTheGround) drawMinimap(ctx, w2, h, f2, goal, next, now, mapRange);
  }
}
const STARS = (() => {
  const list = [];
  let seed = 20261218;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
  for (let i = 0; i < 260; i += 1) {
    list.push({ x: rand(), y: rand(), r: 0.5 + rand() * 1.3, a: 0.3 + rand() * 0.7 });
  }
  return list;
})();
function seeded(seed) {
  let value = seed;
  return () => {
    value = (value * 1664525 + 1013904223) % 4294967296;
    return value / 4294967296;
  };
}
function skyColour(day, night, t2) {
  const k2 = Math.max(0, Math.min(1, t2));
  const c = day.map((v2, i) => Math.round(v2 + (night[i] - v2) * k2));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
}
function drawStars(ctx, w2, h, alpha, now) {
  if (alpha <= 0.01) return;
  ctx.fillStyle = "#ffffff";
  for (const star of STARS) {
    const twinkle = 0.72 + 0.28 * Math.sin(now / 850 + star.x * 47);
    ctx.globalAlpha = alpha * star.a * twinkle;
    ctx.beginPath();
    ctx.arc(star.x * w2, star.y * h, star.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}
function drawEarth(ctx, x2, y2, r2) {
  if (r2 < 0.6) return;
  const glow = ctx.createRadialGradient(x2, y2, r2 * 0.9, x2, y2, r2 * 1.25);
  glow.addColorStop(0, "rgba(120,190,255,0.35)");
  glow.addColorStop(1, "rgba(120,190,255,0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(x2, y2, r2 * 1.25, 0, Math.PI * 2);
  ctx.fill();
  const body = ctx.createRadialGradient(x2 - r2 * 0.3, y2 - r2 * 0.35, r2 * 0.12, x2, y2, r2 * 1.02);
  body.addColorStop(0, "#8fc2ea");
  body.addColorStop(0.5, "#2f74ad");
  body.addColorStop(1, "#0b2b4a");
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.arc(x2, y2, r2, 0, Math.PI * 2);
  ctx.fill();
  if (r2 > 5) {
    const rand = seeded(4242);
    ctx.save();
    ctx.beginPath();
    ctx.arc(x2, y2, r2, 0, Math.PI * 2);
    ctx.clip();
    for (let i = 0; i < 9; i += 1) {
      const ang = rand() * Math.PI * 2;
      const dist = Math.sqrt(rand()) * r2 * 0.85;
      const size = r2 * (0.12 + rand() * 0.26);
      ctx.fillStyle = "rgba(86,132,86,0.75)";
      ctx.beginPath();
      ctx.ellipse(x2 + Math.cos(ang) * dist, y2 + Math.sin(ang) * dist, size, size * 0.7, rand() * Math.PI, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = "rgba(255,255,255,0.5)";
    ctx.lineWidth = Math.max(0.8, r2 * 0.02);
    for (let i = 0; i < 6; i += 1) {
      const yy = y2 - r2 + rand() * r2 * 2;
      ctx.beginPath();
      ctx.moveTo(x2 - r2, yy);
      ctx.bezierCurveTo(x2 - r2 * 0.3, yy - r2 * 0.18, x2 + r2 * 0.3, yy + r2 * 0.18, x2 + r2, yy);
      ctx.stroke();
    }
    ctx.restore();
  }
  ctx.strokeStyle = "rgba(150,205,255,0.45)";
  ctx.lineWidth = Math.max(0.7, r2 * 0.02);
  ctx.beginPath();
  ctx.arc(x2, y2, r2, 0, Math.PI * 2);
  ctx.stroke();
}
function drawMoon(ctx, x2, y2, r2) {
  if (r2 < 0.6) return;
  const body = ctx.createRadialGradient(x2 - r2 * 0.35, y2 - r2 * 0.4, r2 * 0.08, x2, y2, r2 * 1.02);
  body.addColorStop(0, "#f2f0ec");
  body.addColorStop(0.6, "#c3c0ba");
  body.addColorStop(1, "#8d8a84");
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.arc(x2, y2, r2, 0, Math.PI * 2);
  ctx.fill();
  const rand = seeded(99);
  const craters = Math.max(8, Math.min(90, Math.round(r2 / 5)));
  ctx.save();
  ctx.beginPath();
  ctx.arc(x2, y2, r2, 0, Math.PI * 2);
  ctx.clip();
  for (let i = 0; i < craters; i += 1) {
    const ang = rand() * Math.PI * 2;
    const dist = Math.sqrt(rand()) * r2 * 0.92;
    const size = Math.max(0.8, r2 * (0.02 + rand() * 0.09));
    const px = x2 + Math.cos(ang) * dist;
    const py = y2 + Math.sin(ang) * dist;
    ctx.fillStyle = "rgba(122,119,113,0.5)";
    ctx.beginPath();
    ctx.arc(px, py, size, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.22)";
    ctx.lineWidth = Math.max(0.5, size * 0.16);
    ctx.beginPath();
    ctx.arc(px, py, size * 0.92, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}
function drawMoonSurface(ctx, w2, h, now) {
  const horizon = h * 0.38;
  ctx.fillStyle = "#05070c";
  ctx.fillRect(0, 0, w2, horizon);
  const ground = ctx.createLinearGradient(0, horizon, 0, h);
  ground.addColorStop(0, "#b8b5ae");
  ground.addColorStop(1, "#6f6d68");
  ctx.fillStyle = ground;
  ctx.fillRect(0, horizon, w2, h - horizon);
  const rand = seeded(2026);
  for (let i = 0; i < 120; i += 1) {
    const px = rand() * w2;
    const py = horizon + rand() * (h - horizon);
    const depth = (py - horizon) / Math.max(1, h - horizon);
    const size = 2 + depth * 26 * rand();
    ctx.fillStyle = "rgba(90,88,83,0.55)";
    ctx.beginPath();
    ctx.ellipse(px, py, size, size * 0.55, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.25)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(px, py, size, size * 0.55, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  const sun = ctx.createRadialGradient(w2 * 0.82, horizon * 0.35, 2, w2 * 0.82, horizon * 0.35, h * 0.5);
  sun.addColorStop(0, "rgba(255,255,255,0.5)");
  sun.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = sun;
  ctx.fillRect(0, 0, w2, horizon);
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(w2 * 0.82, horizon * 0.35, 3, 0, Math.PI * 2);
  ctx.fill();
  drawStars(ctx, w2, h, 0.9, now);
}
function drawAscent(ctx, f2, w2, h, now) {
  const cx = w2 / 2;
  const cy = h * 0.58;
  const altitude = f2.altitude;
  if (altitude >= MOON_DISTANCE) {
    drawMoonSurface(ctx, w2, h, now);
    ctx.save();
    ctx.translate(cx, cy + h * 0.08);
    ctx.scale(0.62, 0.62);
    ctx.translate(-cx, -(cy + h * 0.08));
    drawDrone(ctx, cx, cy + h * 0.08, f2.heading, 0, now, 0);
    ctx.restore();
    return;
  }
  const dark = Math.min(1, Math.pow(Math.max(0, altitude - GROUND_TOP) / (SPACE_START * 1.4), 0.45));
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, skyColour([96, 146, 196], [2, 3, 8], dark));
  sky.addColorStop(1, skyColour([158, 194, 224], [0, 0, 2], dark));
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w2, h);
  drawStars(ctx, w2, h, Math.min(1, Math.max(0, (altitude - 2e3) / 18e3)), now);
  const discAlpha = altitude < SKY_TOP ? Math.max(0, Math.min(1, (SKY_TOP - altitude) / (SKY_TOP - 5e3))) : 0;
  const radius = altitude < SKY_TOP ? h * 0.55 / (1 + (altitude - GROUND_TOP) / 2600) : h * 0.55 / (1 + (SKY_TOP - GROUND_TOP) / 2600) * Math.pow(altitude / SKY_TOP, -0.22);
  if (discAlpha > 0.01) {
    const scale = 1 / (1 + (altitude - GROUND_TOP) / 1400);
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.clip();
    ctx.globalAlpha = discAlpha;
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);
    ctx.translate(-cx, -cy);
    drawFlight(ctx, f2, w2, h, now, 0, false);
    ctx.restore();
    ctx.globalAlpha = 1;
    ctx.strokeStyle = "rgba(140,200,255,0.35)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.stroke();
  }
  if (discAlpha < 0.99) {
    const drop = h * 0.2 * Math.max(0, Math.min(1, (altitude - SKY_TOP) / 8e3));
    ctx.globalAlpha = 1 - discAlpha;
    drawEarth(ctx, cx, cy + drop, Math.max(radius, h * 0.035));
    ctx.globalAlpha = 1;
  }
  const remaining = MOON_DISTANCE - altitude;
  if (remaining < 2e8) {
    const near = 1 - remaining / 2e8;
    const moonRadius = h * 0.02 + h * 0.95 * near * near;
    drawMoon(ctx, cx, cy - h * 0.16, moonRadius);
  }
  const shrink = 0.62 + 0.38 * Math.max(0, Math.min(1, (GROUND_TOP + 600 - altitude) / 600));
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(shrink, shrink);
  ctx.translate(-cx, -cy);
  drawDrone(ctx, cx, cy, f2.heading, f2.bank, now, f2.speed);
  ctx.restore();
}
const LEVELS = [
  {
    n: 1,
    goal: 800,
    pad: 24,
    ammo: 6,
    crates: 3,
    flockCap: 1,
    flockEvery: [6, 9],
    bigAfter: 26,
    bigEvery: [26, 36],
    enemies: 1,
    heavy: 0,
    bonus: 100,
    reward: "٨ طلقات في المرحلة الجاية · +١٠٠ نقطة"
  },
  {
    n: 2,
    goal: 1500,
    pad: 22,
    ammo: 8,
    crates: 4,
    flockCap: 2,
    flockEvery: [5, 8],
    bigAfter: 21,
    bigEvery: [22, 32],
    enemies: 2,
    heavy: 0,
    bonus: 150,
    reward: "١٠ طلقات في المرحلة الجاية · +١٥٠ نقطة"
  },
  {
    n: 3,
    goal: 2400,
    pad: 21,
    ammo: 10,
    crates: 4,
    flockCap: 2,
    flockEvery: [4, 7],
    bigAfter: 17,
    bigEvery: [19, 28],
    enemies: 2,
    heavy: 0,
    bonus: 200,
    reward: "١٢ طلقة في المرحلة الجاية · +٢٠٠ نقطة"
  },
  {
    n: 4,
    goal: 3500,
    pad: 19,
    ammo: 12,
    crates: 5,
    flockCap: 3,
    flockEvery: [3.5, 6],
    bigAfter: 13,
    bigEvery: [16, 24],
    enemies: 3,
    heavy: 1,
    bonus: 250,
    reward: "١٤ طلقة في المرحلة الجاية · +٢٥٠ نقطة"
  },
  {
    n: 5,
    goal: 4800,
    pad: 18,
    ammo: 14,
    crates: 5,
    flockCap: 3,
    flockEvery: [3, 5],
    bigAfter: 10,
    bigEvery: [14, 20],
    enemies: 4,
    heavy: 2,
    bonus: 300,
    reward: "١٨ طلقة في المرحلة الجاية · +٣٠٠ نقطة"
  },
  {
    n: 6,
    goal: 6300,
    pad: 16,
    ammo: 18,
    crates: 6,
    flockCap: 4,
    flockEvery: [2.4, 4],
    bigAfter: 6,
    bigEvery: [12, 18],
    enemies: 5,
    heavy: 2,
    bonus: 500,
    reward: "خلصت الست مراحل · كل الطلقات مفتوحة"
  }
];
const LAST_LEVEL = LEVELS.length - 1;
function levelAt(index) {
  return LEVELS[Math.max(0, Math.min(LAST_LEVEL, index))];
}
const ENEMY_POINTS = 150;
const HEAVY_POINTS = 250;
const HEAVY_AMMO = 6;
const HEAVY_HITS = 3;
const ENEMY_AMMO = 4;
const ENEMY_DAMAGE = 10;
const ENEMY_BOLT_DAMAGE = 6;
const HEAVY_BOLT_DAMAGE = 9;
const HEAVY_RAM_DAMAGE = 15;
const ENEMY_HITS = 2;
const ENEMY_BOLT_SPEED = 64;
const BOLT_LIFE = 4.5;
const BOLT_HIT_RADIUS = 5.5;
const BOLT_HIT_HEIGHT = 4;
const SHOOT_RANGE = 155;
const SHOOT_MIN = 48;
const FIRE_EVERY = 2.1;
const FLASH_TIME = 0.16;
const RAM_RADIUS = 13;
const RAM_HEIGHT = 16;
const CHASE_SPEED = 24;
const RAM_SPEED = 31;
const AIM_SPEED = 8;
const HEAVY_FIRE_EVERY = 1.35;
const HEAVY_SHOOT_RANGE = 185;
const HEAVY_CHASE_SPEED = 27;
const HEAVY_RAM_SPEED = 34;
const HEAVY_SIZE = 64;
function clamp$2(v2, lo, hi2) {
  return Math.max(lo, Math.min(hi2, v2));
}
function turnTowards$1(from, to, rate, dt) {
  let diff = to - from;
  while (diff > Math.PI) diff -= Math.PI * 2;
  while (diff < -Math.PI) diff += Math.PI * 2;
  const turn = clamp$2(diff, -rate * dt, rate * dt);
  return { heading: from + turn, turn };
}
function bearingBetween(fromLat, fromLon, toLat, toLon) {
  return Math.atan2(
    (toLon - fromLon) * 111320 * Math.cos(toLat * Math.PI / 180),
    (toLat - fromLat) * 111132
  );
}
function spawnEnemy(drone, droneAltitude, bearing, now, heavy = false) {
  const away = 340 + Math.random() * 160;
  const lat = drone.lat + Math.cos(bearing) * away / 111132;
  const lon = drone.lon + Math.sin(bearing) * away / (111320 * Math.cos(drone.lat * Math.PI / 180));
  return {
    lat,
    lon,
    altitude: Math.max(14, droneAltitude + 8),
    heading: bearing + Math.PI,
    speed: heavy ? HEAVY_CHASE_SPEED : CHASE_SPEED,
    baseSpeed: heavy ? HEAVY_CHASE_SPEED : CHASE_SPEED,
    size: heavy ? HEAVY_SIZE : 46,
    hits: 0,
    life: 90,
    phase: now * 1e-3,
    bob: Math.random() * Math.PI * 2,
    bank: 0,
    mode: "chase",
    modeTimer: 0,
    hitCooldown: 0,
    fireCooldown: 1.1 + Math.random() * 1.2,
    flash: 0,
    heavy
  };
}
function projectEnemy(enemy, camera) {
  return {
    x: worldX(enemy.lon, camera.zoom) - worldX(camera.lon, camera.zoom) + camera.width / 2,
    y: worldY(enemy.lat, camera.zoom) - worldY(camera.lat, camera.zoom) + camera.height * 0.58 - enemy.altitude * 0.9
  };
}
function projectBolt(bolt, camera) {
  return {
    x: worldX(bolt.lon, camera.zoom) - worldX(camera.lon, camera.zoom) + camera.width / 2,
    y: worldY(bolt.lat, camera.zoom) - worldY(camera.lat, camera.zoom) + camera.height * 0.58 - bolt.altitude * 0.9
  };
}
function nearestEnemy(enemies, camera, fromX, fromY) {
  let best = null;
  let bestGap = Infinity;
  for (const enemy of enemies) {
    const at = projectEnemy(enemy, camera);
    const gap = Math.hypot(at.x - fromX, at.y - fromY);
    if (gap < bestGap) {
      bestGap = gap;
      best = at;
    }
  }
  return best;
}
function stepEnemies(enemies, bolts, enemyBolts, sparks, explosions, drone, droneAltitude, camera, dt, now) {
  const result = { hits: 0, boltHits: 0, ramDamage: 0, boltDamage: 0, fired: 0, shot: [], scored: 0 };
  for (const enemy of enemies) {
    enemy.life -= dt;
    enemy.bob += dt * 1.9;
    enemy.hitCooldown = Math.max(0, enemy.hitCooldown - dt);
    enemy.fireCooldown = Math.max(0, enemy.fireCooldown - dt);
    enemy.flash = Math.max(0, enemy.flash - dt);
    const gap = distanceMeters(drone, enemy);
    const towardDrone = bearingBetween(enemy.lat, enemy.lon, drone.lat, drone.lon);
    const shootRange = enemy.heavy ? HEAVY_SHOOT_RANGE : SHOOT_RANGE;
    enemy.modeTimer -= dt;
    if (enemy.mode === "ram") {
      if (enemy.modeTimer <= 0 || gap > 80) {
        enemy.mode = "break";
        enemy.modeTimer = 4.5;
      }
    } else if (enemy.mode === "break") {
      if (enemy.modeTimer <= 0) enemy.mode = "chase";
    } else if (gap < SHOOT_MIN) {
      if (enemy.mode !== "ram") {
        enemy.mode = "ram";
        enemy.modeTimer = 5;
      }
    } else if (gap < shootRange) {
      enemy.mode = "aim";
    } else if (enemy.mode === "aim") {
      enemy.mode = "chase";
    }
    let wanted = towardDrone;
    let targetSpeed = enemy.heavy ? HEAVY_CHASE_SPEED : CHASE_SPEED;
    let targetAlt = droneAltitude + 7;
    let rate = 1.3;
    if (enemy.mode === "ram") {
      targetSpeed = enemy.heavy ? HEAVY_RAM_SPEED : RAM_SPEED;
      targetAlt = droneAltitude + 2;
      rate = 2;
    } else if (enemy.mode === "aim") {
      targetSpeed = AIM_SPEED;
      targetAlt = droneAltitude + 7;
      rate = 1.8;
    } else if (enemy.mode === "break") {
      wanted = towardDrone + Math.PI * 0.75;
      targetSpeed = 18;
      targetAlt = droneAltitude + 16;
      rate = 1.6;
    }
    const turned = turnTowards$1(enemy.heading, wanted, rate, dt);
    enemy.heading = turned.heading;
    enemy.bank = enemy.bank + (turned.turn / Math.max(dt, 1e-3) * 0.4 - enemy.bank) * Math.min(1, dt * 5);
    enemy.speed = enemy.speed + (targetSpeed - enemy.speed) * Math.min(1, dt * 1.6);
    enemy.altitude += (targetAlt - enemy.altitude) * Math.min(1, dt * 1.4);
    enemy.phase += dt * 9;
    const step = enemy.speed * dt;
    enemy.lat += Math.cos(enemy.heading) * step / 111132;
    enemy.lon += Math.sin(enemy.heading) * step / (111320 * Math.cos(enemy.lat * Math.PI / 180));
    if (enemy.mode === "aim" && enemy.fireCooldown <= 0 && gap <= shootRange && gap >= SHOOT_MIN) {
      const spread = (Math.random() - 0.5) * 0.1;
      const flight = Math.max(0.4, gap / ENEMY_BOLT_SPEED);
      enemyBolts.push({
        lat: enemy.lat,
        lon: enemy.lon,
        altitude: enemy.altitude,
        // aimed to arrive at the drone's height, so standing still gets you hit
        climb: (droneAltitude - enemy.altitude) / flight,
        heading: bearingBetween(enemy.lat, enemy.lon, drone.lat, drone.lon) + spread,
        speed: ENEMY_BOLT_SPEED,
        life: BOLT_LIFE,
        heavy: enemy.heavy
      });
      enemy.fireCooldown = (enemy.heavy ? HEAVY_FIRE_EVERY : FIRE_EVERY) + Math.random() * 0.4;
      enemy.flash = FLASH_TIME;
      result.fired += 1;
    }
    const after = distanceMeters(drone, enemy);
    if (enemy.hitCooldown <= 0 && after < RAM_RADIUS && Math.abs(enemy.altitude - droneAltitude) < RAM_HEIGHT) {
      result.hits += 1;
      result.ramDamage += enemy.heavy ? HEAVY_RAM_DAMAGE : ENEMY_DAMAGE;
      enemy.hitCooldown = 6;
      enemy.mode = "break";
      enemy.modeTimer = 4.5;
    }
  }
  for (let i = enemyBolts.length - 1; i >= 0; i -= 1) {
    const bolt = enemyBolts[i];
    bolt.life -= dt;
    if (bolt.life <= 0) {
      enemyBolts.splice(i, 1);
      continue;
    }
    const step = bolt.speed * dt;
    bolt.lat += Math.cos(bolt.heading) * step / 111132;
    bolt.lon += Math.sin(bolt.heading) * step / (111320 * Math.cos(bolt.lat * Math.PI / 180));
    bolt.altitude = Math.max(0, bolt.altitude + bolt.climb * dt);
    const onTarget = distanceMeters(drone, bolt) < BOLT_HIT_RADIUS && Math.abs(bolt.altitude - droneAltitude) < BOLT_HIT_HEIGHT;
    if (onTarget) {
      enemyBolts.splice(i, 1);
      result.boltHits += 1;
      result.boltDamage += bolt.heavy ? HEAVY_BOLT_DAMAGE : ENEMY_BOLT_DAMAGE;
    }
  }
  for (let i = bolts.length - 1; i >= 0; i -= 1) {
    const bolt = bolts[i];
    if (bolt.life <= 0) continue;
    for (let k2 = enemies.length - 1; k2 >= 0; k2 -= 1) {
      const enemy = enemies[k2];
      const at = projectEnemy(enemy, camera);
      if (Math.hypot(at.x - bolt.x, at.y - bolt.y) > enemy.size * 0.6 + 12) continue;
      bolts.splice(i, 1);
      enemy.hits += 1;
      for (let s = 0; s < 16; s += 1) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 40 + Math.random() * 200;
        sparks.push({
          x: at.x,
          y: at.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0.5 + Math.random() * 0.5,
          max: 1,
          size: 1.8 + Math.random() * 2.6
        });
      }
      if (enemy.hits >= (enemy.heavy ? HEAVY_HITS : ENEMY_HITS)) {
        explosions.push({ x: at.x, y: at.y, life: 1, max: 1, r: enemy.heavy ? 52 : 34 });
        result.shot.push(enemy);
        result.scored += enemy.heavy ? HEAVY_POINTS : ENEMY_POINTS;
        enemies.splice(k2, 1);
      }
      break;
    }
  }
  return result;
}
const ENEMY_DRAW = 84;
const HEAVY_DRAW = 124;
function drawEnemies(ctx, enemies, camera, now) {
  for (const enemy of enemies) {
    const scale = (enemy.heavy ? HEAVY_DRAW : ENEMY_DRAW) / SPRITE_SIZE;
    const at = projectEnemy(enemy, camera);
    if (at.x < -80 || at.x > camera.width + 80 || at.y < -80 || at.y > camera.height + 80) continue;
    const s = enemy.size;
    const blink = 0.55 + 0.45 * Math.sin(now / 180 + enemy.bob);
    ctx.save();
    ctx.translate(at.x, at.y);
    const halo = ctx.createRadialGradient(0, 0, 3, 0, 0, s * 0.9);
    halo.addColorStop(0, `rgba(255,64,54,${0.14 + blink * 0.12})`);
    halo.addColorStop(1, "rgba(255,64,54,0)");
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(0, 0, s * 0.9, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, 0, s * 0.62, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(255,86,80,${0.3 + blink * 0.28})`;
    ctx.lineWidth = 1.8;
    ctx.setLineDash([5, 5]);
    ctx.stroke();
    ctx.setLineDash([]);
    if (enemy.heavy) {
      ctx.beginPath();
      ctx.arc(0, 0, s * 0.78, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(255,64,52,${0.2 + blink * 0.3})`;
      ctx.lineWidth = 3;
      ctx.setLineDash([10, 7]);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.save();
    ctx.translate(6, 10);
    const shadow = ctx.createRadialGradient(0, 0, 2, 0, 0, 19);
    shadow.addColorStop(0, "rgba(0,0,0,0.3)");
    shadow.addColorStop(0.55, "rgba(0,0,0,0.14)");
    shadow.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = shadow;
    ctx.beginPath();
    ctx.ellipse(0, 0, 19, 13, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    const squash = Math.max(0.68, Math.abs(Math.cos(enemy.bank * 0.5)));
    ctx.save();
    ctx.rotate(enemy.heading);
    ctx.scale(scale * squash, scale);
    drawDroneUnit(ctx, "enemy", now + enemy.bob * 90);
    ctx.restore();
    const eyeX = Math.sin(enemy.heading) * 22 * scale;
    const eyeY = -Math.cos(enemy.heading) * 22 * scale;
    const eye = ctx.createRadialGradient(eyeX, eyeY, 0.4, eyeX, eyeY, 6.5);
    eye.addColorStop(0, `rgba(255,226,220,${0.55 + blink * 0.4})`);
    eye.addColorStop(0.35, `rgba(255,52,44,${0.5 + blink * 0.35})`);
    eye.addColorStop(1, "rgba(255,40,32,0)");
    ctx.fillStyle = eye;
    ctx.beginPath();
    ctx.arc(eyeX, eyeY, 6.5, 0, Math.PI * 2);
    ctx.fill();
    if (enemy.flash > 0) {
      const f2 = Math.min(1, enemy.flash / FLASH_TIME);
      const gunX = Math.sin(enemy.heading) * 26 * scale;
      const gunY = -Math.cos(enemy.heading) * 26 * scale;
      const radius = 6 + 14 * f2;
      const burst = ctx.createRadialGradient(gunX, gunY, 0.5, gunX, gunY, radius);
      burst.addColorStop(0, `rgba(255,250,242,${0.95 * f2})`);
      burst.addColorStop(0.32, `rgba(255,138,104,${0.8 * f2})`);
      burst.addColorStop(1, "rgba(255,60,40,0)");
      ctx.fillStyle = burst;
      ctx.beginPath();
      ctx.arc(gunX, gunY, radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = `rgba(255,214,196,${0.85 * f2})`;
      ctx.lineWidth = 2.6;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(gunX, gunY);
      ctx.lineTo(gunX + Math.sin(enemy.heading) * 20 * f2, gunY - Math.cos(enemy.heading) * 20 * f2);
      ctx.stroke();
    }
    ctx.restore();
  }
}
function drawEnemyBolts(ctx, bolts, camera) {
  for (const bolt of bolts) {
    const at = projectBolt(bolt, camera);
    if (at.x < -40 || at.x > camera.width + 40 || at.y < -40 || at.y > camera.height + 40) continue;
    const dx = Math.sin(bolt.heading);
    const dy = -Math.cos(bolt.heading);
    const tail = bolt.heavy ? 28 : 20;
    const thick = bolt.heavy ? 5.4 : 3.6;
    const glowR = bolt.heavy ? 13 : 9;
    const trail = ctx.createLinearGradient(
      at.x - dx * tail,
      at.y - dy * tail,
      at.x,
      at.y
    );
    trail.addColorStop(0, "rgba(255,52,42,0)");
    trail.addColorStop(0.55, "rgba(255,78,62,0.6)");
    trail.addColorStop(1, "rgba(255,198,182,0.95)");
    ctx.strokeStyle = trail;
    ctx.lineWidth = thick;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(at.x - dx * tail, at.y - dy * tail);
    ctx.lineTo(at.x, at.y);
    ctx.stroke();
    const glow = ctx.createRadialGradient(at.x, at.y, 0.5, at.x, at.y, glowR);
    glow.addColorStop(0, "rgba(255,242,236,0.95)");
    glow.addColorStop(0.35, "rgba(255,84,64,0.7)");
    glow.addColorStop(1, "rgba(255,40,32,0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(at.x, at.y, glowR, 0, Math.PI * 2);
    ctx.fill();
  }
}
class FlightAudio {
  constructor() {
    this.context = null;
    this.master = null;
    this.engineGain = null;
    this.engineFilter = null;
    this.engineOscillators = [];
    this.windGain = null;
    this.windFilter = null;
    this.muted = false;
  }
  start() {
    if (this.context) {
      void this.context.resume();
      return;
    }
    const Ctor = window.AudioContext ?? window.webkitAudioContext;
    if (!Ctor) return;
    const context = new Ctor();
    this.context = context;
    const master = context.createGain();
    master.gain.value = this.muted ? 0 : 0.9;
    master.connect(context.destination);
    this.master = master;
    const filter = context.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 420;
    filter.Q.value = 3;
    const gain = context.createGain();
    gain.gain.value = 0;
    filter.connect(gain);
    gain.connect(master);
    this.engineFilter = filter;
    this.engineGain = gain;
    for (const [type, detune] of [
      ["sawtooth", 0],
      ["square", 7]
    ]) {
      const oscillator = context.createOscillator();
      oscillator.type = type;
      oscillator.frequency.value = 70;
      oscillator.detune.value = detune;
      oscillator.connect(filter);
      oscillator.start();
      this.engineOscillators.push(oscillator);
    }
    const length = Math.floor(context.sampleRate * 2);
    const buffer = context.createBuffer(1, length, context.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i += 1) data[i] = Math.random() * 2 - 1;
    const noise = context.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;
    const windFilter = context.createBiquadFilter();
    windFilter.type = "bandpass";
    windFilter.frequency.value = 700;
    windFilter.Q.value = 0.8;
    const windGain = context.createGain();
    windGain.gain.value = 0;
    noise.connect(windFilter);
    windFilter.connect(windGain);
    windGain.connect(master);
    noise.start();
    this.windFilter = windFilter;
    this.windGain = windGain;
  }
  setSpeed(metresPerSecond) {
    const context = this.context;
    if (!context || !this.engineGain || !this.windGain) return;
    const t2 = Math.min(1, Math.max(0, (metresPerSecond - 8) / 70));
    const now = context.currentTime;
    this.engineGain.gain.setTargetAtTime(0.05 + t2 * 0.07, now, 0.15);
    this.windGain.gain.setTargetAtTime(0.02 + t2 * 0.12, now, 0.2);
    for (const oscillator of this.engineOscillators) {
      oscillator.frequency.setTargetAtTime(58 + t2 * 96, now, 0.2);
    }
    if (this.engineFilter) this.engineFilter.frequency.setTargetAtTime(320 + t2 * 900, now, 0.2);
    if (this.windFilter) this.windFilter.frequency.setTargetAtTime(520 + t2 * 900, now, 0.2);
  }
  idle() {
    var _a, _b;
    const context = this.context;
    if (!context) return;
    const now = context.currentTime;
    (_a = this.engineGain) == null ? void 0 : _a.gain.setTargetAtTime(0, now, 0.1);
    (_b = this.windGain) == null ? void 0 : _b.gain.setTargetAtTime(0, now, 0.1);
  }
  shot() {
    this.blip(1500, 380, 0.11, 0.1);
  }
  // An enemy letting a red bolt go: lower and meaner than his own shot.
  enemyShot() {
    this.blip(700, 240, 0.16, 0.07);
  }
  boom() {
    const context = this.context;
    if (!context || !this.master) return;
    const length = Math.floor(context.sampleRate * 0.32);
    const buffer = context.createBuffer(1, length, context.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i += 1) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 3);
    }
    const source = context.createBufferSource();
    source.buffer = buffer;
    const filter = context.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 900;
    filter.Q.value = 1.1;
    const gain = context.createGain();
    gain.gain.value = 0.42;
    source.connect(filter);
    filter.connect(gain);
    gain.connect(this.master);
    source.start();
  }
  collect() {
    this.blip(760, 1080, 0.16, 0.09);
  }
  crash() {
    const context = this.context;
    if (!context || !this.master) return;
    const length = Math.floor(context.sampleRate * 0.5);
    const buffer = context.createBuffer(1, length, context.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i += 1) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 2.2);
    }
    const source = context.createBufferSource();
    source.buffer = buffer;
    const filter = context.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 1400;
    const gain = context.createGain();
    gain.gain.value = 0.5;
    source.connect(filter);
    filter.connect(gain);
    gain.connect(this.master);
    source.start();
  }
  blip(from, to, duration, level) {
    const context = this.context;
    if (!context || !this.master) return;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const now = context.currentTime;
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(from, now);
    oscillator.frequency.linearRampToValueAtTime(to, now + duration);
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(level, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(1e-4, now + duration);
    oscillator.connect(gain);
    gain.connect(this.master);
    oscillator.start(now);
    oscillator.stop(now + duration + 0.02);
  }
  setMuted(muted) {
    this.muted = muted;
    if (this.master && this.context) {
      this.master.gain.setTargetAtTime(muted ? 0 : 0.9, this.context.currentTime, 0.05);
    }
  }
  dispose() {
    this.engineOscillators.forEach((oscillator) => {
      try {
        oscillator.stop();
      } catch {
      }
    });
    this.engineOscillators = [];
    if (this.context) void this.context.close();
    this.context = null;
  }
}
const BUILD_LABEL = "نسخة ٢٠ ديسمبر ١٢:٣٢ ص";
const MOTION_APP_URL = "https://hhaanny2-coder.github.io/drone-game/";
function clamp$1(value, low, high) {
  return Math.min(high, Math.max(low, value));
}
class Motion {
  constructor() {
    this.count = 0;
    this.motionCount = 0;
    this.accel = null;
    this.beta = null;
    this.gamma = null;
    this.lastAt = 0;
    this.armedAt = 0;
    this.started = false;
    this.subs = /* @__PURE__ */ new Set();
    this.onMotion = (event) => {
      this.motionCount += 1;
      const a = event.accelerationIncludingGravity;
      if (a && (typeof a.x === "number" || typeof a.y === "number" || typeof a.z === "number")) {
        this.accel = { x: a.x ?? 0, y: a.y ?? 0, z: a.z ?? 0 };
      }
    };
    this.onOrientation = (event) => {
      const beta = typeof event.beta === "number" && Number.isFinite(event.beta) ? event.beta : null;
      const gamma = typeof event.gamma === "number" && Number.isFinite(event.gamma) ? event.gamma : null;
      if (beta === null && gamma === null) return;
      const sample = {
        beta: clamp$1(beta ?? 0, -180, 180),
        gamma: clamp$1(gamma ?? 0, -90, 90),
        at: Date.now(),
        absolute: event.absolute === true || event.type === "deviceorientationabsolute"
      };
      this.count += 1;
      this.beta = sample.beta;
      this.gamma = sample.gamma;
      this.lastAt = sample.at;
      this.subs.forEach((fn) => fn(sample));
    };
  }
  env() {
    if (typeof window === "undefined") return "unsupported";
    let framed = false;
    try {
      framed = window.self !== window.top;
    } catch {
      framed = true;
    }
    if (framed) return "iframe";
    if (typeof window.isSecureContext === "boolean" && !window.isSecureContext) return "insecure";
    if (!("DeviceOrientationEvent" in window)) return "unsupported";
    return "ok";
  }
  start() {
    if (this.started || typeof window === "undefined") return;
    this.started = true;
    window.addEventListener("deviceorientationabsolute", this.onOrientation, true);
    window.addEventListener("deviceorientation", this.onOrientation, true);
    window.addEventListener("devicemotion", this.onMotion, true);
  }
  // Called from the tap that starts the round: the gesture iOS needs.
  async requestPermission() {
    const api = window.DeviceOrientationEvent;
    const motionApi = window.DeviceMotionEvent;
    if (motionApi && typeof motionApi.requestPermission === "function") {
      try {
        await motionApi.requestPermission();
      } catch {
      }
    }
    if (!api) return "unsupported";
    if (typeof api.requestPermission !== "function") return "granted";
    try {
      const answer = await api.requestPermission();
      return answer === "granted" ? "granted" : "denied";
    } catch {
      return "denied";
    }
  }
  // Marks the moment the player asked for motion, so a silent sensor can be
  // reported instead of guessed at.
  arm() {
    this.armedAt = Date.now();
  }
  get live() {
    return this.lastAt > 0 && Date.now() - this.lastAt < 1500;
  }
  get movedAt() {
    return this.lastAt;
  }
  subscribe(fn) {
    this.subs.add(fn);
    return () => this.subs.delete(fn);
  }
  reset() {
    this.count = 0;
    this.lastAt = 0;
    this.beta = null;
    this.gamma = null;
    this.armedAt = 0;
  }
}
const motion = new Motion();
const MOTION_TEXT = {
  iframe: {
    title: "الحركة مقفولة جوه صفحة الملف",
    body: "المتصفح بيمنع حساسات الحركة جوه الإطار. افتح التطبيق نفسه من اللينك ده وابدأ المرحلة، وساعتها الميل هيشتغل."
  },
  denied: {
    title: "إذن الحركة مقفول",
    body: "من إعدادات المتصفح لنفس الموقع، اسمح بالحركة (Motion sensors)، وبعدها دوس «جرّب الحركة تاني»."
  },
  unsupported: {
    title: "المتصفح ده مش بيبعت حركة",
    body: "الموبايل أو المتصفح مش بيدّي بيانات ميل. التحكم باللمس شغال عادي."
  },
  insecure: {
    title: "الصفحة مش مؤمّنة",
    body: "حساسات الحركة بتحتاج لينك https. افتح التطبيق من لينكه الرسمي."
  },
  nosignal: {
    title: "مفيش إشارة حركة من الموبايل",
    body: "اللعبة مستنية إشارة من حساس الميل ومفيش حاجة واصلة. اتأكد إن الحركة مش مقفولة من إعدادات المتصفح، وبعدها جرّب تاني. اللمس شغال لحد ما نحلها."
  },
  idle: {
    title: "الحركة لسه ما اشتغلتش",
    body: "ابدأ المرحلة عشان اللعبة تطلب إذن الحركة وتستقبل الميل."
  }
};
const BOLT_SPEED = 1500;
function fireBolt(bolts, fromX, fromY, toX, toY) {
  const dx = toX - fromX;
  const dy = toY - fromY;
  const length = Math.hypot(dx, dy) || 1;
  bolts.push({
    x: fromX,
    y: fromY,
    vx: dx / length * BOLT_SPEED,
    vy: dy / length * BOLT_SPEED,
    life: 1.4
  });
}
function stepSky(bolts, sparks, explosions, dt, w2, h) {
  for (let b = bolts.length - 1; b >= 0; b -= 1) {
    const bolt = bolts[b];
    bolt.x += bolt.vx * dt;
    bolt.y += bolt.vy * dt;
    bolt.life -= dt;
    if (bolt.life <= 0 || bolt.x < -40 || bolt.x > w2 + 40 || bolt.y < -40 || bolt.y > h + 40) {
      bolts.splice(b, 1);
    }
  }
  for (let e = explosions.length - 1; e >= 0; e -= 1) {
    explosions[e].life -= dt;
    if (explosions[e].life <= 0) explosions.splice(e, 1);
  }
  for (let s = sparks.length - 1; s >= 0; s -= 1) {
    const spark = sparks[s];
    spark.x += spark.vx * dt;
    spark.y += spark.vy * dt;
    spark.vy += 220 * dt;
    spark.life -= dt;
    if (spark.life <= 0) sparks.splice(s, 1);
  }
}
function drawSky(ctx, bolts, sparks, explosions, now) {
  ctx.save();
  for (const bolt of bolts) {
    const length = Math.hypot(bolt.vx, bolt.vy) || 1;
    const tailX = bolt.x - bolt.vx / length * 26;
    const tailY = bolt.y - bolt.vy / length * 26;
    ctx.strokeStyle = "rgba(140,255,225,0.9)";
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(bolt.x, bolt.y);
    ctx.lineTo(tailX, tailY);
    ctx.stroke();
    ctx.strokeStyle = "rgba(90,230,200,0.35)";
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(bolt.x, bolt.y);
    ctx.lineTo(tailX, tailY);
    ctx.stroke();
  }
  for (const explosion of explosions) {
    const k2 = 1 - explosion.life / explosion.max;
    const radius = explosion.r * (0.35 + k2 * 0.9);
    const alpha = Math.max(0, 1 - k2);
    const flash = ctx.createRadialGradient(explosion.x, explosion.y, 1, explosion.x, explosion.y, radius);
    flash.addColorStop(0, `rgba(255,245,210,${0.85 * alpha})`);
    flash.addColorStop(0.45, `rgba(255,170,90,${0.5 * alpha})`);
    flash.addColorStop(1, "rgba(255,120,60,0)");
    ctx.fillStyle = flash;
    ctx.beginPath();
    ctx.arc(explosion.x, explosion.y, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = `rgba(255,225,180,${0.7 * alpha})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(explosion.x, explosion.y, radius * 0.85, 0, Math.PI * 2);
    ctx.stroke();
  }
  for (const spark of sparks) {
    const alpha = Math.max(0, spark.life / spark.max);
    ctx.fillStyle = `rgba(255,${Math.round(170 + 60 * alpha)},${Math.round(90 + 60 * alpha)},${alpha})`;
    ctx.beginPath();
    ctx.arc(spark.x, spark.y, spark.size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
const SMALL_BIRD_PHOTO = "data:image/png;base64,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";
const BIG_BIRD_PHOTO = "data:image/png;base64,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";
function load(src, aspect, facing) {
  const image = new Image();
  image.decoding = "async";
  image.src = src;
  return { image, aspect, facing };
}
const small = load(SMALL_BIRD_PHOTO, 293 / 200, -1.353);
const big = load(BIG_BIRD_PHOTO, 232 / 320, 1.279);
function birdSprite(isBig) {
  return isBig ? big : small;
}
function spriteReady(sprite) {
  return sprite.image.complete && sprite.image.naturalWidth > 0;
}
const SMALL_BIRD_POINTS = 75;
const BIG_BIRD_POINTS = 50;
const CATCH_RADIUS = 9;
const CATCH_HEIGHT = 16;
const SMALL_SPEED = [7, 13];
const BIG_SPEED = [22, 26];
const DIVE_RANGE = 360;
const DIVE_SPEED = 30;
const SMALL_HIT_RADIUS = 11;
const SMALL_HIT_HEIGHT = 14;
let flockCounter = 1;
function randomBetween(range) {
  return range[0] + Math.random() * (range[1] - range[0]);
}
function clamp(v2, lo, hi2) {
  return v2 < lo ? lo : v2 > hi2 ? hi2 : v2;
}
function ease(current, target, rate, dt) {
  return current + (target - current) * Math.min(1, dt * rate);
}
function turnTowards(heading, wanted, rate, dt) {
  let delta = wanted - heading;
  while (delta > Math.PI) delta -= Math.PI * 2;
  while (delta < -Math.PI) delta += Math.PI * 2;
  const turn = clamp(delta, -rate * dt, rate * dt);
  return { heading: heading + turn, turn };
}
function offset(anchor, bearing, metres) {
  const dLat = Math.cos(bearing) * metres / 111132;
  const dLon = Math.sin(bearing) * metres / (111320 * Math.cos(anchor.lat * Math.PI / 180));
  return { lat: anchor.lat + dLat, lon: anchor.lon + dLon };
}
function smallBirdAt(spot, heading, now, flock) {
  const base = randomBetween(SMALL_SPEED);
  const gliding = Math.random() < 0.35;
  return {
    lat: spot.lat,
    lon: spot.lon,
    altitude: 12 + Math.random() * 34,
    heading,
    speed: base,
    baseSpeed: base,
    size: 20 + Math.random() * 8,
    big: false,
    born: now,
    life: 34 + Math.random() * 16,
    hits: 0,
    phase: Math.random() * Math.PI * 2,
    bob: Math.random() * Math.PI * 2,
    mode: gliding ? "glide" : "flap",
    modeTimer: gliding ? 0.5 + Math.random() * 1.1 : 0.4 + Math.random() * 0.7,
    bank: 0,
    climb: 0,
    flapAmp: gliding ? 0.1 : 1,
    flapRate: gliding ? 3 : 11,
    flock,
    wander: Math.random() * Math.PI * 2,
    attackTimer: 2 + Math.random() * 3
  };
}
function spawnSmallFlock(drone, now) {
  const flock = flockCounter++;
  const count = 3 + Math.floor(Math.random() * 2);
  const bearing = Math.random() * Math.PI * 2;
  const centre = offset(drone, bearing, 150 + Math.random() * 200);
  const baseHeading = bearing + Math.PI + (Math.random() - 0.5) * 1.2;
  const birds = [];
  for (let i = 0; i < count; i += 1) {
    const spread = 14 + Math.random() * 34;
    const side = Math.random() * Math.PI * 2;
    const spot = offset(centre, side, spread);
    const heading = baseHeading + (Math.random() - 0.5) * 0.7;
    birds.push(smallBirdAt(spot, heading, now, flock));
  }
  return birds;
}
function spawnBigBird(drone, now) {
  const bearing = Math.random() * Math.PI * 2;
  const spot = offset(drone, bearing, 400 + Math.random() * 140);
  const base = randomBetween(BIG_SPEED);
  return {
    lat: spot.lat,
    lon: spot.lon,
    altitude: 20 + Math.random() * 26,
    heading: bearing + Math.PI,
    speed: base,
    baseSpeed: base,
    size: 54 + Math.random() * 12,
    big: true,
    born: now,
    life: 50 + Math.random() * 14,
    hits: 0,
    phase: Math.random() * Math.PI * 2,
    bob: Math.random() * Math.PI * 2,
    mode: "soar",
    modeTimer: 0,
    bank: 0,
    climb: 0,
    flapAmp: 0.35,
    flapRate: 4,
    flock: 0,
    wander: Math.random() * Math.PI * 2,
    attackTimer: 0
  };
}
function project(bird, camera) {
  const cx = camera.width / 2;
  const cy = camera.height * 0.58;
  const x2 = worldX(bird.lon, camera.zoom) - worldX(camera.lon, camera.zoom) + cx;
  const y2 = worldY(bird.lat, camera.zoom) - worldY(camera.lat, camera.zoom) + cy - bird.altitude * 0.9;
  return { x: x2, y: y2 };
}
function flySmall(bird, centroids, drone, droneAltitude, gap, dt, now) {
  if (bird.mode === "dive") {
    bird.modeTimer -= dt;
    const dx = (drone.lon - bird.lon) * 111320 * Math.cos(drone.lat * Math.PI / 180);
    const dy = (drone.lat - bird.lat) * 111132;
    const wanted2 = Math.atan2(dx, dy);
    const turned2 = turnTowards(bird.heading, wanted2, 2.1, dt);
    bird.heading = turned2.heading;
    bird.bank = ease(bird.bank, clamp(turned2.turn / Math.max(dt, 1e-3) * 0.45, -0.7, 0.7), 6, dt);
    bird.speed = ease(bird.speed, DIVE_SPEED, 2.6, dt);
    bird.altitude = clamp(bird.altitude + (droneAltitude - bird.altitude) * Math.min(1, dt * 2.2), 4, 90);
    bird.flapAmp = ease(bird.flapAmp, 0.9, 6, dt);
    bird.flapRate = ease(bird.flapRate, 13, 5, dt);
    bird.phase += dt * bird.flapRate;
    if (bird.modeTimer <= 0) {
      bird.mode = "flap";
      bird.modeTimer = 0.4 + Math.random() * 0.7;
      bird.attackTimer = 9 + Math.random() * 8;
    }
    return;
  }
  bird.attackTimer -= dt;
  if (bird.attackTimer <= 0 && gap < DIVE_RANGE && droneAltitude < 140) {
    bird.mode = "dive";
    bird.modeTimer = 4.2;
    return;
  }
  bird.modeTimer -= dt;
  if (bird.modeTimer <= 0) {
    if (bird.mode === "flap") {
      bird.mode = "glide";
      bird.modeTimer = 0.55 + Math.random() * 1.3;
    } else {
      bird.mode = "flap";
      bird.modeTimer = 0.35 + Math.random() * 0.8;
    }
  }
  const gliding = bird.mode === "glide";
  bird.flapAmp = ease(bird.flapAmp, gliding ? 0.08 : 1, 7, dt);
  bird.flapRate = ease(bird.flapRate, gliding ? 3 : 12, 4, dt);
  const drift = Math.sin(now / 1400 + bird.wander) * 0.5 + Math.sin(now / 520 + bird.bob) * 0.22;
  let wanted = bird.heading + drift * 1.4;
  if (gap < 300) {
    const towardDrone = Math.atan2(
      (drone.lon - bird.lon) * 111320 * Math.cos(drone.lat * Math.PI / 180),
      (drone.lat - bird.lat) * 111132
    );
    wanted = towardDrone + drift * 0.5;
  }
  const group = centroids.get(bird.flock);
  if (group && group.n > 1) {
    const dx = (group.lon / group.n - bird.lon) * 111320 * Math.cos(bird.lat * Math.PI / 180);
    const dy = (group.lat / group.n - bird.lat) * 111132;
    const away = Math.hypot(dx, dy);
    if (away > 45) wanted = Math.atan2(dx, dy);
  }
  const turned = turnTowards(bird.heading, wanted, 0.9, dt);
  bird.heading = turned.heading;
  const targetBank = clamp(turned.turn / Math.max(dt, 1e-3) * 0.5, -0.5, 0.5);
  bird.bank = ease(bird.bank, targetBank, 5, dt);
  const lift = (gliding ? -0.9 : 0.55) + Math.sin(now / 2100 + bird.wander) * 0.7;
  bird.climb = ease(bird.climb, lift, 3, dt);
  bird.altitude = clamp(bird.altitude + bird.climb * dt, 8, 56);
  bird.speed = ease(bird.speed, bird.baseSpeed * (gliding ? 1.12 : 0.92), 2.5, dt);
  bird.phase += dt * bird.flapRate;
}
function flyBig(bird, drone, droneAltitude, gap, dt) {
  const dx = (drone.lon - bird.lon) * 111320 * Math.cos(drone.lat * Math.PI / 180);
  const dy = (drone.lat - bird.lat) * 111132;
  const wanted = Math.atan2(dx, dy);
  const turned = turnTowards(bird.heading, wanted, 2.2, dt);
  bird.heading = turned.heading;
  const targetBank = clamp(turned.turn / Math.max(dt, 1e-3) * 0.5, -0.55, 0.55);
  bird.bank = ease(bird.bank, targetBank, 5, dt);
  bird.altitude += (droneAltitude + 2 - bird.altitude) * Math.min(1, dt * 1.1);
  bird.speed = ease(bird.speed, bird.baseSpeed * (gap < 220 ? 1.14 : 1), 1.4, dt);
  const closing = gap < 150;
  bird.mode = closing ? "stoop" : "soar";
  bird.flapAmp = ease(bird.flapAmp, closing ? 0.08 : 0.75, 4, dt);
  bird.flapRate = ease(bird.flapRate, closing ? 2 : 9, 4, dt);
  bird.phase += dt * bird.flapRate;
}
function stepBirds(birds, bolts, sparks, explosions, drone, droneAltitude, camera, dt, now) {
  const result = { caught: false, shot: [], scored: 0, hits: 0 };
  const centroids = /* @__PURE__ */ new Map();
  for (const bird of birds) {
    if (bird.big) continue;
    const entry = centroids.get(bird.flock);
    if (entry) {
      entry.lat += bird.lat;
      entry.lon += bird.lon;
      entry.n += 1;
    } else {
      centroids.set(bird.flock, { lat: bird.lat, lon: bird.lon, n: 1 });
    }
  }
  for (const bird of birds) {
    bird.bob += dt * 1.7;
    bird.life -= dt;
    const before = distanceMeters(drone, bird);
    if (bird.big) {
      flyBig(bird, drone, droneAltitude, before, dt);
    } else {
      flySmall(bird, centroids, drone, droneAltitude, before, dt, now);
    }
    const step = bird.speed * dt;
    bird.lat += Math.cos(bird.heading) * step / 111132;
    bird.lon += Math.sin(bird.heading) * step / (111320 * Math.cos(bird.lat * Math.PI / 180));
    const gap = distanceMeters(drone, bird);
    if (bird.big) {
      if (gap < CATCH_RADIUS && Math.abs(bird.altitude - droneAltitude) < CATCH_HEIGHT) {
        result.caught = true;
      }
      if (gap > 760) bird.life = Math.min(bird.life, 3);
    } else {
      if (bird.mode === "dive" && gap < SMALL_HIT_RADIUS && Math.abs(bird.altitude - droneAltitude) < SMALL_HIT_HEIGHT) {
        result.hits += 1;
        bird.mode = "flap";
        bird.modeTimer = 0.5;
        bird.attackTimer = 12 + Math.random() * 8;
        bird.altitude += 14;
        bird.life = Math.min(bird.life, 12);
      }
      if (gap > 520) bird.life = Math.min(bird.life, 3);
    }
  }
  for (let b = birds.length - 1; b >= 0; b -= 1) {
    const bird = birds[b];
    if (bird.life > 0) continue;
    if (bird.big && distanceMeters(drone, bird) > 700) birds.splice(b, 1);
    else if (!bird.big && distanceMeters(drone, bird) > 460) birds.splice(b, 1);
    else if (bird.life < -20) birds.splice(b, 1);
  }
  for (let i = bolts.length - 1; i >= 0; i -= 1) {
    const bolt = bolts[i];
    if (bolt.life <= 0) continue;
    for (let k2 = birds.length - 1; k2 >= 0; k2 -= 1) {
      const bird = birds[k2];
      const at = project(bird, camera);
      const radius = bird.size * (bird.big ? 0.62 : 0.7) + 10;
      if (Math.hypot(at.x - bolt.x, at.y - bolt.y) > radius) continue;
      bolts.splice(i, 1);
      bird.hits += 1;
      const feathers = bird.big ? 18 : 12;
      for (let s = 0; s < feathers; s += 1) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 30 + Math.random() * 190;
        sparks.push({
          x: at.x,
          y: at.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0.5 + Math.random() * 0.5,
          max: 1,
          size: 1.6 + Math.random() * 2.6
        });
      }
      const down = bird.big ? bird.hits >= 2 : true;
      if (down) {
        explosions.push({
          x: at.x,
          y: at.y,
          life: 0.6,
          max: 0.6,
          r: bird.size * 1.5 + 12
        });
        result.scored += bird.big ? BIG_BIRD_POINTS : SMALL_BIRD_POINTS;
        if (!bird.big) result.shot.push(bird);
        birds.splice(k2, 1);
      }
      break;
    }
  }
  return result;
}
function nearestBird(birds, camera, fromX, fromY) {
  let best = null;
  let bestGap = Infinity;
  for (const bird of birds) {
    if (bird.big) continue;
    const at = project(bird, camera);
    if (at.x < 4 || at.x > camera.width - 4 || at.y < 26 || at.y > camera.height - 8) continue;
    const gap = Math.hypot(at.x - fromX, at.y - fromY);
    if (gap < bestGap) {
      bestGap = gap;
      best = at;
    }
  }
  return best;
}
function drawBirds(ctx, birds, camera) {
  const latRad = camera.lat * Math.PI / 180;
  const pxPerMetre = Math.abs(
    worldX(camera.lon + 1 / (111320 * Math.max(0.2, Math.cos(latRad))), camera.zoom) - worldX(camera.lon, camera.zoom)
  );
  ctx.save();
  for (const bird of birds) {
    const at = project(bird, camera);
    if (at.x < -90 || at.x > camera.width + 90 || at.y < -90 || at.y > camera.height + 90) continue;
    const sprite = birdSprite(bird.big);
    if (!spriteReady(sprite)) continue;
    const width = bird.size * (bird.big ? 1.35 : 1.4);
    const height = width * sprite.aspect;
    const turn = (bird.phase / (Math.PI * 2) % 1 + 1) % 1;
    const beat = turn < 0.55 ? Math.cos(turn / 0.55 * Math.PI) : -Math.cos((turn - 0.55) / 0.45 * Math.PI);
    const amp = bird.flapAmp;
    let across = 1 - 0.18 * amp * beat;
    let along = 1 + 0.06 * amp * beat;
    if (bird.big && bird.mode === "stoop") {
      across *= 0.82;
      along *= 1.12;
    } else if (!bird.big && bird.mode === "glide") {
      across *= 1.05;
      along *= 0.98;
    }
    const vx = Math.sin(bird.heading) * bird.speed * pxPerMetre;
    const vy = -Math.cos(bird.heading) * bird.speed * pxPerMetre - bird.climb * 0.9;
    const flight = Math.atan2(vx, -vy);
    const roll = bird.bank * 0.55;
    const bobY = -beat * amp * (bird.big ? 1.7 : 1.1);
    ctx.save();
    ctx.fillStyle = "rgba(0,0,0,0.22)";
    ctx.beginPath();
    ctx.ellipse(at.x + width * 0.1, at.y + width * 0.2, width * 0.16, width * 0.055, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.translate(at.x, at.y + bobY);
    ctx.rotate(flight + sprite.facing + roll);
    ctx.scale(along, across);
    ctx.drawImage(sprite.image, -width / 2, -height / 2, width, height);
    if (bird.big && bird.hits > 0) {
      ctx.strokeStyle = "rgba(255,120,90,0.75)";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(0, 0, width * 0.2, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }
  ctx.restore();
}
const AR_DIGITS = "٠١٢٣٤٥٦٧٨٩";
const ar = (value) => String(value).replace(/[0-9]/g, (digit) => AR_DIGITS.charAt(Number(digit)));
function axis(delta, dead, full) {
  const size = Math.abs(delta);
  if (size <= dead) return 0;
  const amount = Math.min(1, (size - dead) / (full - dead));
  return Math.sign(delta) * amount;
}
function clock(seconds) {
  const whole = Math.max(0, Math.floor(seconds));
  const minutes = Math.floor(whole / 60);
  const rest = whole % 60;
  return `${ar(minutes)}:${ar(rest).padStart(2, "٠")}`;
}
function readAngle() {
  if (typeof screen !== "undefined" && screen.orientation && typeof screen.orientation.angle === "number") {
    return screen.orientation.angle;
  }
  const legacy = window.orientation;
  return typeof legacy === "number" ? (legacy % 360 + 360) % 360 : 0;
}
const PICKUP_RADIUS = 45;
const CRATE_POINTS = 100;
const BIRD_AMMO = 2;
const MARTIN_DAMAGE = 15;
const FALCON_DAMAGE = 50;
const FALCON_COOLDOWN = 4;
const ACTION_LABEL = {
  fire: "ضرب",
  up: "طلوع",
  down: "نزول",
  zoom: "تكبير",
  pause: "وقفة"
};
const ACTIONS = ["fire", "up", "down", "zoom", "pause"];
const DIR_BUTTONS = [
  { key: "fwd", glyph: "▲", label: "قدّام", cls: "drone-dir-fwd" },
  { key: "back", glyph: "▼", label: "ورا", cls: "drone-dir-back" },
  { key: "left", glyph: "◀", label: "شمال", cls: "drone-dir-left" },
  { key: "right", glyph: "▶", label: "يمين", cls: "drone-dir-right" },
  { key: "asc", glyph: "↑", label: "طلوع", cls: "drone-dir-asc" },
  { key: "desc", glyph: "↓", label: "نزول", cls: "drone-dir-desc" }
];
const PAD_KEYS = [
  { key: "tri", glyph: "△", where: "فوق", cls: "drone-face-tri" },
  { key: "cir", glyph: "○", where: "يمين", cls: "drone-face-cir" },
  { key: "x", glyph: "✕", where: "تحت", cls: "drone-face-x" },
  { key: "sq", glyph: "□", where: "شمال", cls: "drone-face-sq" }
];
const DEFAULT_POSITIONS = {
  hud: { x: 1, y: 0 },
  stick: { x: 0.182, y: 0.899 },
  tri: { x: 0.803, y: 0.844 },
  cir: { x: 0.918, y: 0.897 },
  x: { x: 0.803, y: 0.95 },
  sq: { x: 0.689, y: 0.897 },
  map: { x: 0.28, y: 0.0545 },
  asc: { x: 0.145, y: 0.55 },
  fwd: { x: 0.145, y: 0.69 },
  left: { x: 0.05, y: 0.78 },
  right: { x: 0.24, y: 0.78 },
  back: { x: 0.145, y: 0.87 },
  desc: { x: 0.145, y: 0.96 }
};
const LANDSCAPE_POSITIONS = {
  hud: { x: 1, y: 0 },
  stick: { x: 0.105, y: 0.735 },
  tri: { x: 0.855, y: 0.45 },
  cir: { x: 0.945, y: 0.635 },
  x: { x: 0.855, y: 0.82 },
  sq: { x: 0.765, y: 0.635 },
  map: { x: 0.5, y: 0.118 },
  fwd: { x: 0.085, y: 0.5 },
  back: { x: 0.085, y: 0.8 },
  left: { x: 0.03, y: 0.65 },
  right: { x: 0.155, y: 0.65 },
  asc: { x: 0.215, y: 0.5 },
  desc: { x: 0.215, y: 0.8 }
};
const DEFAULT_SETTINGS = {
  stickSens: 1,
  faceSize: 52,
  faceOpacity: 0.74,
  invertClimb: false,
  layout: "pad",
  tiltOn: true,
  tiltSens: 1,
  autoRotate: true,
  autoRotateFlip: false,
  pad: { tri: "up", cir: "zoom", x: "fire", sq: "down" },
  positions: {},
  landscape: {}
};
const SETTINGS_KEY = "drone-settings-v1";
function loadSettings() {
  try {
    const raw = window.localStorage.getItem(SETTINGS_KEY);
    if (raw) {
      const stored = JSON.parse(raw);
      const merged = { ...DEFAULT_SETTINGS, ...stored };
      if (!stored.v2) merged.tiltOn = true;
      return merged;
    }
  } catch {
  }
  return DEFAULT_SETTINGS;
}
function DroneFlight({ fill = false } = {}) {
  const canvasRef = reactExports.useRef(null);
  const contextRef = reactExports.useRef(null);
  const flightRef = reactExports.useRef(createFlight());
  const inputRef = reactExports.useRef({ turn: 0, throttle: 0, climb: 0 });
  const tiltRef = reactExports.useRef({ rawG: 0, rawB: 0, baseG: null, baseB: null, seenAt: 0 });
  const pointerRef = reactExports.useRef(null);
  const pointerAtRef = reactExports.useRef(0);
  const stickRef = reactExports.useRef(null);
  const hintRef = reactExports.useRef(null);
  const [motionHint, setMotionHint] = reactExports.useState(null);
  const [motionCard, setMotionCard] = reactExports.useState(false);
  const [motionTick, setMotionTick] = reactExports.useState(0);
  const hudRef = reactExports.useRef(null);
  const [hudSize, setHudSize] = reactExports.useState({ w: 0, h: 0 });
  const [debugOpen, setDebugOpen] = reactExports.useState(false);
  const [sensorPose, setSensorPose] = reactExports.useState(0);
  const poseRef = reactExports.useRef({ state: 0, candidate: 0, since: 0 });
  const steerRef = reactExports.useRef(0);
  const [confirmRefresh, setConfirmRefresh] = reactExports.useState(false);
  const refreshTimer = reactExports.useRef(0);
  const [stick, setStick] = reactExports.useState({ x: 0, y: 0 });
  const [settings, setSettings] = reactExports.useState(loadSettings);
  const [panel, setPanel] = reactExports.useState(false);
  const [editing, setEditing] = reactExports.useState(false);
  const [landscape, setLandscape] = reactExports.useState(() => window.innerWidth > window.innerHeight);
  const [view, setView] = reactExports.useState(() => ({ w: window.innerWidth, h: window.innerHeight }));
  const [angle, setAngle] = reactExports.useState(readAngle);
  const landscapeRef = reactExports.useRef(landscape);
  const settingsRef = reactExports.useRef(settings);
  const dragRef = reactExports.useRef(null);
  const dirRef = reactExports.useRef({
    fwd: false,
    back: false,
    left: false,
    right: false,
    asc: false,
    desc: false
  });
  const stageRef = reactExports.useRef(null);
  const changeSetting = (patch) => {
    const stamped = { ...patch, v2: true };
    if (patch.layout) {
      dirRef.current = { fwd: false, back: false, left: false, right: false, asc: false, desc: false };
      inputRef.current.turn = 0;
      inputRef.current.throttle = 0;
    }
    setSettings((previous) => {
      const next = { ...previous, ...stamped };
      try {
        window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(next));
      } catch {
      }
      return next;
    });
  };
  const persist = (next) => {
    try {
      window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(next));
    } catch {
    }
  };
  const moveControl = (id2, x2, y2) => {
    setSettings((previous) => {
      const map = landscape ? previous.landscape : previous.positions;
      const key = landscape ? "landscape" : "positions";
      return { ...previous, [key]: { ...map, [id2]: { x: x2, y: y2 } } };
    });
  };
  const startDrag = (id2) => (event) => {
    if (!editing) return;
    event.preventDefault();
    event.stopPropagation();
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
    }
    dragRef.current = { id: id2, pointerId: event.pointerId };
    dragTo(event);
  };
  const dragTo = (event) => {
    const drag = dragRef.current;
    const stage = stageRef.current;
    if (!drag || !stage || drag.pointerId !== event.pointerId) return;
    const box = stage.getBoundingClientRect();
    const x2 = Math.min(1, Math.max(0, (event.clientX - box.left) / box.width));
    const y2 = Math.min(1, Math.max(0, (event.clientY - box.top) / box.height));
    moveControl(drag.id, x2, y2);
  };
  const endDrag = (event) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    dragRef.current = null;
    setSettings((current) => {
      persist(current);
      return current;
    });
  };
  const placeControl = (id2, half, halfY = half) => {
    const map = landscape ? settings.landscape : settings.positions;
    const fallback = landscape ? LANDSCAPE_POSITIONS : DEFAULT_POSITIONS;
    const spot = map[id2] ?? fallback[id2];
    const x2 = `${(spot.x * 100).toFixed(2)}%`;
    const y2 = `${(spot.y * 100).toFixed(2)}%`;
    return {
      left: `clamp(calc(${half}px + env(safe-area-inset-left, 0px)), ${x2}, calc(100% - ${half}px - env(safe-area-inset-right, 0px)))`,
      top: `clamp(calc(${halfY}px + env(safe-area-inset-top, 0px)), ${y2}, calc(100% - ${halfY}px - env(safe-area-inset-bottom, 0px)))`,
      transform: "translate(-50%, -50%)"
    };
  };
  const legacyAngle = (() => {
    const value = window.orientation;
    return typeof value === "number" ? value : null;
  })();
  const mediaLandscape = typeof matchMedia === "function" && matchMedia("(orientation: landscape)").matches;
  const screenLandscape = typeof screen !== "undefined" && screen.width > 0 && screen.height > 0 && screen.width > screen.height;
  const typeLandscape = typeof screen !== "undefined" && !!screen.orientation && String(screen.orientation.type || "").startsWith("landscape");
  const sideways = (() => {
    if (!fill) return 0;
    if (view.w >= view.h) return 0;
    if (screenLandscape || typeLandscape || legacyAngle !== null && Math.abs(legacyAngle) === 90) {
      if (angle === 90 || legacyAngle === 90) return -90;
      if (angle === 270 || angle === -90 || legacyAngle === -90 || legacyAngle === 270) return 90;
      return -90;
    }
    if (sensorPose === 90) return settings.autoRotateFlip ? -90 : 90;
    if (sensorPose === 270) return settings.autoRotateFlip ? 90 : -90;
    return 0;
  })();
  const rotationSource = sideways === 0 ? "—" : sensorPose !== 0 && !screenLandscape && !typeLandscape ? "ميل التليفون" : "النظام";
  steerRef.current = sideways === 90 ? 90 : sideways === -90 ? 270 : 0;
  const sidewaysStyle = sideways === 0 ? {} : {
    position: "fixed",
    top: "50%",
    left: "50%",
    width: `${view.h}px`,
    height: `${view.w}px`,
    transform: `translate(-50%, -50%) rotate(${sideways}deg)`,
    transformOrigin: "center center",
    borderRadius: 0
  };
  const debugRows = (() => {
    const view2 = typeof window !== "undefined" ? window.visualViewport : null;
    const orientation = typeof screen !== "undefined" ? screen.orientation : void 0;
    return [
      ["الشباك", `${window.innerWidth}×${window.innerHeight}`],
      ["الشاشة", typeof screen !== "undefined" ? `${screen.width}×${screen.height}` : "—"],
      ["نوع الدوران", orientation ? String(orientation.type) : "—"],
      ["زاوية الدوران", orientation && typeof orientation.angle === "number" ? `${orientation.angle}°` : "—"],
      ["window.orientation", legacyAngle === null ? "—" : String(legacyAngle)],
      ["visualViewport", view2 ? `${Math.round(view2.width)}×${Math.round(view2.height)}` : "—"],
      ["DPR", String(window.devicePixelRatio || 1)],
      ["media(landscape)", mediaLandscape ? "أيوه" : "لا"],
      ["شاشة عرضية", screenLandscape ? "أيوه" : "لا"],
      ["نوع عرضي", typeLandscape ? "أيوه" : "لا"],
      ["التخطيط", landscape ? "عرض" : "طول"],
      ["ميل فعلي", motion.accel ? `${motion.accel.x.toFixed(1)} / ${motion.accel.y.toFixed(1)}` : "—"],
      ["وضع الحساس", `${sensorPose}°`],
      ["لف تصحيحي", `${sideways}°`],
      ["مصدر اللف", rotationSource],
      ["الحالة", phase]
    ];
  })();
  const goFullscreen = async () => {
    const stage = stageRef.current;
    if (!stage) return;
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
        return;
      }
      await stage.requestFullscreen();
    } catch {
      showNote("ملء الشاشة مش متاح جوه الصفحة دي · ثبّت التطبيق وخش منه");
    }
  };
  const pullRef = reactExports.useRef(null);
  const boltsRef = reactExports.useRef([]);
  const sparksRef = reactExports.useRef([]);
  const explosionsRef = reactExports.useRef([]);
  const killRef = reactExports.useRef(0);
  const tapRef = reactExports.useRef(null);
  const noteTimerRef = reactExports.useRef(null);
  const phaseRef = reactExports.useRef("ready");
  const modeRef = reactExports.useRef("touch");
  const invertRef = reactExports.useRef(false);
  const collectedRef = reactExports.useRef(0);
  const cratesRef = reactExports.useRef(CRATES);
  const goalRef = reactExports.useRef(makeGoal(START, LEVELS[0].goal));
  const levelRef = reactExports.useRef(0);
  const ammoRef = reactExports.useRef(LEVELS[0].ammo);
  const batteryRef = reactExports.useRef(100);
  const falconHitRef = reactExports.useRef(0);
  const birdsRef = reactExports.useRef([]);
  const enemiesRef = reactExports.useRef([]);
  const enemyBoltsRef = reactExports.useRef([]);
  const enemySpawnRef = reactExports.useRef(3);
  const enemyWaveRef = reactExports.useRef(0);
  const heavyWaveRef = reactExports.useRef(0);
  const heavySpawnRef = reactExports.useRef(0);
  const enemyKillsRef = reactExports.useRef(0);
  const birdSpawnRef = reactExports.useRef(1.2);
  const bigSpawnRef = reactExports.useRef(9);
  const birdKillsRef = reactExports.useRef(0);
  const anchorRef = reactExports.useRef(START);
  const scoreRef = reactExports.useRef(0);
  const elapsedRef = reactExports.useRef(0);
  const audioRef = reactExports.useRef(null);
  const [phase, setPhase] = reactExports.useState("ready");
  const [mode, setMode] = reactExports.useState("touch");
  const [invert, setInvert] = reactExports.useState(false);
  const [note, setNote] = reactExports.useState(null);
  const [muted, setMuted] = reactExports.useState(false);
  const [hud, setHud] = reactExports.useState({ speed: 0, distance: 0, target: 0, score: 0, collected: 0, elapsed: 0, altitude: 0, kills: 0, birds: 0, enemies: 0 });
  const [credit] = reactExports.useState(TREE_FIELD_CREDIT);
  const [pull, setPull] = reactExports.useState(0);
  const [level, setLevel] = reactExports.useState(0);
  const [ammo, setAmmo] = reactExports.useState(LEVELS[0].ammo);
  const [battery, setBattery] = reactExports.useState(100);
  const [lostReason, setLostReason] = reactExports.useState("falcon");
  const showNote = (text) => {
    setNote(text);
    if (noteTimerRef.current !== null) window.clearTimeout(noteTimerRef.current);
    noteTimerRef.current = window.setTimeout(() => setNote(null), 7e3);
  };
  reactExports.useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);
  reactExports.useEffect(() => {
    modeRef.current = mode;
  }, [mode]);
  reactExports.useEffect(() => {
    const down = (event) => {
      if (event.key === "ArrowUp" || event.key === "w" || event.key === "W") {
        inputRef.current.climb = 1;
        event.preventDefault();
      } else if (event.key === "ArrowDown" || event.key === "s" || event.key === "S") {
        inputRef.current.climb = -1;
        event.preventDefault();
      }
    };
    const up = (event) => {
      if (["ArrowUp", "ArrowDown", "w", "W", "s", "S"].includes(event.key)) inputRef.current.climb = 0;
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, []);
  reactExports.useEffect(() => {
    landscapeRef.current = landscape;
  }, [landscape]);
  reactExports.useEffect(() => {
    settingsRef.current = settings;
  }, [settings]);
  reactExports.useEffect(() => {
    setMode(settings.tiltOn ? "tilt" : "touch");
  }, [settings.tiltOn]);
  reactExports.useEffect(() => {
    const map = landscape ? settings.landscape : settings.positions;
    setMinimapSpot(map.map ?? (landscape ? LANDSCAPE_POSITIONS : DEFAULT_POSITIONS).map);
  }, [settings.positions, settings.landscape, landscape]);
  reactExports.useEffect(() => {
    const onRotate = () => {
      const stage = stageRef.current;
      const width = stage ? stage.clientWidth : window.innerWidth;
      const height = stage ? stage.clientHeight : window.innerHeight;
      if (width > 0 && height > 0) setLandscape(width > height);
      setAngle(readAngle());
      setView(
        (current) => current.w === window.innerWidth && current.h === window.innerHeight ? current : { w: window.innerWidth, h: window.innerHeight }
      );
    };
    onRotate();
    const observer = typeof ResizeObserver !== "undefined" && stageRef.current ? new ResizeObserver(onRotate) : null;
    if (observer && stageRef.current) observer.observe(stageRef.current);
    window.addEventListener("resize", onRotate);
    window.addEventListener("orientationchange", onRotate);
    const orientation = typeof screen !== "undefined" ? screen.orientation : void 0;
    if (orientation && typeof orientation.addEventListener === "function") {
      orientation.addEventListener("change", onRotate);
    }
    const visual = typeof window !== "undefined" ? window.visualViewport : null;
    if (visual && typeof visual.addEventListener === "function") {
      visual.addEventListener("resize", onRotate);
    }
    return () => {
      if (visual && typeof visual.removeEventListener === "function") {
        visual.removeEventListener("resize", onRotate);
      }
      observer == null ? void 0 : observer.disconnect();
      window.removeEventListener("resize", onRotate);
      window.removeEventListener("orientationchange", onRotate);
      if (orientation && typeof orientation.removeEventListener === "function") {
        orientation.removeEventListener("change", onRotate);
      }
    };
  }, []);
  reactExports.useEffect(() => {
    const measure = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const inset = parseFloat(getComputedStyle(canvas).getPropertyValue("--safe-top")) || 0;
      setHudInsetTop(inset);
      setMinimapInsetTop(inset);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  reactExports.useEffect(() => {
    const el2 = hudRef.current;
    if (!el2 || typeof ResizeObserver === "undefined") return;
    const measure = () => {
      const box = el2.getBoundingClientRect();
      setHudSize(
        (current) => Math.abs(current.w - box.width) < 1 && Math.abs(current.h - box.height) < 1 ? current : { w: box.width, h: box.height }
      );
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el2);
    return () => observer.disconnect();
  }, [phase, editing, landscape]);
  reactExports.useEffect(() => {
    const audio = new FlightAudio();
    audioRef.current = audio;
    return () => {
      audio.dispose();
      audioRef.current = null;
    };
  }, []);
  reactExports.useEffect(() => {
    motion.start();
    return motion.subscribe((sample) => {
      const accel = motion.accel;
      if (accel && settingsRef.current.autoRotate) {
        const pose = Math.abs(accel.x) > Math.abs(accel.y) * 1.15 ? accel.x > 0 ? 90 : 270 : 0;
        const held = poseRef.current;
        if (pose !== held.candidate) {
          held.candidate = pose;
          held.since = sample.at;
        } else if (pose !== held.state && sample.at - held.since > 400) {
          held.state = pose;
          setSensorPose(pose);
        }
      } else if (!settingsRef.current.autoRotate && poseRef.current.state !== 0) {
        poseRef.current.state = 0;
        setSensorPose(0);
      }
      const tilt = tiltRef.current;
      const previous = tilt.seenAt;
      tilt.rawG = sample.gamma;
      tilt.rawB = sample.beta;
      if (tilt.baseG === null || tilt.baseB === null) {
        tilt.baseG = sample.gamma;
        tilt.baseB = sample.beta;
      }
      tilt.seenAt = sample.at;
      if (modeRef.current !== "tilt") return;
      if (stickRef.current !== null || Date.now() - pointerAtRef.current < 350) return;
      const dt = previous > 0 ? Math.min(0.25, Math.max(0, (sample.at - previous) / 1e3)) : 0;
      if (dt > 0 && inputRef.current.turn === 0 && inputRef.current.throttle === 0) {
        const k2 = Math.min(1, dt / 0.8);
        tilt.baseG += (sample.gamma - (tilt.baseG ?? sample.gamma)) * k2;
        tilt.baseB += (sample.beta - (tilt.baseB ?? sample.beta)) * k2;
      }
      const direction = invertRef.current ? -1 : 1;
      const dg2 = sample.gamma - (tilt.baseG ?? sample.gamma);
      const db2 = sample.beta - (tilt.baseB ?? sample.beta);
      const angle2 = steerRef.current !== 0 ? steerRef.current : typeof screen !== "undefined" && screen.orientation && typeof screen.orientation.angle === "number" ? screen.orientation.angle : landscapeRef.current ? 90 : 0;
      let rightRaw;
      let forwardRaw;
      if (angle2 === 90) {
        rightRaw = db2;
        forwardRaw = dg2;
      } else if (angle2 === 270 || angle2 === -90) {
        rightRaw = -db2;
        forwardRaw = -dg2;
      } else if (angle2 === 180) {
        rightRaw = -dg2;
        forwardRaw = -db2;
      } else {
        rightRaw = dg2;
        forwardRaw = -db2;
      }
      const sens = settingsRef.current.tiltSens;
      inputRef.current.turn = axis(rightRaw * sens * direction, 3, 18);
      inputRef.current.throttle = axis(forwardRaw * sens * direction, 4, 22);
    });
  }, []);
  reactExports.useEffect(() => {
    const id2 = window.setInterval(() => {
      setMotionTick((value) => value + 1);
      setAngle(readAngle());
      setView(
        (current) => current.w === window.innerWidth && current.h === window.innerHeight ? current : { w: window.innerWidth, h: window.innerHeight }
      );
      if (motion.live) {
        if (hintRef.current) {
          hintRef.current = null;
          setMotionHint(null);
          setMotionCard(false);
        }
        return;
      }
      if (!settingsRef.current.tiltOn || phaseRef.current !== "flying") return;
      if (motion.armedAt === 0 || Date.now() - motion.armedAt < 3e3) return;
      const env = motion.env();
      const hint = env === "iframe" ? "iframe" : env === "unsupported" ? "unsupported" : env === "insecure" ? "insecure" : "nosignal";
      if (hintRef.current === hint) return;
      hintRef.current = hint;
      setMotionHint(hint);
      setMotionCard(true);
    }, 700);
    return () => window.clearInterval(id2);
  }, []);
  reactExports.useEffect(() => {
    let frame = 0;
    let last = performance.now();
    const loop = (now) => {
      var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q, _r, _s, _t;
      const dt = Math.min(0.05, (now - last) / 1e3);
      last = now;
      const flight = flightRef.current;
      const debug = window;
      debug.__drone = flight;
      debug.__goal = goalRef.current;
      const running = phaseRef.current === "flying";
      if (running) {
        stepFlight(flight, inputRef.current, dt);
        elapsedRef.current += dt;
        const low = flight.altitude < 45;
        const target = low ? cratesRef.current[collectedRef.current] : void 0;
        if (target) {
          const gap = distanceMeters({ lat: flight.lat, lon: flight.lon }, target);
          if (gap < PICKUP_RADIUS) {
            collectedRef.current += 1;
            scoreRef.current += CRATE_POINTS;
            (_a = audioRef.current) == null ? void 0 : _a.collect();
            if (collectedRef.current >= cratesRef.current.length) {
              showNote("وصلت كل الشنط · كمّل للهدف");
            }
          }
        }
        const goal = goalRef.current;
        if (distanceMeters({ lat: flight.lat, lon: flight.lon }, goal) < levelAt(levelRef.current).pad && flight.altitude < GOAL_TOUCH_ALT) {
          scoreRef.current += levelAt(levelRef.current).bonus;
          phaseRef.current = "clear";
          setPhase("clear");
          (_b = audioRef.current) == null ? void 0 : _b.collect();
          (_c = audioRef.current) == null ? void 0 : _c.idle();
        }
        if (flight.altitude >= MOON_DISTANCE) {
          phaseRef.current = "moon";
          setPhase("moon");
          (_d = audioRef.current) == null ? void 0 : _d.collect();
          (_e = audioRef.current) == null ? void 0 : _e.idle();
        }
        falconHitRef.current = Math.max(0, falconHitRef.current - dt);
        const stage = levelAt(levelRef.current);
        stepSky(
          boltsRef.current,
          sparksRef.current,
          explosionsRef.current,
          dt,
          ((_f = canvasRef.current) == null ? void 0 : _f.clientWidth) || 360,
          ((_g = canvasRef.current) == null ? void 0 : _g.clientHeight) || 420
        );
        const canvasSize = {
          lat: flight.lat,
          lon: flight.lon,
          zoom: flight.zoom,
          width: ((_h = canvasRef.current) == null ? void 0 : _h.clientWidth) || 360,
          height: ((_i = canvasRef.current) == null ? void 0 : _i.clientHeight) || 420
        };
        if (flight.altitude < 200) {
          birdSpawnRef.current -= dt;
          if (birdSpawnRef.current <= 0 && birdsRef.current.filter((bird) => !bird.big).length < stage.flockCap) {
            birdsRef.current.push(...spawnSmallFlock({ lat: flight.lat, lon: flight.lon }, now));
            birdSpawnRef.current = stage.flockEvery[0] + Math.random() * (stage.flockEvery[1] - stage.flockEvery[0]);
          }
          bigSpawnRef.current -= dt;
          if (bigSpawnRef.current <= 0 && elapsedRef.current > 3 && birdsRef.current.filter((bird) => bird.big).length < 2) {
            birdsRef.current.push(spawnBigBird({ lat: flight.lat, lon: flight.lon }, now));
            bigSpawnRef.current = stage.bigEvery[0] + Math.random() * (stage.bigEvery[1] - stage.bigEvery[0]);
            showNote("صقر بيلحقك — اجري!");
          }
          enemySpawnRef.current -= dt;
          if (enemySpawnRef.current <= 0 && enemyWaveRef.current < stage.enemies && enemiesRef.current.length < stage.enemies) {
            enemyWaveRef.current += 1;
            enemiesRef.current.push(
              spawnEnemy(
                { lat: flight.lat, lon: flight.lon },
                flight.altitude,
                Math.random() * Math.PI * 2,
                now
              )
            );
            enemySpawnRef.current = 13;
            showNote("درون عدو وصل — اضربه قبل ما يخبطك!");
          }
          heavySpawnRef.current -= dt;
          if (heavySpawnRef.current <= 0 && heavyWaveRef.current < stage.heavy) {
            heavyWaveRef.current += 1;
            enemiesRef.current.push(
              spawnEnemy(
                { lat: flight.lat, lon: flight.lon },
                flight.altitude,
                Math.random() * Math.PI * 2,
                now,
                true
              )
            );
            heavySpawnRef.current = 20;
            showNote("درون عدو كبير وصل — اضربه ٣ مرات!");
          }
          const enemies = stepEnemies(
            enemiesRef.current,
            boltsRef.current,
            enemyBoltsRef.current,
            sparksRef.current,
            explosionsRef.current,
            { lat: flight.lat, lon: flight.lon },
            flight.altitude,
            canvasSize,
            dt
          );
          if (enemies.hits > 0) {
            batteryRef.current = Math.max(0, batteryRef.current - enemies.ramDamage);
            setBattery(batteryRef.current);
            (_j = audioRef.current) == null ? void 0 : _j.crash();
            showNote(`درون عدو خبطك · البطارية ${ar(batteryRef.current)}٪`);
            if (batteryRef.current <= 0) {
              setLostReason("enemy");
              phaseRef.current = "lost";
              setPhase("lost");
              (_k = audioRef.current) == null ? void 0 : _k.idle();
            }
          }
          if (enemies.fired > 0) (_l = audioRef.current) == null ? void 0 : _l.enemyShot();
          if (enemies.boltHits > 0) {
            batteryRef.current = Math.max(0, batteryRef.current - enemies.boltDamage);
            setBattery(batteryRef.current);
            (_m = audioRef.current) == null ? void 0 : _m.crash();
            showNote(`طلقة من درون عدو · البطارية ${ar(batteryRef.current)}٪`);
            if (batteryRef.current <= 0) {
              setLostReason("enemy");
              phaseRef.current = "lost";
              setPhase("lost");
              (_n = audioRef.current) == null ? void 0 : _n.idle();
            }
          }
          if (enemies.shot.length > 0) {
            scoreRef.current += enemies.scored;
            enemyKillsRef.current += enemies.shot.length;
            const gainedAmmo = enemies.shot.reduce(
              (sum, enemy) => sum + (enemy.heavy ? HEAVY_AMMO : ENEMY_AMMO),
              0
            );
            const bigDown = enemies.shot.some((enemy) => enemy.heavy);
            ammoRef.current = Math.min(30, ammoRef.current + gainedAmmo);
            setAmmo(ammoRef.current);
            (_o = audioRef.current) == null ? void 0 : _o.boom();
            showNote(
              bigDown ? `أسقطت الدرون الكبير · +${ar(gainedAmmo)} طلقات و${ar(HEAVY_POINTS)} نقطة` : `أسقطت درون عدو · +${ar(gainedAmmo)} طلقات`
            );
          }
          const birds = stepBirds(
            birdsRef.current,
            boltsRef.current,
            sparksRef.current,
            explosionsRef.current,
            { lat: flight.lat, lon: flight.lon },
            flight.altitude,
            canvasSize,
            dt,
            now
          );
          if (birds.scored > 0) {
            scoreRef.current += birds.scored;
            birdKillsRef.current += birds.shot.length;
            (_p = audioRef.current) == null ? void 0 : _p.boom();
          }
          if (birds.hits > 0) {
            batteryRef.current = Math.max(0, batteryRef.current - birds.hits * MARTIN_DAMAGE);
            setBattery(batteryRef.current);
            (_q = audioRef.current) == null ? void 0 : _q.crash();
            showNote(`خبطة من عصفورة · البطارية ${ar(batteryRef.current)}٪`);
            if (batteryRef.current <= 0) {
              setLostReason("swarm");
              phaseRef.current = "lost";
              setPhase("lost");
              (_r = audioRef.current) == null ? void 0 : _r.idle();
            }
          }
          if (birds.shot.length > 0) {
            const gained = birds.shot.length * BIRD_AMMO;
            ammoRef.current = Math.min(30, ammoRef.current + gained);
            setAmmo(ammoRef.current);
            showNote(`+${ar(gained)} ${gained === 1 ? "طلقة" : gained === 2 ? "طلقتين" : "طلقات"} من الطيور`);
          }
          window.__birds = birdsRef.current;
          window.__enemies = enemiesRef.current;
          if (birds.caught && falconHitRef.current <= 0) {
            falconHitRef.current = FALCON_COOLDOWN;
            batteryRef.current = Math.max(0, batteryRef.current - FALCON_DAMAGE);
            setBattery(batteryRef.current);
            (_s = audioRef.current) == null ? void 0 : _s.crash();
            showNote(`الصقر خبطك · البطارية ${ar(batteryRef.current)}٪`);
            if (batteryRef.current <= 0) {
              setLostReason("falcon");
              phaseRef.current = "lost";
              setPhase("lost");
              (_t = audioRef.current) == null ? void 0 : _t.idle();
            }
          }
        } else if (birdsRef.current.length > 0) {
          birdsRef.current = [];
        }
      }
      const canvas = canvasRef.current;
      if (canvas) {
        const ratio = Math.min(2, window.devicePixelRatio || 1);
        const width = canvas.clientWidth || 320;
        const height = canvas.clientHeight || 420;
        const pixelsW = Math.round(width * ratio);
        const pixelsH = Math.round(height * ratio);
        if (canvas.width !== pixelsW || canvas.height !== pixelsH) {
          canvas.width = pixelsW;
          canvas.height = pixelsH;
          contextRef.current = null;
        }
        if (!contextRef.current) contextRef.current = canvas.getContext("2d");
        const context = contextRef.current;
        if (context) {
          context.setTransform(ratio, 0, 0, ratio, 0, 0);
          if (flight.altitude > GROUND_TOP) {
            drawAscent(context, flight, width, height, now);
          } else {
            drawFlight(
              context,
              flight,
              width,
              height,
              now,
              collectedRef.current,
              true,
              goalRef.current,
              levelAt(levelRef.current).pad,
              Math.max(320, levelAt(levelRef.current).goal * 1.15)
            );
            drawEnemies(
              context,
              enemiesRef.current,
              { lat: flight.lat, lon: flight.lon, zoom: flight.zoom, width, height },
              now
            );
            drawEnemyBolts(context, enemyBoltsRef.current, {
              lat: flight.lat,
              lon: flight.lon,
              zoom: flight.zoom,
              width,
              height
            });
            drawBirds(context, birdsRef.current, {
              lat: flight.lat,
              lon: flight.lon,
              zoom: flight.zoom,
              width,
              height
            });
            drawSky(context, boltsRef.current, sparksRef.current, explosionsRef.current);
          }
        }
      }
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, []);
  reactExports.useEffect(() => {
    const id2 = window.setInterval(() => {
      var _a;
      const flight = flightRef.current;
      const gap = distanceMeters({ lat: flight.lat, lon: flight.lon }, goalRef.current);
      const speed = flight.speed * 3.6;
      const score = scoreRef.current;
      const collected = collectedRef.current;
      const elapsed = elapsedRef.current;
      setHud(
        (previous) => Math.abs(previous.speed - speed) < 0.4 && Math.abs(previous.distance - gap) < 2 && previous.score === score && previous.collected === collected && previous.kills === killRef.current && previous.birds === birdKillsRef.current && previous.enemies === enemyKillsRef.current && previous.altitude === flight.altitude && Math.abs(previous.elapsed - elapsed) < 0.4 ? previous : { speed, distance: gap, target: gap, score, collected, elapsed, altitude: flight.altitude, kills: killRef.current, birds: birdKillsRef.current, enemies: enemyKillsRef.current }
      );
      const canvasEl = canvasRef.current;
      if (canvasEl) {
        canvasEl.dataset.nav = [
          flight.lat.toFixed(6),
          flight.lon.toFixed(6),
          flight.heading.toFixed(4),
          flight.altitude.toFixed(1),
          Math.round(gap)
        ].join(",");
      }
      if (phaseRef.current === "flying") (_a = audioRef.current) == null ? void 0 : _a.setSpeed(flight.speed);
    }, 200);
    return () => window.clearInterval(id2);
  }, []);
  const enableTilt = async () => {
    motion.start();
    const env = motion.env();
    setMode("tilt");
    modeRef.current = "tilt";
    if (env === "unsupported" || env === "insecure") {
      hintRef.current = env;
      setMotionHint(env);
      return;
    }
    const answer = await motion.requestPermission();
    if (answer !== "granted") {
      hintRef.current = "denied";
      setMotionHint("denied");
      setMotionCard(true);
      return;
    }
    motion.arm();
    if (motion.live) {
      hintRef.current = null;
      setMotionHint(null);
      setMotionCard(false);
    }
  };
  const loadAnchor = (anchor) => {
    const spot = clearAnchor(anchor);
    anchorRef.current = spot;
    const stage = levelAt(levelRef.current);
    cratesRef.current = planCrates(spot, (lat, lon) => treeBlockedAt(lat, lon, 0)).slice(0, stage.crates);
    goalRef.current = makeGoal(spot, stage.goal);
    setGoalClearing(goalRef.current);
    const flight = flightRef.current;
    flight.lat = spot.lat;
    flight.lon = spot.lon;
    flight.bounds = boundsAround(spot.lat, spot.lon, stage.goal + 900);
    flight.trail = [];
  };
  reactExports.useEffect(() => {
    loadTreePhotos();
    loadAnchor(anchorRef.current);
  }, []);
  const useMyLocation = () => {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      showNote("المتصفح ده مش بيدّي موقع، فبنطير فوق بشتيل.");
      return;
    }
    showNote("بنجيب موقعك…");
    navigator.geolocation.getCurrentPosition(
      (position) => {
        loadAnchor({ lat: position.coords.latitude, lon: position.coords.longitude });
      },
      () => {
        showNote("مفيش إذن للموقع، فبنطير فوق بشتيل زي العادة.");
      },
      { enableHighAccuracy: false, timeout: 8e3, maximumAge: 6e5 }
    );
  };
  const resetFlight = (index) => {
    const stage = levelAt(index);
    levelRef.current = stage.n - 1;
    setLevel(stage.n - 1);
    ammoRef.current = stage.ammo;
    setAmmo(stage.ammo);
    batteryRef.current = 100;
    setBattery(100);
    falconHitRef.current = 0;
    goalRef.current = makeGoal(anchorRef.current, stage.goal);
    setGoalClearing(goalRef.current);
    cratesRef.current = planCrates(anchorRef.current, (lat, lon) => treeBlockedAt(lat, lon, 0)).slice(
      0,
      stage.crates
    );
    const flight = flightRef.current;
    flight.lat = anchorRef.current.lat;
    flight.lon = anchorRef.current.lon;
    flight.bounds = boundsAround(
      anchorRef.current.lat,
      anchorRef.current.lon,
      stage.goal + 900
    );
    flight.heading = START_HEADING;
    flight.speed = 0;
    flight.bank = 0;
    flight.trail = [];
    flight.distance = 0;
    flight.altitude = 0;
    flight.clock = 0;
    flight.lastTrailAt = 0;
    collectedRef.current = 0;
    scoreRef.current = 0;
    killRef.current = 0;
    birdKillsRef.current = 0;
    birdsRef.current = [];
    enemiesRef.current = [];
    enemyBoltsRef.current = [];
    enemySpawnRef.current = 3;
    enemyWaveRef.current = 0;
    heavyWaveRef.current = 0;
    heavySpawnRef.current = 8;
    enemyKillsRef.current = 0;
    birdSpawnRef.current = 1.2;
    bigSpawnRef.current = stage.bigAfter;
    boltsRef.current = [];
    sparksRef.current = [];
    explosionsRef.current = [];
    elapsedRef.current = 0;
    inputRef.current.turn = 0;
    inputRef.current.throttle = 0;
    inputRef.current.climb = 0;
    setHud({ speed: 0, distance: 0, target: 0, score: 0, collected: 0, elapsed: 0, altitude: 0, kills: 0, birds: 0, enemies: 0 });
  };
  const start = () => {
    var _a;
    resetFlight(levelRef.current);
    phaseRef.current = "flying";
    setPhase("flying");
    (_a = audioRef.current) == null ? void 0 : _a.start();
    if (settings.tiltOn) void enableTilt();
    else showNote("التحكم باللمس · تقدر تشغّل الميل من الضبط.");
  };
  const pause = () => {
    var _a, _b;
    if (phase === "flying") {
      phaseRef.current = "paused";
      setPhase("paused");
      (_a = audioRef.current) == null ? void 0 : _a.idle();
    } else if (phase === "paused") {
      phaseRef.current = "flying";
      setPhase("flying");
      (_b = audioRef.current) == null ? void 0 : _b.start();
    }
  };
  const toggleMode = () => {
    const next = !settings.tiltOn;
    changeSetting({ tiltOn: next });
    inputRef.current.turn = 0;
    inputRef.current.throttle = 0;
    if (next) {
      void enableTilt();
    } else {
      showNote("التحكم بقى باللمس: اسحب على الشاشة عشان تطير.");
    }
  };
  const refreshApp = async () => {
    if (!confirmRefresh) {
      setConfirmRefresh(true);
      window.clearTimeout(refreshTimer.current);
      refreshTimer.current = window.setTimeout(() => setConfirmRefresh(false), 6e3);
      return;
    }
    setConfirmRefresh(false);
    window.clearTimeout(refreshTimer.current);
    showNote("بمسح الكاش وبجيب آخر نسخة…");
    try {
      if ("serviceWorker" in navigator) {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(regs.map((reg) => reg.unregister()));
      }
    } catch {
    }
    try {
      if (typeof caches !== "undefined") {
        const keys = await caches.keys();
        await Promise.all(keys.map((key) => caches.delete(key)));
      }
    } catch {
    }
    const url = new URL(window.location.href);
    url.searchParams.set("v", String(Date.now()));
    window.location.replace(url.toString());
  };
  const calibrate = () => {
    const tilt = tiltRef.current;
    tilt.baseG = tilt.rawG;
    tilt.baseB = tilt.rawB;
    inputRef.current.turn = 0;
    inputRef.current.throttle = 0;
    showNote("ظبّطت الميل على الوضع اللي ماسك بيه الموبايل.");
  };
  const flipDirection = () => {
    const next = !invertRef.current;
    invertRef.current = next;
    setInvert(next);
    showNote(next ? "اتجاه الميل اتقلب." : "اتجاه الميل رجع زي الأول.");
  };
  const toggleMute = () => {
    var _a;
    const next = !muted;
    setMuted(next);
    (_a = audioRef.current) == null ? void 0 : _a.setMuted(next);
  };
  const refreshNewest = () => {
    var _a;
    showNote("بنجيب آخر نسخة…");
    if (window.location.protocol === "file:") {
      window.location.reload();
      return;
    }
    try {
      (_a = window.top) == null ? void 0 : _a.location.reload();
      return;
    } catch {
    }
    try {
      const opened = window.open("https://files.instinct.com/p62c8cuajpuk?t=" + Date.now(), "_blank");
      if (opened) return;
    } catch {
    }
    window.location.reload();
  };
  const fire = (target) => {
    var _a;
    if (phaseRef.current !== "flying") return;
    if (ammoRef.current <= 0) {
      showNote("مفيش طلقات · خلّص المرحلة عشان تاخد طلقات جديدة");
      return;
    }
    ammoRef.current -= 1;
    setAmmo(ammoRef.current);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const w2 = canvas.clientWidth || 360;
    const h = canvas.clientHeight || 420;
    const fromX = w2 / 2;
    const fromY = h * 0.58;
    const camera = { lat: flightRef.current.lat, lon: flightRef.current.lon, zoom: flightRef.current.zoom, width: w2, height: h };
    const birdAim = nearestBird(birdsRef.current, camera, fromX, fromY);
    const enemyAim = nearestEnemy(enemiesRef.current, camera, fromX, fromY);
    let aim = target ?? null;
    if (!aim) {
      const birdGap = birdAim ? Math.hypot(birdAim.x - fromX, birdAim.y - fromY) : Infinity;
      const enemyGap = enemyAim ? Math.hypot(enemyAim.x - fromX, enemyAim.y - fromY) : Infinity;
      aim = enemyGap <= 320 ? enemyAim : birdGap <= 300 ? birdAim : birdAim;
    }
    fireBolt(boltsRef.current, fromX, fromY, aim ? aim.x : fromX, aim ? aim.y : 0);
    (_a = audioRef.current) == null ? void 0 : _a.shot();
  };
  const onPointerDown = (event) => {
    if (editing) return;
    const box = event.currentTarget.getBoundingClientRect();
    tapRef.current = { id: event.pointerId, x: event.clientX - box.left, y: event.clientY - box.top, at: Date.now() };
    if (event.clientY - box.top < 110) {
      pullRef.current = { id: event.pointerId, x: event.clientX, y: event.clientY, amount: 0 };
      setPull(0);
    }
    if (phaseRef.current !== "flying") return;
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
    }
    pointerRef.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
    pointerAtRef.current = Date.now();
  };
  const onPointerMove = (event) => {
    const pulling = pullRef.current;
    if (pulling && pulling.id === event.pointerId) {
      const dy2 = event.clientY - pulling.y;
      const dx2 = Math.abs(event.clientX - pulling.x);
      if (dy2 > 12 && dy2 > dx2 * 1.5) {
        pulling.amount = Math.min(1, dy2 / 130);
        setPull(pulling.amount);
        return;
      }
      if (dy2 < 0) {
        pullRef.current = null;
        setPull(0);
      }
    }
    const pointer = pointerRef.current;
    if (!pointer || pointer.id !== event.pointerId) return;
    const dx = event.clientX - pointer.x;
    const dy = event.clientY - pointer.y;
    pointerAtRef.current = Date.now();
    inputRef.current.turn = Math.max(-1, Math.min(1, dx / 90));
    inputRef.current.throttle = Math.max(-1, Math.min(1, -dy / 90));
  };
  const endPointer = (event) => {
    const pulling = pullRef.current;
    if (pulling && pulling.id === event.pointerId) {
      pullRef.current = null;
      setPull(0);
      if (pulling.amount >= 1) {
        refreshNewest();
        return;
      }
    }
    const tap = tapRef.current;
    if (tap && tap.id === event.pointerId) {
      tapRef.current = null;
      const box = event.currentTarget.getBoundingClientRect();
      const moved = Math.hypot(event.clientX - box.left - tap.x, event.clientY - box.top - tap.y);
      if (moved < 14 && Date.now() - tap.at < 400) fire({ x: tap.x, y: tap.y });
    }
    if (!pointerRef.current || pointerRef.current.id !== event.pointerId) return;
    pointerRef.current = null;
    pointerAtRef.current = Date.now();
    inputRef.current.turn = 0;
    inputRef.current.throttle = 0;
  };
  const showControls = editing || phase === "flying";
  const controlsHidden = showControls ? "" : " drone-hidden";
  const altitude = hud.altitude;
  const altitudeText = altitude < 1e3 ? { value: ar(Math.round(altitude)), unit: "م ارتفاع" } : altitude < 1e8 ? { value: ar(Math.round(altitude / 1e3)), unit: "كم ارتفاع" } : { value: ar(Math.round(altitude / 1e6)), unit: "ألف كم" };
  const setClimb = (value) => {
    inputRef.current.climb = value;
  };
  const STICK_RADIUS = 42;
  const aimStick = (clientX, clientY, box) => {
    const cx = box.left + box.width / 2;
    const cy = box.top + box.height / 2;
    let dx = clientX - cx;
    let dy = clientY - cy;
    const gap = Math.hypot(dx, dy);
    if (gap > STICK_RADIUS) {
      dx = dx / gap * STICK_RADIUS;
      dy = dy / gap * STICK_RADIUS;
    }
    setStick({ x: dx, y: dy });
    inputRef.current.turn = Math.max(-1, Math.min(1, dx / STICK_RADIUS * settings.stickSens));
    inputRef.current.throttle = Math.max(-1, Math.min(1, -dy / STICK_RADIUS * settings.stickSens));
  };
  const onStickDown = (event) => {
    if (editing) return;
    if (phaseRef.current !== "flying") return;
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
    }
    stickRef.current = event.pointerId;
    aimStick(event.clientX, event.clientY, event.currentTarget.getBoundingClientRect());
  };
  const onStickMove = (event) => {
    if (stickRef.current !== event.pointerId) return;
    aimStick(event.clientX, event.clientY, event.currentTarget.getBoundingClientRect());
  };
  const endStick = (event) => {
    if (stickRef.current !== event.pointerId) return;
    stickRef.current = null;
    setStick({ x: 0, y: 0 });
    inputRef.current.turn = 0;
    inputRef.current.throttle = 0;
  };
  const cycleZoom = () => {
    const flight = flightRef.current;
    flight.zoom = flight.zoom >= MAX_ZOOM ? MIN_ZOOM : flight.zoom + 1;
  };
  const applyDir = (changed) => {
    const held = dirRef.current;
    inputRef.current.throttle = (held.fwd ? 1 : 0) + (held.back ? -1 : 0);
    inputRef.current.turn = (held.right ? 1 : 0) + (held.left ? -1 : 0);
    if (changed === "asc" || changed === "desc" || held.asc || held.desc) {
      const climb = (held.asc ? 1 : 0) + (held.desc ? -1 : 0);
      inputRef.current.climb = settings.invertClimb ? -climb : climb;
    }
  };
  const pressDir = (dir) => (event) => {
    if (editing) return;
    event.preventDefault();
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
    }
    dirRef.current[dir] = true;
    applyDir(dir);
  };
  const releaseDir = (dir) => () => {
    if (!dirRef.current[dir]) return;
    dirRef.current[dir] = false;
    applyDir(dir);
  };
  const runAction = (action) => (event) => {
    if (editing) return;
    event.preventDefault();
    if (action === "fire") {
      fire();
      return;
    }
    if (action === "zoom") {
      cycleZoom();
      return;
    }
    if (action === "pause") {
      pause();
      return;
    }
    const up = action === "up";
    setClimb(settings.invertClimb ? up ? -1 : 1 : up ? 1 : -1);
  };
  const releaseAction = (action) => () => {
    if (action === "up" || action === "down") setClimb(0);
  };
  const nextStage = () => {
    var _a;
    const next = levelRef.current >= LAST_LEVEL ? 0 : levelRef.current + 1;
    resetFlight(next);
    phaseRef.current = "flying";
    setPhase("flying");
    (_a = audioRef.current) == null ? void 0 : _a.start();
  };
  const backToEarth = () => {
    var _a;
    flightRef.current.altitude = 0;
    phaseRef.current = "flying";
    setPhase("flying");
    (_a = audioRef.current) == null ? void 0 : _a.start();
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `${fill ? "drone drone-fill" : "drone"}${landscape ? " drone-landscape" : ""}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "drone-stage",
        ref: stageRef,
        style: {
          "--face": `${settings.faceSize}px`,
          "--face-opacity": settings.faceOpacity,
          ...sidewaysStyle
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "canvas",
            {
              ref: canvasRef,
              className: "drone-canvas",
              "aria-label": "الأرض الخضراء والدرون فوقها",
              onPointerDown,
              onPointerMove,
              onPointerUp: endPointer,
              onPointerCancel: endPointer
            }
          ),
          phase !== "ready" && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              className: motion.live ? "drone-motion drone-motion-on" : "drone-motion drone-motion-off",
              "data-tick": motionTick,
              onClick: () => setMotionCard((open) => !open),
              "aria-label": "حالة حركة الموبايل",
              children: settings.tiltOn ? motion.live ? "الحركة ✓" : "الحركة ✕" : "الحركة مقفولة"
            }
          ),
          motionCard && settings.tiltOn && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "drone-motion-card", dir: "rtl", role: "status", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: MOTION_TEXT[motionHint ?? "idle"].title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: MOTION_TEXT[motionHint ?? "idle"].body }),
            (motionHint === "iframe" || motionHint === "insecure") && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "a",
                {
                  className: "drone-motion-link",
                  href: MOTION_APP_URL,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  children: "افتح التطبيق في تاب جديد"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "drone-motion-url", dir: "ltr", children: MOTION_APP_URL })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "drone-motion-actions", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => {
                setMotionCard(false);
                void enableTilt();
              }, children: "جرّب الحركة تاني" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setMotionCard(false), children: "تمام" })
            ] })
          ] }),
          (phase !== "ready" || editing) && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: `drone-hud${editing ? " drone-editing" : ""}`,
              dir: "rtl",
              ref: hudRef,
              style: placeControl("hud", hudSize.w / 2 + 10, hudSize.h / 2 + 10),
              onPointerDown: editing ? startDrag("hud") : void 0,
              onPointerMove: editing ? dragTo : void 0,
              onPointerUp: editing ? endDrag : void 0,
              onPointerCancel: editing ? endDrag : void 0,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "drone-readout", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: ar(Math.round(hud.speed)) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("i", { children: hud.speed < -1 ? "كم/س رجوع" : "كم/س" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "drone-readout", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: altitudeText.value }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("i", { children: altitudeText.unit })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "drone-readout", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("b", { children: [
                    ar(level + 1),
                    " من ",
                    ar(LEVELS.length)
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("i", { children: "المرحلة" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "drone-readout", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: ar(ammo) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("i", { children: "طلقة" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: battery <= 30 ? "drone-readout drone-readout-hurt" : "drone-readout", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("b", { children: [
                    ar(battery),
                    "٪"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "drone-battery", "aria-label": "البطارية", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { width: `${Math.max(0, Math.min(100, battery))}%` } }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("i", { children: "بطارية" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "drone-readout", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: altitude > GROUND_TOP ? ar(Math.round((MOON_DISTANCE - altitude) / 1e3)) : ar(Math.round(hud.distance)) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("i", { children: altitude > GROUND_TOP ? "كم للقمر" : "م للهدف" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "drone-readout drone-readout-strong", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: ar(hud.score) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("i", { children: "نقطة" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "drone-readout", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: ar(hud.collected) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("i", { children: [
                    "من ",
                    ar(cratesRef.current.length)
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "drone-readout", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: ar(hud.birds) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("i", { children: "طيور" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "drone-readout", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: ar(hud.enemies) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("i", { children: "أعداء" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "drone-readout", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: clock(hud.elapsed) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("i", { children: "الوقت" })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `${settings.layout === "pad" ? "drone-stick" : "drone-stick drone-hidden"}${controlsHidden}${editing ? " drone-editing" : ""}`,
              style: placeControl("stick", 59),
              role: "application",
              "aria-label": "عصا التحكم",
              onPointerDown: editing ? startDrag("stick") : onStickDown,
              onPointerMove: editing ? dragTo : onStickMove,
              onPointerUp: editing ? endDrag : endStick,
              onPointerCancel: editing ? endDrag : endStick,
              onPointerLeave: editing ? endDrag : endStick,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "drone-stick-knob",
                  style: { transform: `translate(${stick.x}px, ${stick.y}px)` }
                }
              )
            }
          ),
          PAD_KEYS.map(({ key, glyph, cls }) => {
            const action = settings.pad[key];
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                className: `drone-face ${cls}${settings.layout === "drag" ? " drone-hidden" : ""}${controlsHidden}${editing ? " drone-editing" : ""}`,
                style: placeControl(key, settings.faceSize / 2),
                "aria-label": ACTION_LABEL[action],
                onPointerDown: editing ? startDrag(key) : runAction(action),
                onPointerMove: editing ? dragTo : void 0,
                onPointerUp: editing ? endDrag : releaseAction(action),
                onPointerLeave: editing ? endDrag : releaseAction(action),
                onPointerCancel: editing ? endDrag : releaseAction(action),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "drone-face-glyph", children: glyph }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "drone-face-label", children: ACTION_LABEL[action] })
                ]
              },
              key
            );
          }),
          editing && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "drone-editbar", dir: "rtl", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "اسحب العصا أو أي زرار أو مجموعة الدرجات وحطها في أي مكان" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "drone-editbar-actions", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    changeSetting({ positions: {}, landscape: {} });
                    setEditing(false);
                  },
                  children: "إرجاع الافتراضي"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "drone-editbar-done", onClick: () => setEditing(false), children: "تثبيت" })
            ] })
          ] }),
          settings.layout === "arrows" && DIR_BUTTONS.map(({ key, glyph, label, cls }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              className: `drone-face drone-dir ${cls}${controlsHidden}${editing ? " drone-editing" : ""}`,
              style: placeControl(key, settings.faceSize / 2),
              "aria-label": label,
              onPointerDown: editing ? startDrag(key) : pressDir(key),
              onPointerMove: editing ? dragTo : void 0,
              onPointerUp: editing ? endDrag : releaseDir(key),
              onPointerLeave: editing ? endDrag : releaseDir(key),
              onPointerCancel: editing ? endDrag : releaseDir(key),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "drone-face-glyph", children: glyph }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "drone-face-label", children: label })
              ]
            },
            key
          )),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `drone-mapspot${editing ? " drone-editing" : ""}`,
              style: placeControl("map", 30),
              "aria-label": "الخريطة",
              onPointerDown: startDrag("map"),
              onPointerMove: dragTo,
              onPointerUp: endDrag,
              onPointerCancel: endDrag
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "drone-gear", onClick: () => setPanel(true), "aria-label": "الضبط", children: "⚙" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              className: "drone-info",
              onClick: () => setDebugOpen((open) => !open),
              "aria-label": "أرقام الدوران",
              children: "ⓘ"
            }
          ),
          debugOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "drone-debug", dir: "rtl", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: "أرقام الدوران" }),
            debugRows.map(([label, value]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "drone-debug-row", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: label }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("i", { dir: "ltr", children: value })
            ] }, label))
          ] }),
          panel && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "drone-panel", dir: "rtl", role: "dialog", "aria-label": "الضبط", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "drone-panel-head", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: "الضبط" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "drone-panel-close", onClick: () => setPanel(false), children: "تم" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "drone-setting", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                "حساسية العصا ",
                /* @__PURE__ */ jsxRuntimeExports.jsxs("i", { children: [
                  ar(Math.round(settings.stickSens * 100)),
                  "٪"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "range",
                  min: 50,
                  max: 200,
                  step: 10,
                  value: Math.round(settings.stickSens * 100),
                  onChange: (event) => changeSetting({ stickSens: Number(event.target.value) / 100 })
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "drone-setting", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                "حجم الأزرار ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("i", { children: ar(settings.faceSize) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "range",
                  min: 40,
                  max: 72,
                  step: 2,
                  value: settings.faceSize,
                  onChange: (event) => changeSetting({ faceSize: Number(event.target.value) })
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "drone-setting", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                "شفافية الأزرار ",
                /* @__PURE__ */ jsxRuntimeExports.jsxs("i", { children: [
                  ar(Math.round(settings.faceOpacity * 100)),
                  "٪"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "range",
                  min: 30,
                  max: 100,
                  step: 5,
                  value: Math.round(settings.faceOpacity * 100),
                  onChange: (event) => changeSetting({ faceOpacity: Number(event.target.value) / 100 })
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "drone-setting-row", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "تحكم بميل الموبايل" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  className: settings.tiltOn ? "drone-toggle drone-toggle-on" : "drone-toggle",
                  onClick: toggleMode,
                  children: settings.tiltOn ? "شغال" : "مقفول"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "drone-setting-row", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "لف الشاشة تلقائيًا حسب ميل التليفون" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  className: settings.autoRotate ? "drone-toggle drone-toggle-on" : "drone-toggle",
                  onClick: () => changeSetting({ autoRotate: !settings.autoRotate }),
                  children: settings.autoRotate ? "شغال" : "مقفول"
                }
              )
            ] }),
            settings.autoRotate && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                className: "drone-wide",
                onClick: () => changeSetting({ autoRotateFlip: !settings.autoRotateFlip }),
                children: settings.autoRotateFlip ? "اتجاه اللف: مقلوب" : "اتجاه اللف: عادي"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "drone-setting-row", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "إشارة الحركة" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("b", { className: motion.live ? "drone-signal drone-signal-on" : "drone-signal", children: motion.live ? `واصلة · ${ar(Math.round(motion.gamma ?? 0))}° / ${ar(Math.round(motion.beta ?? 0))}°` : "مفيش إشارة" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "drone-setting", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                "حساسية الميل ",
                /* @__PURE__ */ jsxRuntimeExports.jsxs("i", { children: [
                  ar(Math.round(settings.tiltSens * 100)),
                  "٪"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "range",
                  min: 50,
                  max: 200,
                  step: 10,
                  value: Math.round(settings.tiltSens * 100),
                  onChange: (event) => changeSetting({ tiltSens: Number(event.target.value) / 100 })
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "drone-wide", onClick: calibrate, children: "معايرة الميل (تصفير)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "drone-setting-row", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "اعكس الطلوع والنزول" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  className: settings.invertClimb ? "drone-toggle drone-toggle-on" : "drone-toggle",
                  onClick: () => changeSetting({ invertClimb: !settings.invertClimb }),
                  children: settings.invertClimb ? "مقلوب" : "عادي"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                className: confirmRefresh ? "drone-wide drone-wide-warn" : "drone-wide",
                onClick: () => void refreshApp(),
                children: confirmRefresh ? "متأكد؟ دوس تاني" : "تحديث اللعبة (يجيب آخر نسخة)"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                className: "drone-wide",
                onClick: () => {
                  setPanel(false);
                  setEditing(true);
                  if (phaseRef.current === "flying") pause();
                },
                children: "تحرير أماكن الأزرار والعصا والدرجات"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "drone-remap", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "drone-remap-title", children: "وظيفة كل زرار" }),
              PAD_KEYS.map(({ key, glyph, where }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "drone-remap-row", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "drone-remap-key", children: [
                  glyph,
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("i", { children: where })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "select",
                  {
                    value: settings.pad[key],
                    onChange: (event) => changeSetting({ pad: { ...settings.pad, [key]: event.target.value } }),
                    children: ACTIONS.map((action) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: action, children: ACTION_LABEL[action] }, action))
                  }
                )
              ] }, key))
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "drone-reset", onClick: () => changeSetting({ ...DEFAULT_SETTINGS }), children: "إرجاع الافتراضي" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "drone-setting-row", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "شكل التحكم" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "drone-seg", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    className: settings.layout === "pad" ? "on" : "",
                    onClick: () => changeSetting({ layout: "pad" }),
                    children: "يد بلايستيشن"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    className: settings.layout === "drag" ? "on" : "",
                    onClick: () => changeSetting({ layout: "drag" }),
                    children: "سحب"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    className: settings.layout === "arrows" ? "on" : "",
                    onClick: () => changeSetting({ layout: "arrows" }),
                    children: "أزرار اتجاهات"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "drone-debug drone-debug-panel", dir: "rtl", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: "أرقام الدوران" }),
              debugRows.map(([label, value]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "drone-debug-row", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: label }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("i", { dir: "ltr", children: value })
              ] }, label))
            ] }),
            fill && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "drone-panel-actions", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: toggleMode, children: mode === "tilt" && motion.live ? "التحكم: ميل الموبايل" : "التحكم: لمس" }),
              mode === "tilt" && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: calibrate, children: "ظبّط الميل" }),
              mode === "tilt" && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: flipDirection, children: invert ? "اتجاه الميل: مقلوب" : "اقلب الاتجاه" }),
              (phase === "flying" || phase === "paused") && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: pause, children: phase === "paused" ? "كمّل" : "وقفة" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: useMyLocation, children: "موقعي" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: toggleMute, children: muted ? "الصوت: مقفول" : "الصوت: شغال" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "drone-credit", dir: "rtl", children: credit }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "drone-version", dir: "rtl", children: BUILD_LABEL }),
          pull > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "drone-pull", dir: "rtl", style: { opacity: Math.min(1, 0.35 + pull) }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: pull >= 1 ? "سيب عشان تجيب آخر نسخة" : "اسحب لتحميل آخر نسخة" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("i", { style: { width: `${Math.round(Math.min(1, pull) * 100)}%` } })
          ] }),
          phase === "ready" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "drone-start", dir: "rtl", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "drone-start-title", children: [
              "المرحلة ",
              ar(level + 1),
              " من ",
              ar(LEVELS.length)
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "drone-start-main", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(FileButton, { variant: "primary", onClick: start, children: "ابدأ المرحلة" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "drone-start-settings", onClick: () => setPanel(true), children: "الضبط" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "drone-start-text", children: [
              "الهدف على بعد ",
              ar(levelAt(level).goal),
              " متر · معاك ",
              ar(levelAt(level).ammo),
              " طلقة ·",
              " ",
              ar(cratesRef.current.length),
              " شنط على الطريق. انزل على دايرة الهبوط تخلص المرحلة. وخد بالك من الطيور: العصافير بتهجم عليك، والصقر بينقص البطارية ٥٠٪. وفي درونات عدو بتحاول تخبطك — اضربها تاخد نقاط وطلقات."
            ] })
          ] }),
          phase === "paused" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "drone-start", dir: "rtl", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "drone-start-title", children: "وقفة" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "drone-start-text", children: [
              ar(hud.collected),
              " من ",
              ar(cratesRef.current.length),
              " شنط · ",
              ar(hud.score),
              " نقطة ·",
              " ",
              clock(hud.elapsed)
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(FileButton, { variant: "primary", onClick: pause, children: "كمّل" })
          ] }),
          phase === "clear" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "drone-start", dir: "rtl", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "drone-start-title", children: level >= LAST_LEVEL ? "خلصت كل المراحل" : `المرحلة ${ar(level + 1)} خلصت` }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "drone-start-text", children: [
              "مكافأة: ",
              levelAt(level).reward,
              /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
              ar(scoreRef.current),
              " نقطة · ",
              ar(collectedRef.current),
              " من ",
              ar(cratesRef.current.length),
              " شنط · وقت ",
              clock(elapsedRef.current)
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(FileButton, { variant: "primary", onClick: nextStage, children: level >= LAST_LEVEL ? "العب من الأول" : `المرحلة ${ar(level + 2)}` })
          ] }),
          phase === "moon" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "drone-start", dir: "rtl", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "drone-start-title", children: "هبطت على القمر" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "drone-start-text", children: [
              "٣٨٤ ألف كم من بشتيل · ",
              ar(scoreRef.current),
              " نقطة · وقت ",
              clock(elapsedRef.current)
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(FileButton, { variant: "primary", onClick: backToEarth, children: "ارجع للأرض" })
          ] }),
          phase === "lost" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "drone-start", dir: "rtl", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "drone-start-title", children: lostReason === "swarm" ? "البطارية خلصت · العصافير كسّرت الدرون" : lostReason === "enemy" ? "البطارية خلصت · الدرونات الحمرا خلّصتها" : "البطارية خلصت · الصقر خبطك" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "drone-start-text", children: [
              "وصلت ",
              ar(collectedRef.current),
              " من ",
              ar(cratesRef.current.length),
              " شنط · ",
              ar(scoreRef.current),
              " نقطة"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(FileButton, { variant: "primary", onClick: start, children: "حاول تاني" })
          ] }),
          note && fill && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "drone-note drone-note-fill", role: "status", children: note })
        ]
      }
    ),
    note && !fill && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "drone-note", role: "status", children: note }),
    !fill && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "drone-controls", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(FileButton, { compact: true, variant: "secondary", onClick: () => setPanel(true), children: "الضبط" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FileButton, { compact: true, variant: "ghost", onClick: goFullscreen, children: "ملء الشاشة" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FileButton, { compact: true, variant: "secondary", onClick: toggleMode, children: mode === "tilt" && motion.live ? "التحكم: ميل الموبايل" : "التحكم: لمس" }),
        mode === "tilt" && /* @__PURE__ */ jsxRuntimeExports.jsx(FileButton, { compact: true, variant: "ghost", onClick: calibrate, children: "ظبّط الميل" }),
        mode === "tilt" && /* @__PURE__ */ jsxRuntimeExports.jsx(FileButton, { compact: true, variant: "ghost", onClick: flipDirection, children: invert ? "اتجاه الميل: مقلوب" : "اقلب الاتجاه" }),
        (phase === "flying" || phase === "paused") && /* @__PURE__ */ jsxRuntimeExports.jsx(FileButton, { compact: true, variant: "ghost", onClick: pause, children: phase === "paused" ? "كمّل" : "وقفة" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FileButton, { compact: true, variant: "ghost", onClick: useMyLocation, children: "موقعي" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FileButton, { compact: true, variant: "ghost", onClick: toggleMute, children: muted ? "الصوت: مقفول" : "الصوت: شغال" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { dir: "rtl", style: { margin: "6px 2px 0", fontSize: 12, opacity: 0.62 }, children: [
        "أرض خضراء وأشجار حقيقية على طول الطريق · ",
        TREE_FIELD_CREDIT
      ] })
    ] })
  ] });
}
function StandaloneApp() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "drone-app", children: /* @__PURE__ */ jsxRuntimeExports.jsx(DroneFlight, { fill: true }) });
}
createRoot(document.getElementById("root")).render(/* @__PURE__ */ jsxRuntimeExports.jsx(StandaloneApp, {}));
