"use strict";
(self["webpackChunk"] = self["webpackChunk"] || []).push([["assets_controllers_stat_controls_controller_js"],{

/***/ "./assets/controllers/stat_controls_controller.js":
/*!********************************************************!*\
  !*** ./assets/controllers/stat_controls_controller.js ***!
  \********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ _default)
/* harmony export */ });
/* harmony import */ var core_js_modules_es_symbol_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! core-js/modules/es.symbol.js */ "./node_modules/core-js/modules/es.symbol.js");
/* harmony import */ var core_js_modules_es_symbol_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_symbol_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var core_js_modules_es_symbol_description_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! core-js/modules/es.symbol.description.js */ "./node_modules/core-js/modules/es.symbol.description.js");
/* harmony import */ var core_js_modules_es_symbol_description_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_symbol_description_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var core_js_modules_es_symbol_iterator_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! core-js/modules/es.symbol.iterator.js */ "./node_modules/core-js/modules/es.symbol.iterator.js");
/* harmony import */ var core_js_modules_es_symbol_iterator_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_symbol_iterator_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var core_js_modules_es_symbol_to_primitive_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! core-js/modules/es.symbol.to-primitive.js */ "./node_modules/core-js/modules/es.symbol.to-primitive.js");
/* harmony import */ var core_js_modules_es_symbol_to_primitive_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_symbol_to_primitive_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var core_js_modules_es_error_cause_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! core-js/modules/es.error.cause.js */ "./node_modules/core-js/modules/es.error.cause.js");
/* harmony import */ var core_js_modules_es_error_cause_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_error_cause_js__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var core_js_modules_es_error_to_string_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! core-js/modules/es.error.to-string.js */ "./node_modules/core-js/modules/es.error.to-string.js");
/* harmony import */ var core_js_modules_es_error_to_string_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_error_to_string_js__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var core_js_modules_es_array_filter_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! core-js/modules/es.array.filter.js */ "./node_modules/core-js/modules/es.array.filter.js");
/* harmony import */ var core_js_modules_es_array_filter_js__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_filter_js__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var core_js_modules_es_array_for_each_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! core-js/modules/es.array.for-each.js */ "./node_modules/core-js/modules/es.array.for-each.js");
/* harmony import */ var core_js_modules_es_array_for_each_js__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_for_each_js__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var core_js_modules_es_array_iterator_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! core-js/modules/es.array.iterator.js */ "./node_modules/core-js/modules/es.array.iterator.js");
/* harmony import */ var core_js_modules_es_array_iterator_js__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_iterator_js__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! core-js/modules/es.array.push.js */ "./node_modules/core-js/modules/es.array.push.js");
/* harmony import */ var core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_9___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_9__);
/* harmony import */ var core_js_modules_es_date_to_primitive_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! core-js/modules/es.date.to-primitive.js */ "./node_modules/core-js/modules/es.date.to-primitive.js");
/* harmony import */ var core_js_modules_es_date_to_primitive_js__WEBPACK_IMPORTED_MODULE_10___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_date_to_primitive_js__WEBPACK_IMPORTED_MODULE_10__);
/* harmony import */ var core_js_modules_es_function_bind_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! core-js/modules/es.function.bind.js */ "./node_modules/core-js/modules/es.function.bind.js");
/* harmony import */ var core_js_modules_es_function_bind_js__WEBPACK_IMPORTED_MODULE_11___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_function_bind_js__WEBPACK_IMPORTED_MODULE_11__);
/* harmony import */ var core_js_modules_es_number_constructor_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! core-js/modules/es.number.constructor.js */ "./node_modules/core-js/modules/es.number.constructor.js");
/* harmony import */ var core_js_modules_es_number_constructor_js__WEBPACK_IMPORTED_MODULE_12___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_number_constructor_js__WEBPACK_IMPORTED_MODULE_12__);
/* harmony import */ var core_js_modules_es_number_is_safe_integer_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! core-js/modules/es.number.is-safe-integer.js */ "./node_modules/core-js/modules/es.number.is-safe-integer.js");
/* harmony import */ var core_js_modules_es_number_is_safe_integer_js__WEBPACK_IMPORTED_MODULE_13___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_number_is_safe_integer_js__WEBPACK_IMPORTED_MODULE_13__);
/* harmony import */ var core_js_modules_es_object_create_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! core-js/modules/es.object.create.js */ "./node_modules/core-js/modules/es.object.create.js");
/* harmony import */ var core_js_modules_es_object_create_js__WEBPACK_IMPORTED_MODULE_14___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_create_js__WEBPACK_IMPORTED_MODULE_14__);
/* harmony import */ var core_js_modules_es_object_define_properties_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! core-js/modules/es.object.define-properties.js */ "./node_modules/core-js/modules/es.object.define-properties.js");
/* harmony import */ var core_js_modules_es_object_define_properties_js__WEBPACK_IMPORTED_MODULE_15___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_define_properties_js__WEBPACK_IMPORTED_MODULE_15__);
/* harmony import */ var core_js_modules_es_object_define_property_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! core-js/modules/es.object.define-property.js */ "./node_modules/core-js/modules/es.object.define-property.js");
/* harmony import */ var core_js_modules_es_object_define_property_js__WEBPACK_IMPORTED_MODULE_16___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_define_property_js__WEBPACK_IMPORTED_MODULE_16__);
/* harmony import */ var core_js_modules_es_object_get_own_property_descriptor_js__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! core-js/modules/es.object.get-own-property-descriptor.js */ "./node_modules/core-js/modules/es.object.get-own-property-descriptor.js");
/* harmony import */ var core_js_modules_es_object_get_own_property_descriptor_js__WEBPACK_IMPORTED_MODULE_17___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_get_own_property_descriptor_js__WEBPACK_IMPORTED_MODULE_17__);
/* harmony import */ var core_js_modules_es_object_get_own_property_descriptors_js__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! core-js/modules/es.object.get-own-property-descriptors.js */ "./node_modules/core-js/modules/es.object.get-own-property-descriptors.js");
/* harmony import */ var core_js_modules_es_object_get_own_property_descriptors_js__WEBPACK_IMPORTED_MODULE_18___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_get_own_property_descriptors_js__WEBPACK_IMPORTED_MODULE_18__);
/* harmony import */ var core_js_modules_es_object_get_prototype_of_js__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! core-js/modules/es.object.get-prototype-of.js */ "./node_modules/core-js/modules/es.object.get-prototype-of.js");
/* harmony import */ var core_js_modules_es_object_get_prototype_of_js__WEBPACK_IMPORTED_MODULE_19___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_get_prototype_of_js__WEBPACK_IMPORTED_MODULE_19__);
/* harmony import */ var core_js_modules_es_object_keys_js__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! core-js/modules/es.object.keys.js */ "./node_modules/core-js/modules/es.object.keys.js");
/* harmony import */ var core_js_modules_es_object_keys_js__WEBPACK_IMPORTED_MODULE_20___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_keys_js__WEBPACK_IMPORTED_MODULE_20__);
/* harmony import */ var core_js_modules_es_object_proto_js__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! core-js/modules/es.object.proto.js */ "./node_modules/core-js/modules/es.object.proto.js");
/* harmony import */ var core_js_modules_es_object_proto_js__WEBPACK_IMPORTED_MODULE_21___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_proto_js__WEBPACK_IMPORTED_MODULE_21__);
/* harmony import */ var core_js_modules_es_object_set_prototype_of_js__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! core-js/modules/es.object.set-prototype-of.js */ "./node_modules/core-js/modules/es.object.set-prototype-of.js");
/* harmony import */ var core_js_modules_es_object_set_prototype_of_js__WEBPACK_IMPORTED_MODULE_22___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_set_prototype_of_js__WEBPACK_IMPORTED_MODULE_22__);
/* harmony import */ var core_js_modules_es_object_to_string_js__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! core-js/modules/es.object.to-string.js */ "./node_modules/core-js/modules/es.object.to-string.js");
/* harmony import */ var core_js_modules_es_object_to_string_js__WEBPACK_IMPORTED_MODULE_23___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_to_string_js__WEBPACK_IMPORTED_MODULE_23__);
/* harmony import */ var core_js_modules_es_promise_js__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! core-js/modules/es.promise.js */ "./node_modules/core-js/modules/es.promise.js");
/* harmony import */ var core_js_modules_es_promise_js__WEBPACK_IMPORTED_MODULE_24___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_promise_js__WEBPACK_IMPORTED_MODULE_24__);
/* harmony import */ var core_js_modules_es_reflect_construct_js__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! core-js/modules/es.reflect.construct.js */ "./node_modules/core-js/modules/es.reflect.construct.js");
/* harmony import */ var core_js_modules_es_reflect_construct_js__WEBPACK_IMPORTED_MODULE_25___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_reflect_construct_js__WEBPACK_IMPORTED_MODULE_25__);
/* harmony import */ var core_js_modules_es_string_iterator_js__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! core-js/modules/es.string.iterator.js */ "./node_modules/core-js/modules/es.string.iterator.js");
/* harmony import */ var core_js_modules_es_string_iterator_js__WEBPACK_IMPORTED_MODULE_26___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_string_iterator_js__WEBPACK_IMPORTED_MODULE_26__);
/* harmony import */ var core_js_modules_esnext_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! core-js/modules/esnext.iterator.constructor.js */ "./node_modules/core-js/modules/esnext.iterator.constructor.js");
/* harmony import */ var core_js_modules_esnext_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_27___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_esnext_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_27__);
/* harmony import */ var core_js_modules_esnext_iterator_filter_js__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! core-js/modules/esnext.iterator.filter.js */ "./node_modules/core-js/modules/esnext.iterator.filter.js");
/* harmony import */ var core_js_modules_esnext_iterator_filter_js__WEBPACK_IMPORTED_MODULE_28___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_esnext_iterator_filter_js__WEBPACK_IMPORTED_MODULE_28__);
/* harmony import */ var core_js_modules_esnext_iterator_for_each_js__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! core-js/modules/esnext.iterator.for-each.js */ "./node_modules/core-js/modules/esnext.iterator.for-each.js");
/* harmony import */ var core_js_modules_esnext_iterator_for_each_js__WEBPACK_IMPORTED_MODULE_29___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_esnext_iterator_for_each_js__WEBPACK_IMPORTED_MODULE_29__);
/* harmony import */ var core_js_modules_web_dom_collections_for_each_js__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! core-js/modules/web.dom-collections.for-each.js */ "./node_modules/core-js/modules/web.dom-collections.for-each.js");
/* harmony import */ var core_js_modules_web_dom_collections_for_each_js__WEBPACK_IMPORTED_MODULE_30___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_web_dom_collections_for_each_js__WEBPACK_IMPORTED_MODULE_30__);
/* harmony import */ var core_js_modules_web_dom_collections_iterator_js__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! core-js/modules/web.dom-collections.iterator.js */ "./node_modules/core-js/modules/web.dom-collections.iterator.js");
/* harmony import */ var core_js_modules_web_dom_collections_iterator_js__WEBPACK_IMPORTED_MODULE_31___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_web_dom_collections_iterator_js__WEBPACK_IMPORTED_MODULE_31__);
/* harmony import */ var core_js_modules_web_timers_js__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(/*! core-js/modules/web.timers.js */ "./node_modules/core-js/modules/web.timers.js");
/* harmony import */ var core_js_modules_web_timers_js__WEBPACK_IMPORTED_MODULE_32___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_web_timers_js__WEBPACK_IMPORTED_MODULE_32__);
/* harmony import */ var _hotwired_stimulus__WEBPACK_IMPORTED_MODULE_33__ = __webpack_require__(/*! @hotwired/stimulus */ "./node_modules/@hotwired/stimulus/dist/stimulus.js");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { if (r) i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n;else { var o = function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); }; o("next", 0), o("throw", 1), o("return", 2); } }, _regeneratorDefine2(e, r, n, t); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }

































function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }


/* stimulusFetch: 'lazy' */
var _default = /*#__PURE__*/function (_Controller) {
  function _default() {
    _classCallCheck(this, _default);
    return _callSuper(this, _default, arguments);
  }
  _inherits(_default, _Controller);
  return _createClass(_default, [{
    key: "connect",
    value: function connect() {
      var _this = this;
      this.request = null;
      this.setBusy(false);
      this.errorTarget.textContent = '';
      this.timer = window.setInterval(function () {
        return _this.refresh();
      }, 2000);
      this.refresh();
    }
  }, {
    key: "disconnect",
    value: function disconnect() {
      var _this$request;
      window.clearInterval(this.timer);
      (_this$request = this.request) === null || _this$request === void 0 || _this$request.abort();
      this.request = null;
    }
  }, {
    key: "refresh",
    value: function refresh() {
      if (!document.hidden && !this.request) {
        return this.load(this.pollpathValue);
      }
    }
  }, {
    key: "increase",
    value: function increase() {
      return this.change(this.incrpathValue);
    }
  }, {
    key: "decrease",
    value: function decrease() {
      return this.change(this.decrpathValue);
    }
  }, {
    key: "change",
    value: function change(path) {
      var _this$request2;
      if (this.busy) {
        return;
      }

      // A pending poll must never overwrite the response to this change.
      (_this$request2 = this.request) === null || _this$request2 === void 0 || _this$request2.abort();
      this.setBusy(true);
      return this.load(path, 'POST');
    }
  }, {
    key: "load",
    value: function () {
      var _load = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(path) {
        var method,
          request,
          timeout,
          response,
          data,
          _args = arguments,
          _t;
        return _regenerator().w(function (_context) {
          while (1) switch (_context.n) {
            case 0:
              method = _args.length > 1 && _args[1] !== undefined ? _args[1] : 'GET';
              request = new AbortController();
              this.request = request;
              timeout = window.setTimeout(function () {
                return request.abort();
              }, 10000);
              _context.p = 1;
              _context.n = 2;
              return fetch(path, {
                method: method,
                cache: 'no-store',
                credentials: 'same-origin',
                signal: request.signal,
                headers: _objectSpread({
                  Accept: 'application/json'
                }, method === 'POST' ? {
                  'X-CSRF-Token': this.csrfValue
                } : {})
              });
            case 2:
              response = _context.v;
              if (!(!response.ok || response.redirected)) {
                _context.n = 3;
                break;
              }
              throw new Error('Counter request failed');
            case 3:
              _context.n = 4;
              return response.json();
            case 4:
              data = _context.v;
              if (Number.isSafeInteger(data.value)) {
                _context.n = 5;
                break;
              }
              throw new Error('Invalid counter response');
            case 5:
              if (this.request === request) {
                this.valueTarget.textContent = data.value;
                this.errorTarget.textContent = '';
              }
              _context.n = 7;
              break;
            case 6:
              _context.p = 6;
              _t = _context.v;
              if (this.request === request) {
                this.errorTarget.textContent = method === 'POST' ? 'De wijziging kon niet worden bevestigd. De teller wordt opnieuw opgehaald.' : 'De teller kon niet worden opgehaald. We proberen het opnieuw.';
              }
            case 7:
              _context.p = 7;
              window.clearTimeout(timeout);
              if (this.request === request) {
                this.request = null;
                this.setBusy(false);
              }
              return _context.f(7);
            case 8:
              return _context.a(2);
          }
        }, _callee, this, [[1, 6, 7, 8]]);
      }));
      function load(_x) {
        return _load.apply(this, arguments);
      }
      return load;
    }()
  }, {
    key: "setBusy",
    value: function setBusy(busy) {
      this.busy = busy;
      this.element.setAttribute('aria-busy', String(busy));
      this.buttonTargets.forEach(function (button) {
        button.disabled = busy;
      });
    }
  }]);
}(_hotwired_stimulus__WEBPACK_IMPORTED_MODULE_33__.Controller);
_defineProperty(_default, "values", {
  incrpath: String,
  decrpath: String,
  pollpath: String,
  csrf: String
});
_defineProperty(_default, "targets", ['value', 'button', 'error']);


/***/ })

}]);
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYXNzZXRzX2NvbnRyb2xsZXJzX3N0YXRfY29udHJvbHNfY29udHJvbGxlcl9qcy5jYzkyMDc2Yi5qcyIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7MEJBQ0EsdUtBQUFBLENBQUEsRUFBQUMsQ0FBQSxFQUFBQyxDQUFBLHdCQUFBQyxNQUFBLEdBQUFBLE1BQUEsT0FBQUMsQ0FBQSxHQUFBRixDQUFBLENBQUFHLFFBQUEsa0JBQUFDLENBQUEsR0FBQUosQ0FBQSxDQUFBSyxXQUFBLDhCQUFBQyxFQUFBTixDQUFBLEVBQUFFLENBQUEsRUFBQUUsQ0FBQSxFQUFBRSxDQUFBLFFBQUFDLENBQUEsR0FBQUwsQ0FBQSxJQUFBQSxDQUFBLENBQUFNLFNBQUEsWUFBQUMsU0FBQSxHQUFBUCxDQUFBLEdBQUFPLFNBQUEsRUFBQUMsQ0FBQSxHQUFBQyxNQUFBLENBQUFDLE1BQUEsQ0FBQUwsQ0FBQSxDQUFBQyxTQUFBLFVBQUFLLG1CQUFBLENBQUFILENBQUEsdUJBQUFWLENBQUEsRUFBQUUsQ0FBQSxFQUFBRSxDQUFBLFFBQUFFLENBQUEsRUFBQUMsQ0FBQSxFQUFBRyxDQUFBLEVBQUFJLENBQUEsTUFBQUMsQ0FBQSxHQUFBWCxDQUFBLFFBQUFZLENBQUEsT0FBQUMsQ0FBQSxLQUFBRixDQUFBLEtBQUFiLENBQUEsS0FBQWdCLENBQUEsRUFBQXBCLENBQUEsRUFBQXFCLENBQUEsRUFBQUMsQ0FBQSxFQUFBTixDQUFBLEVBQUFNLENBQUEsQ0FBQUMsSUFBQSxDQUFBdkIsQ0FBQSxNQUFBc0IsQ0FBQSxXQUFBQSxFQUFBckIsQ0FBQSxFQUFBQyxDQUFBLFdBQUFNLENBQUEsR0FBQVAsQ0FBQSxFQUFBUSxDQUFBLE1BQUFHLENBQUEsR0FBQVosQ0FBQSxFQUFBbUIsQ0FBQSxDQUFBZixDQUFBLEdBQUFGLENBQUEsRUFBQW1CLENBQUEsZ0JBQUFDLEVBQUFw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QU8sRUFBRTtnQkFDMUIsSUFBSSxDQUFDQSxPQUFPLEdBQUcsSUFBSTtnQkFDbkIsSUFBSSxDQUFDQyxPQUFPLENBQUMsS0FBSyxDQUFDO2NBQ3ZCO2NBQUMsT0FBQStCLFFBQUEsQ0FBQTdHLENBQUE7WUFBQTtjQUFBLE9BQUE2RyxRQUFBLENBQUF4RyxDQUFBO1VBQUE7UUFBQSxHQUFBaUcsT0FBQTtNQUFBLENBRVI7TUFBQSxTQTNDS1gsSUFBSUEsQ0FBQW9DLEVBQUE7UUFBQSxPQUFBMUIsS0FBQSxDQUFBbEUsS0FBQSxPQUFBRSxTQUFBO01BQUE7TUFBQSxPQUFKc0QsSUFBSTtJQUFBO0VBQUE7SUFBQXZDLEdBQUE7SUFBQXZDLEtBQUEsRUE2Q1YsU0FBQWlFLE9BQU9BLENBQUNzQixJQUFJLEVBQUU7TUFDVixJQUFJLENBQUNBLElBQUksR0FBR0EsSUFBSTtNQUNoQixJQUFJLENBQUM0QixPQUFPLENBQUNDLFlBQVksQ0FBQyxXQUFXLEVBQUUzRCxNQUFNLENBQUM4QixJQUFJLENBQUMsQ0FBQztNQUNwRCxJQUFJLENBQUM4QixhQUFhLENBQUM1RixPQUFPLENBQUMsVUFBQzZGLE1BQU0sRUFBSztRQUFFQSxNQUFNLENBQUNDLFFBQVEsR0FBR2hDLElBQUk7TUFBRSxDQUFDLENBQUM7SUFDdkU7RUFBQztBQUFBLEVBbEd3QjVCLDJEQUFVO0FBQUFqQyxlQUFBLENBQUFrQyxRQUFBLFlBQ25CO0VBQ1o0RCxRQUFRLEVBQUUvRCxNQUFNO0VBQ2hCZ0UsUUFBUSxFQUFFaEUsTUFBTTtFQUNoQmlFLFFBQVEsRUFBRWpFLE1BQU07RUFDaEJrRSxJQUFJLEVBQUVsRTtBQUNWLENBQUM7QUFBQS9CLGVBQUEsQ0FBQWtDLFFBQUEsYUFFZ0IsQ0FBQyxPQUFPLEVBQUUsUUFBUSxFQUFFLE9BQU8sQ0FBQyIsInNvdXJjZXMiOlsid2VicGFjazovLy8uL2Fzc2V0cy9jb250cm9sbGVycy9zdGF0X2NvbnRyb2xzX2NvbnRyb2xsZXIuanMiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgQ29udHJvbGxlciB9IGZyb20gJ0Bob3R3aXJlZC9zdGltdWx1cyc7XG5cbi8qIHN0aW11bHVzRmV0Y2g6ICdsYXp5JyAqL1xuZXhwb3J0IGRlZmF1bHQgY2xhc3MgZXh0ZW5kcyBDb250cm9sbGVyIHtcbiAgICBzdGF0aWMgdmFsdWVzID0ge1xuICAgICAgICBpbmNycGF0aDogU3RyaW5nLFxuICAgICAgICBkZWNycGF0aDogU3RyaW5nLFxuICAgICAgICBwb2xscGF0aDogU3RyaW5nLFxuICAgICAgICBjc3JmOiBTdHJpbmcsXG4gICAgfTtcblxuICAgIHN0YXRpYyB0YXJnZXRzID0gWyd2YWx1ZScsICdidXR0b24nLCAnZXJyb3InXTtcblxuICAgIGNvbm5lY3QoKSB7XG4gICAgICAgIHRoaXMucmVxdWVzdCA9IG51bGw7XG4gICAgICAgIHRoaXMuc2V0QnVzeShmYWxzZSk7XG4gICAgICAgIHRoaXMuZXJyb3JUYXJnZXQudGV4dENvbnRlbnQgPSAnJztcbiAgICAgICAgdGhpcy50aW1lciA9IHdpbmRvdy5zZXRJbnRlcnZhbCgoKSA9PiB0aGlzLnJlZnJlc2goKSwgMjAwMCk7XG4gICAgICAgIHRoaXMucmVmcmVzaCgpO1xuICAgIH1cblxuICAgIGRpc2Nvbm5lY3QoKSB7XG4gICAgICAgIHdpbmRvdy5jbGVhckludGVydmFsKHRoaXMudGltZXIpO1xuICAgICAgICB0aGlzLnJlcXVlc3Q/LmFib3J0KCk7XG4gICAgICAgIHRoaXMucmVxdWVzdCA9IG51bGw7XG4gICAgfVxuXG4gICAgcmVmcmVzaCgpIHtcbiAgICAgICAgaWYgKCFkb2N1bWVudC5oaWRkZW4gJiYgIXRoaXMucmVxdWVzdCkge1xuICAgICAgICAgICAgcmV0dXJuIHRoaXMubG9hZCh0aGlzLnBvbGxwYXRoVmFsdWUpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgaW5jcmVhc2UoKSB7XG4gICAgICAgIHJldHVybiB0aGlzLmNoYW5nZSh0aGlzLmluY3JwYXRoVmFsdWUpO1xuICAgIH1cblxuICAgIGRlY3JlYXNlKCkge1xuICAgICAgICByZXR1cm4gdGhpcy5jaGFuZ2UodGhpcy5kZWNycGF0aFZhbHVlKTtcbiAgICB9XG5cbiAgICBjaGFuZ2UocGF0aCkge1xuICAgICAgICBpZiAodGhpcy5idXN5KSB7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICAvLyBBIHBlbmRpbmcgcG9sbCBtdXN0IG5ldmVyIG92ZXJ3cml0ZSB0aGUgcmVzcG9uc2UgdG8gdGhpcyBjaGFuZ2UuXG4gICAgICAgIHRoaXMucmVxdWVzdD8uYWJvcnQoKTtcbiAgICAgICAgdGhpcy5zZXRCdXN5KHRydWUpO1xuICAgICAgICByZXR1cm4gdGhpcy5sb2FkKHBhdGgsICdQT1NUJyk7XG4gICAgfVxuXG4gICAgYXN5bmMgbG9hZChwYXRoLCBtZXRob2QgPSAnR0VUJykge1xuICAgICAgICBjb25zdCByZXF1ZXN0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICAgICAgICB0aGlzLnJlcXVlc3QgPSByZXF1ZXN0O1xuICAgICAgICBjb25zdCB0aW1lb3V0ID0gd2luZG93LnNldFRpbWVvdXQoKCkgPT4gcmVxdWVzdC5hYm9ydCgpLCAxMDAwMCk7XG5cbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgZmV0Y2gocGF0aCwge1xuICAgICAgICAgICAgICAgIG1ldGhvZCxcbiAgICAgICAgICAgICAgICBjYWNoZTogJ25vLXN0b3JlJyxcbiAgICAgICAgICAgICAgICBjcmVkZW50aWFsczogJ3NhbWUtb3JpZ2luJyxcbiAgICAgICAgICAgICAgICBzaWduYWw6IHJlcXVlc3Quc2lnbmFsLFxuICAgICAgICAgICAgICAgIGhlYWRlcnM6IHtcbiAgICAgICAgICAgICAgICAgICAgQWNjZXB0OiAnYXBwbGljYXRpb24vanNvbicsXG4gICAgICAgICAgICAgICAgICAgIC4uLihtZXRob2QgPT09ICdQT1NUJyA/IHsgJ1gtQ1NSRi1Ub2tlbic6IHRoaXMuY3NyZlZhbHVlIH0gOiB7fSksXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIH0pO1xuXG4gICAgICAgICAgICBpZiAoIXJlc3BvbnNlLm9rIHx8IHJlc3BvbnNlLnJlZGlyZWN0ZWQpIHtcbiAgICAgICAgICAgICAgICB0aHJvdyBuZXcgRXJyb3IoJ0NvdW50ZXIgcmVxdWVzdCBmYWlsZWQnKTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IHJlc3BvbnNlLmpzb24oKTtcbiAgICAgICAgICAgIGlmICghTnVtYmVyLmlzU2FmZUludGVnZXIoZGF0YS52YWx1ZSkpIHtcbiAgICAgICAgICAgICAgICB0aHJvdyBuZXcgRXJyb3IoJ0ludmFsaWQgY291bnRlciByZXNwb25zZScpO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBpZiAodGhpcy5yZXF1ZXN0ID09PSByZXF1ZXN0KSB7XG4gICAgICAgICAgICAgICAgdGhpcy52YWx1ZVRhcmdldC50ZXh0Q29udGVudCA9IGRhdGEudmFsdWU7XG4gICAgICAgICAgICAgICAgdGhpcy5lcnJvclRhcmdldC50ZXh0Q29udGVudCA9ICcnO1xuICAgICAgICAgICAgfVxuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgIGlmICh0aGlzLnJlcXVlc3QgPT09IHJlcXVlc3QpIHtcbiAgICAgICAgICAgICAgICB0aGlzLmVycm9yVGFyZ2V0LnRleHRDb250ZW50ID0gbWV0aG9kID09PSAnUE9TVCdcbiAgICAgICAgICAgICAgICAgICAgPyAnRGUgd2lqemlnaW5nIGtvbiBuaWV0IHdvcmRlbiBiZXZlc3RpZ2QuIERlIHRlbGxlciB3b3JkdCBvcG5pZXV3IG9wZ2VoYWFsZC4nXG4gICAgICAgICAgICAgICAgICAgIDogJ0RlIHRlbGxlciBrb24gbmlldCB3b3JkZW4gb3BnZWhhYWxkLiBXZSBwcm9iZXJlbiBoZXQgb3BuaWV1dy4nO1xuICAgICAgICAgICAgfVxuICAgICAgICB9IGZpbmFsbHkge1xuICAgICAgICAgICAgd2luZG93LmNsZWFyVGltZW91dCh0aW1lb3V0KTtcbiAgICAgICAgICAgIGlmICh0aGlzLnJlcXVlc3QgPT09IHJlcXVlc3QpIHtcbiAgICAgICAgICAgICAgICB0aGlzLnJlcXVlc3QgPSBudWxsO1xuICAgICAgICAgICAgICAgIHRoaXMuc2V0QnVzeShmYWxzZSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBzZXRCdXN5KGJ1c3kpIHtcbiAgICAgICAgdGhpcy5idXN5ID0gYnVzeTtcbiAgICAgICAgdGhpcy5lbGVtZW50LnNldEF0dHJpYnV0ZSgnYXJpYS1idXN5JywgU3RyaW5nKGJ1c3kpKTtcbiAgICAgICAgdGhpcy5idXR0b25UYXJnZXRzLmZvckVhY2goKGJ1dHRvbikgPT4geyBidXR0b24uZGlzYWJsZWQgPSBidXN5OyB9KTtcbiAgICB9XG59XG4iXSwibmFtZXMiOlsiZSIsInQiLCJyIiwiU3ltYm9sIiwibiIsIml0ZXJhdG9yIiwibyIsInRvU3RyaW5nVGFnIiwiaSIsImMiLCJwcm90b3R5cGUiLCJHZW5lcmF0b3IiLCJ1IiwiT2JqZWN0IiwiY3JlYXRlIiwiX3JlZ2VuZXJhdG9yRGVmaW5lMiIsImYiLCJwIiwieSIsIkciLCJ2IiwiYSIsImQiLCJiaW5kIiwibGVuZ3RoIiwibCIsIlR5cGVFcnJvciIsImNhbGwiLCJkb25lIiwidmFsdWUiLCJHZW5lcmF0b3JGdW5jdGlvbiIsIkdlbmVyYXRvckZ1bmN0aW9uUHJvdG90eXBlIiwiZ2V0UHJvdG90eXBlT2YiLCJzZXRQcm90b3R5cGVPZiIsIl9fcHJvdG9fXyIsImRpc3BsYXlOYW1lIiwiX3JlZ2VuZXJhdG9yIiwidyIsIm0iLCJkZWZpbmVQcm9wZXJ0eSIsIl9yZWdlbmVyYXRvckRlZmluZSIsImVudW1lcmFibGUiLCJjb25maWd1cmFibGUiLCJ3cml0YWJsZSIsIl9pbnZva2UiLCJvd25LZXlzIiwia2V5cyIsImdldE93blByb3BlcnR5U3ltYm9scyIsImZpbHRlciIsImdldE93blByb3BlcnR5RGVzY3JpcHRvciIsInB1c2giLCJhcHBseSIsIl9vYmplY3RTcHJlYWQiLCJhcmd1bWVudHMiLCJmb3JFYWNoIiwiX2RlZmluZVByb3BlcnR5IiwiZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9ycyIsImRlZmluZVByb3BlcnRpZXMiLCJhc3luY0dlbmVyYXRvclN0ZXAiLCJQcm9taXNlIiwicmVzb2x2ZSIsInRoZW4iLCJfYXN5bmNUb0dlbmVyYXRvciIsIl9uZXh0IiwiX3Rocm93IiwiX2NsYXNzQ2FsbENoZWNrIiwiX2RlZmluZVByb3BlcnRpZXMiLCJfdG9Qcm9wZXJ0eUtleSIsImtleSIsIl9jcmVhdGVDbGFzcyIsIl9jYWxsU3VwZXIiLCJfZ2V0UHJvdG90eXBlT2YiLCJfcG9zc2libGVDb25zdHJ1Y3RvclJldHVybiIsIl9pc05hdGl2ZVJlZmxlY3RDb25zdHJ1Y3QiLCJSZWZsZWN0IiwiY29uc3RydWN0IiwiY29uc3RydWN0b3IiLCJfdHlwZW9mIiwiX2Fzc2VydFRoaXNJbml0aWFsaXplZCIsIlJlZmVyZW5jZUVycm9yIiwiQm9vbGVhbiIsInZhbHVlT2YiLCJfaW5oZXJpdHMiLCJfc2V0UHJvdG90eXBlT2YiLCJfdG9QcmltaXRpdmUiLCJ0b1ByaW1pdGl2ZSIsIlN0cmluZyIsIk51bWJlciIsIkNvbnRyb2xsZXIiLCJfZGVmYXVsdCIsIl9Db250cm9sbGVyIiwiY29ubmVjdCIsIl90aGlzIiwicmVxdWVzdCIsInNldEJ1c3kiLCJlcnJvclRhcmdldCIsInRleHRDb250ZW50IiwidGltZXIiLCJ3aW5kb3ciLCJzZXRJbnRlcnZhbCIsInJlZnJlc2giLCJkaXNjb25uZWN0IiwiX3RoaXMkcmVxdWVzdCIsImNsZWFySW50ZXJ2YWwiLCJhYm9ydCIsImRvY3VtZW50IiwiaGlkZGVuIiwibG9hZCIsInBvbGxwYXRoVmFsdWUiLCJpbmNyZWFzZSIsImNoYW5nZSIsImluY3JwYXRoVmFsdWUiLCJkZWNyZWFzZSIsImRlY3JwYXRoVmFsdWUiLCJwYXRoIiwiX3RoaXMkcmVxdWVzdDIiLCJidXN5IiwiX2xvYWQiLCJfY2FsbGVlIiwibWV0aG9kIiwidGltZW91dCIsInJlc3BvbnNlIiwiZGF0YSIsIl9hcmdzIiwiX3QiLCJfY29udGV4dCIsInVuZGVmaW5lZCIsIkFib3J0Q29udHJvbGxlciIsInNldFRpbWVvdXQiLCJmZXRjaCIsImNhY2hlIiwiY3JlZGVudGlhbHMiLCJzaWduYWwiLCJoZWFkZXJzIiwiQWNjZXB0IiwiY3NyZlZhbHVlIiwib2siLCJyZWRpcmVjdGVkIiwiRXJyb3IiLCJqc29uIiwiaXNTYWZlSW50ZWdlciIsInZhbHVlVGFyZ2V0IiwiY2xlYXJUaW1lb3V0IiwiX3giLCJlbGVtZW50Iiwic2V0QXR0cmlidXRlIiwiYnV0dG9uVGFyZ2V0cyIsImJ1dHRvbiIsImRpc2FibGVkIiwiaW5jcnBhdGgiLCJkZWNycGF0aCIsInBvbGxwYXRoIiwiY3NyZiIsImRlZmF1bHQiXSwic291cmNlUm9vdCI6IiJ9