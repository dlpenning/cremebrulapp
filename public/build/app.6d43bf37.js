(self["webpackChunk"] = self["webpackChunk"] || []).push([["app"],{

/***/ "./assets/app.js":
/*!***********************!*\
  !*** ./assets/app.js ***!
  \***********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _bootstrap_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./bootstrap.js */ "./assets/bootstrap.js");
/* harmony import */ var _styles_app_css__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./styles/app.css */ "./assets/styles/app.css");

/*
 * Welcome to your app's main JavaScript file!
 *
 * We recommend including the built version of this JavaScript file
 * (and its CSS file) in your base layout (base.html.twig).
 */

// any CSS you import will output into a single css file (app.css in this case)


/***/ }),

/***/ "./assets/bootstrap.js":
/*!*****************************!*\
  !*** ./assets/bootstrap.js ***!
  \*****************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   app: () => (/* binding */ app)
/* harmony export */ });
/* harmony import */ var _symfony_stimulus_bridge__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @symfony/stimulus-bridge */ "./node_modules/@symfony/stimulus-bridge/dist/index.js");


// Registers Stimulus controllers from controllers.json and in the controllers/ directory
var app = (0,_symfony_stimulus_bridge__WEBPACK_IMPORTED_MODULE_0__.startStimulusApp)(__webpack_require__("./assets/controllers sync recursive ./node_modules/@symfony/stimulus-bridge/lazy-controller-loader.js! \\.[jt]sx?$"));
// register any custom, 3rd party controllers here
// app.register('some_controller_name', SomeImportedController);

/***/ }),

/***/ "./assets/controllers sync recursive ./node_modules/@symfony/stimulus-bridge/lazy-controller-loader.js! \\.[jt]sx?$":
/*!****************************************************************************************************************!*\
  !*** ./assets/controllers/ sync ./node_modules/@symfony/stimulus-bridge/lazy-controller-loader.js! \.[jt]sx?$ ***!
  \****************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

var map = {
	"./bingo_card_controller.js": "./node_modules/@symfony/stimulus-bridge/lazy-controller-loader.js!./assets/controllers/bingo_card_controller.js",
	"./bingo_editor_controller.js": "./node_modules/@symfony/stimulus-bridge/lazy-controller-loader.js!./assets/controllers/bingo_editor_controller.js",
	"./csrf_protection_controller.js": "./node_modules/@symfony/stimulus-bridge/lazy-controller-loader.js!./assets/controllers/csrf_protection_controller.js",
	"./hello_controller.js": "./node_modules/@symfony/stimulus-bridge/lazy-controller-loader.js!./assets/controllers/hello_controller.js",
	"./page_loading_controller.js": "./node_modules/@symfony/stimulus-bridge/lazy-controller-loader.js!./assets/controllers/page_loading_controller.js",
	"./profile_picture_controller.js": "./node_modules/@symfony/stimulus-bridge/lazy-controller-loader.js!./assets/controllers/profile_picture_controller.js",
	"./stat_controls_controller.js": "./node_modules/@symfony/stimulus-bridge/lazy-controller-loader.js!./assets/controllers/stat_controls_controller.js"
};


function webpackContext(req) {
	var id = webpackContextResolve(req);
	return __webpack_require__(id);
}
function webpackContextResolve(req) {
	if(!__webpack_require__.o(map, req)) {
		var e = new Error("Cannot find module '" + req + "'");
		e.code = 'MODULE_NOT_FOUND';
		throw e;
	}
	return map[req];
}
webpackContext.keys = function webpackContextKeys() {
	return Object.keys(map);
};
webpackContext.resolve = webpackContextResolve;
module.exports = webpackContext;
webpackContext.id = "./assets/controllers sync recursive ./node_modules/@symfony/stimulus-bridge/lazy-controller-loader.js! \\.[jt]sx?$";

/***/ }),

/***/ "./assets/styles/app.css":
/*!*******************************!*\
  !*** ./assets/styles/app.css ***!
  \*******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "./node_modules/@symfony/stimulus-bridge/dist/webpack/loader.js!./assets/controllers.json":
/*!************************************************************************************************!*\
  !*** ./node_modules/@symfony/stimulus-bridge/dist/webpack/loader.js!./assets/controllers.json ***!
  \************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _symfony_ux_turbo_dist_turbo_controller_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @symfony/ux-turbo/dist/turbo_controller.js */ "./vendor/symfony/ux-turbo/assets/dist/turbo_controller.js");

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  'symfony--ux-turbo--turbo-core': _symfony_ux_turbo_dist_turbo_controller_js__WEBPACK_IMPORTED_MODULE_0__["default"],
});

/***/ }),

/***/ "./node_modules/@symfony/stimulus-bridge/lazy-controller-loader.js!./assets/controllers/bingo_card_controller.js":
/*!***********************************************************************************************************************!*\
  !*** ./node_modules/@symfony/stimulus-bridge/lazy-controller-loader.js!./assets/controllers/bingo_card_controller.js ***!
  \***********************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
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
/* harmony import */ var core_js_modules_es_array_every_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! core-js/modules/es.array.every.js */ "./node_modules/core-js/modules/es.array.every.js");
/* harmony import */ var core_js_modules_es_array_every_js__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_every_js__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var core_js_modules_es_array_filter_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! core-js/modules/es.array.filter.js */ "./node_modules/core-js/modules/es.array.filter.js");
/* harmony import */ var core_js_modules_es_array_filter_js__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_filter_js__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var core_js_modules_es_array_find_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! core-js/modules/es.array.find.js */ "./node_modules/core-js/modules/es.array.find.js");
/* harmony import */ var core_js_modules_es_array_find_js__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_find_js__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var core_js_modules_es_array_for_each_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! core-js/modules/es.array.for-each.js */ "./node_modules/core-js/modules/es.array.for-each.js");
/* harmony import */ var core_js_modules_es_array_for_each_js__WEBPACK_IMPORTED_MODULE_9___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_for_each_js__WEBPACK_IMPORTED_MODULE_9__);
/* harmony import */ var core_js_modules_es_array_from_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! core-js/modules/es.array.from.js */ "./node_modules/core-js/modules/es.array.from.js");
/* harmony import */ var core_js_modules_es_array_from_js__WEBPACK_IMPORTED_MODULE_10___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_from_js__WEBPACK_IMPORTED_MODULE_10__);
/* harmony import */ var core_js_modules_es_array_is_array_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! core-js/modules/es.array.is-array.js */ "./node_modules/core-js/modules/es.array.is-array.js");
/* harmony import */ var core_js_modules_es_array_is_array_js__WEBPACK_IMPORTED_MODULE_11___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_is_array_js__WEBPACK_IMPORTED_MODULE_11__);
/* harmony import */ var core_js_modules_es_array_iterator_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! core-js/modules/es.array.iterator.js */ "./node_modules/core-js/modules/es.array.iterator.js");
/* harmony import */ var core_js_modules_es_array_iterator_js__WEBPACK_IMPORTED_MODULE_12___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_iterator_js__WEBPACK_IMPORTED_MODULE_12__);
/* harmony import */ var core_js_modules_es_array_map_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! core-js/modules/es.array.map.js */ "./node_modules/core-js/modules/es.array.map.js");
/* harmony import */ var core_js_modules_es_array_map_js__WEBPACK_IMPORTED_MODULE_13___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_map_js__WEBPACK_IMPORTED_MODULE_13__);
/* harmony import */ var core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! core-js/modules/es.array.push.js */ "./node_modules/core-js/modules/es.array.push.js");
/* harmony import */ var core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_14___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_14__);
/* harmony import */ var core_js_modules_es_array_slice_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! core-js/modules/es.array.slice.js */ "./node_modules/core-js/modules/es.array.slice.js");
/* harmony import */ var core_js_modules_es_array_slice_js__WEBPACK_IMPORTED_MODULE_15___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_slice_js__WEBPACK_IMPORTED_MODULE_15__);
/* harmony import */ var core_js_modules_es_array_some_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! core-js/modules/es.array.some.js */ "./node_modules/core-js/modules/es.array.some.js");
/* harmony import */ var core_js_modules_es_array_some_js__WEBPACK_IMPORTED_MODULE_16___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_some_js__WEBPACK_IMPORTED_MODULE_16__);
/* harmony import */ var core_js_modules_es_date_to_primitive_js__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! core-js/modules/es.date.to-primitive.js */ "./node_modules/core-js/modules/es.date.to-primitive.js");
/* harmony import */ var core_js_modules_es_date_to_primitive_js__WEBPACK_IMPORTED_MODULE_17___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_date_to_primitive_js__WEBPACK_IMPORTED_MODULE_17__);
/* harmony import */ var core_js_modules_es_date_to_string_js__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! core-js/modules/es.date.to-string.js */ "./node_modules/core-js/modules/es.date.to-string.js");
/* harmony import */ var core_js_modules_es_date_to_string_js__WEBPACK_IMPORTED_MODULE_18___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_date_to_string_js__WEBPACK_IMPORTED_MODULE_18__);
/* harmony import */ var core_js_modules_es_function_bind_js__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! core-js/modules/es.function.bind.js */ "./node_modules/core-js/modules/es.function.bind.js");
/* harmony import */ var core_js_modules_es_function_bind_js__WEBPACK_IMPORTED_MODULE_19___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_function_bind_js__WEBPACK_IMPORTED_MODULE_19__);
/* harmony import */ var core_js_modules_es_function_name_js__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! core-js/modules/es.function.name.js */ "./node_modules/core-js/modules/es.function.name.js");
/* harmony import */ var core_js_modules_es_function_name_js__WEBPACK_IMPORTED_MODULE_20___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_function_name_js__WEBPACK_IMPORTED_MODULE_20__);
/* harmony import */ var core_js_modules_es_number_constructor_js__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! core-js/modules/es.number.constructor.js */ "./node_modules/core-js/modules/es.number.constructor.js");
/* harmony import */ var core_js_modules_es_number_constructor_js__WEBPACK_IMPORTED_MODULE_21___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_number_constructor_js__WEBPACK_IMPORTED_MODULE_21__);
/* harmony import */ var core_js_modules_es_number_is_safe_integer_js__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! core-js/modules/es.number.is-safe-integer.js */ "./node_modules/core-js/modules/es.number.is-safe-integer.js");
/* harmony import */ var core_js_modules_es_number_is_safe_integer_js__WEBPACK_IMPORTED_MODULE_22___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_number_is_safe_integer_js__WEBPACK_IMPORTED_MODULE_22__);
/* harmony import */ var core_js_modules_es_object_create_js__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! core-js/modules/es.object.create.js */ "./node_modules/core-js/modules/es.object.create.js");
/* harmony import */ var core_js_modules_es_object_create_js__WEBPACK_IMPORTED_MODULE_23___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_create_js__WEBPACK_IMPORTED_MODULE_23__);
/* harmony import */ var core_js_modules_es_object_define_properties_js__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! core-js/modules/es.object.define-properties.js */ "./node_modules/core-js/modules/es.object.define-properties.js");
/* harmony import */ var core_js_modules_es_object_define_properties_js__WEBPACK_IMPORTED_MODULE_24___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_define_properties_js__WEBPACK_IMPORTED_MODULE_24__);
/* harmony import */ var core_js_modules_es_object_define_property_js__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! core-js/modules/es.object.define-property.js */ "./node_modules/core-js/modules/es.object.define-property.js");
/* harmony import */ var core_js_modules_es_object_define_property_js__WEBPACK_IMPORTED_MODULE_25___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_define_property_js__WEBPACK_IMPORTED_MODULE_25__);
/* harmony import */ var core_js_modules_es_object_get_own_property_descriptor_js__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! core-js/modules/es.object.get-own-property-descriptor.js */ "./node_modules/core-js/modules/es.object.get-own-property-descriptor.js");
/* harmony import */ var core_js_modules_es_object_get_own_property_descriptor_js__WEBPACK_IMPORTED_MODULE_26___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_get_own_property_descriptor_js__WEBPACK_IMPORTED_MODULE_26__);
/* harmony import */ var core_js_modules_es_object_get_own_property_descriptors_js__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! core-js/modules/es.object.get-own-property-descriptors.js */ "./node_modules/core-js/modules/es.object.get-own-property-descriptors.js");
/* harmony import */ var core_js_modules_es_object_get_own_property_descriptors_js__WEBPACK_IMPORTED_MODULE_27___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_get_own_property_descriptors_js__WEBPACK_IMPORTED_MODULE_27__);
/* harmony import */ var core_js_modules_es_object_get_prototype_of_js__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! core-js/modules/es.object.get-prototype-of.js */ "./node_modules/core-js/modules/es.object.get-prototype-of.js");
/* harmony import */ var core_js_modules_es_object_get_prototype_of_js__WEBPACK_IMPORTED_MODULE_28___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_get_prototype_of_js__WEBPACK_IMPORTED_MODULE_28__);
/* harmony import */ var core_js_modules_es_object_keys_js__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! core-js/modules/es.object.keys.js */ "./node_modules/core-js/modules/es.object.keys.js");
/* harmony import */ var core_js_modules_es_object_keys_js__WEBPACK_IMPORTED_MODULE_29___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_keys_js__WEBPACK_IMPORTED_MODULE_29__);
/* harmony import */ var core_js_modules_es_object_proto_js__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! core-js/modules/es.object.proto.js */ "./node_modules/core-js/modules/es.object.proto.js");
/* harmony import */ var core_js_modules_es_object_proto_js__WEBPACK_IMPORTED_MODULE_30___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_proto_js__WEBPACK_IMPORTED_MODULE_30__);
/* harmony import */ var core_js_modules_es_object_set_prototype_of_js__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! core-js/modules/es.object.set-prototype-of.js */ "./node_modules/core-js/modules/es.object.set-prototype-of.js");
/* harmony import */ var core_js_modules_es_object_set_prototype_of_js__WEBPACK_IMPORTED_MODULE_31___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_set_prototype_of_js__WEBPACK_IMPORTED_MODULE_31__);
/* harmony import */ var core_js_modules_es_object_to_string_js__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(/*! core-js/modules/es.object.to-string.js */ "./node_modules/core-js/modules/es.object.to-string.js");
/* harmony import */ var core_js_modules_es_object_to_string_js__WEBPACK_IMPORTED_MODULE_32___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_to_string_js__WEBPACK_IMPORTED_MODULE_32__);
/* harmony import */ var core_js_modules_es_promise_js__WEBPACK_IMPORTED_MODULE_33__ = __webpack_require__(/*! core-js/modules/es.promise.js */ "./node_modules/core-js/modules/es.promise.js");
/* harmony import */ var core_js_modules_es_promise_js__WEBPACK_IMPORTED_MODULE_33___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_promise_js__WEBPACK_IMPORTED_MODULE_33__);
/* harmony import */ var core_js_modules_es_reflect_construct_js__WEBPACK_IMPORTED_MODULE_34__ = __webpack_require__(/*! core-js/modules/es.reflect.construct.js */ "./node_modules/core-js/modules/es.reflect.construct.js");
/* harmony import */ var core_js_modules_es_reflect_construct_js__WEBPACK_IMPORTED_MODULE_34___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_reflect_construct_js__WEBPACK_IMPORTED_MODULE_34__);
/* harmony import */ var core_js_modules_es_regexp_exec_js__WEBPACK_IMPORTED_MODULE_35__ = __webpack_require__(/*! core-js/modules/es.regexp.exec.js */ "./node_modules/core-js/modules/es.regexp.exec.js");
/* harmony import */ var core_js_modules_es_regexp_exec_js__WEBPACK_IMPORTED_MODULE_35___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_regexp_exec_js__WEBPACK_IMPORTED_MODULE_35__);
/* harmony import */ var core_js_modules_es_regexp_test_js__WEBPACK_IMPORTED_MODULE_36__ = __webpack_require__(/*! core-js/modules/es.regexp.test.js */ "./node_modules/core-js/modules/es.regexp.test.js");
/* harmony import */ var core_js_modules_es_regexp_test_js__WEBPACK_IMPORTED_MODULE_36___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_regexp_test_js__WEBPACK_IMPORTED_MODULE_36__);
/* harmony import */ var core_js_modules_es_regexp_to_string_js__WEBPACK_IMPORTED_MODULE_37__ = __webpack_require__(/*! core-js/modules/es.regexp.to-string.js */ "./node_modules/core-js/modules/es.regexp.to-string.js");
/* harmony import */ var core_js_modules_es_regexp_to_string_js__WEBPACK_IMPORTED_MODULE_37___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_regexp_to_string_js__WEBPACK_IMPORTED_MODULE_37__);
/* harmony import */ var core_js_modules_es_set_js__WEBPACK_IMPORTED_MODULE_38__ = __webpack_require__(/*! core-js/modules/es.set.js */ "./node_modules/core-js/modules/es.set.js");
/* harmony import */ var core_js_modules_es_set_js__WEBPACK_IMPORTED_MODULE_38___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_set_js__WEBPACK_IMPORTED_MODULE_38__);
/* harmony import */ var core_js_modules_es_set_difference_v2_js__WEBPACK_IMPORTED_MODULE_39__ = __webpack_require__(/*! core-js/modules/es.set.difference.v2.js */ "./node_modules/core-js/modules/es.set.difference.v2.js");
/* harmony import */ var core_js_modules_es_set_difference_v2_js__WEBPACK_IMPORTED_MODULE_39___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_set_difference_v2_js__WEBPACK_IMPORTED_MODULE_39__);
/* harmony import */ var core_js_modules_es_set_intersection_v2_js__WEBPACK_IMPORTED_MODULE_40__ = __webpack_require__(/*! core-js/modules/es.set.intersection.v2.js */ "./node_modules/core-js/modules/es.set.intersection.v2.js");
/* harmony import */ var core_js_modules_es_set_intersection_v2_js__WEBPACK_IMPORTED_MODULE_40___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_set_intersection_v2_js__WEBPACK_IMPORTED_MODULE_40__);
/* harmony import */ var core_js_modules_es_set_is_disjoint_from_v2_js__WEBPACK_IMPORTED_MODULE_41__ = __webpack_require__(/*! core-js/modules/es.set.is-disjoint-from.v2.js */ "./node_modules/core-js/modules/es.set.is-disjoint-from.v2.js");
/* harmony import */ var core_js_modules_es_set_is_disjoint_from_v2_js__WEBPACK_IMPORTED_MODULE_41___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_set_is_disjoint_from_v2_js__WEBPACK_IMPORTED_MODULE_41__);
/* harmony import */ var core_js_modules_es_set_is_subset_of_v2_js__WEBPACK_IMPORTED_MODULE_42__ = __webpack_require__(/*! core-js/modules/es.set.is-subset-of.v2.js */ "./node_modules/core-js/modules/es.set.is-subset-of.v2.js");
/* harmony import */ var core_js_modules_es_set_is_subset_of_v2_js__WEBPACK_IMPORTED_MODULE_42___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_set_is_subset_of_v2_js__WEBPACK_IMPORTED_MODULE_42__);
/* harmony import */ var core_js_modules_es_set_is_superset_of_v2_js__WEBPACK_IMPORTED_MODULE_43__ = __webpack_require__(/*! core-js/modules/es.set.is-superset-of.v2.js */ "./node_modules/core-js/modules/es.set.is-superset-of.v2.js");
/* harmony import */ var core_js_modules_es_set_is_superset_of_v2_js__WEBPACK_IMPORTED_MODULE_43___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_set_is_superset_of_v2_js__WEBPACK_IMPORTED_MODULE_43__);
/* harmony import */ var core_js_modules_es_set_symmetric_difference_v2_js__WEBPACK_IMPORTED_MODULE_44__ = __webpack_require__(/*! core-js/modules/es.set.symmetric-difference.v2.js */ "./node_modules/core-js/modules/es.set.symmetric-difference.v2.js");
/* harmony import */ var core_js_modules_es_set_symmetric_difference_v2_js__WEBPACK_IMPORTED_MODULE_44___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_set_symmetric_difference_v2_js__WEBPACK_IMPORTED_MODULE_44__);
/* harmony import */ var core_js_modules_es_set_union_v2_js__WEBPACK_IMPORTED_MODULE_45__ = __webpack_require__(/*! core-js/modules/es.set.union.v2.js */ "./node_modules/core-js/modules/es.set.union.v2.js");
/* harmony import */ var core_js_modules_es_set_union_v2_js__WEBPACK_IMPORTED_MODULE_45___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_set_union_v2_js__WEBPACK_IMPORTED_MODULE_45__);
/* harmony import */ var core_js_modules_es_string_iterator_js__WEBPACK_IMPORTED_MODULE_46__ = __webpack_require__(/*! core-js/modules/es.string.iterator.js */ "./node_modules/core-js/modules/es.string.iterator.js");
/* harmony import */ var core_js_modules_es_string_iterator_js__WEBPACK_IMPORTED_MODULE_46___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_string_iterator_js__WEBPACK_IMPORTED_MODULE_46__);
/* harmony import */ var core_js_modules_esnext_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_47__ = __webpack_require__(/*! core-js/modules/esnext.iterator.constructor.js */ "./node_modules/core-js/modules/esnext.iterator.constructor.js");
/* harmony import */ var core_js_modules_esnext_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_47___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_esnext_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_47__);
/* harmony import */ var core_js_modules_esnext_iterator_every_js__WEBPACK_IMPORTED_MODULE_48__ = __webpack_require__(/*! core-js/modules/esnext.iterator.every.js */ "./node_modules/core-js/modules/esnext.iterator.every.js");
/* harmony import */ var core_js_modules_esnext_iterator_every_js__WEBPACK_IMPORTED_MODULE_48___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_esnext_iterator_every_js__WEBPACK_IMPORTED_MODULE_48__);
/* harmony import */ var core_js_modules_esnext_iterator_filter_js__WEBPACK_IMPORTED_MODULE_49__ = __webpack_require__(/*! core-js/modules/esnext.iterator.filter.js */ "./node_modules/core-js/modules/esnext.iterator.filter.js");
/* harmony import */ var core_js_modules_esnext_iterator_filter_js__WEBPACK_IMPORTED_MODULE_49___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_esnext_iterator_filter_js__WEBPACK_IMPORTED_MODULE_49__);
/* harmony import */ var core_js_modules_esnext_iterator_find_js__WEBPACK_IMPORTED_MODULE_50__ = __webpack_require__(/*! core-js/modules/esnext.iterator.find.js */ "./node_modules/core-js/modules/esnext.iterator.find.js");
/* harmony import */ var core_js_modules_esnext_iterator_find_js__WEBPACK_IMPORTED_MODULE_50___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_esnext_iterator_find_js__WEBPACK_IMPORTED_MODULE_50__);
/* harmony import */ var core_js_modules_esnext_iterator_for_each_js__WEBPACK_IMPORTED_MODULE_51__ = __webpack_require__(/*! core-js/modules/esnext.iterator.for-each.js */ "./node_modules/core-js/modules/esnext.iterator.for-each.js");
/* harmony import */ var core_js_modules_esnext_iterator_for_each_js__WEBPACK_IMPORTED_MODULE_51___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_esnext_iterator_for_each_js__WEBPACK_IMPORTED_MODULE_51__);
/* harmony import */ var core_js_modules_esnext_iterator_map_js__WEBPACK_IMPORTED_MODULE_52__ = __webpack_require__(/*! core-js/modules/esnext.iterator.map.js */ "./node_modules/core-js/modules/esnext.iterator.map.js");
/* harmony import */ var core_js_modules_esnext_iterator_map_js__WEBPACK_IMPORTED_MODULE_52___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_esnext_iterator_map_js__WEBPACK_IMPORTED_MODULE_52__);
/* harmony import */ var core_js_modules_esnext_iterator_some_js__WEBPACK_IMPORTED_MODULE_53__ = __webpack_require__(/*! core-js/modules/esnext.iterator.some.js */ "./node_modules/core-js/modules/esnext.iterator.some.js");
/* harmony import */ var core_js_modules_esnext_iterator_some_js__WEBPACK_IMPORTED_MODULE_53___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_esnext_iterator_some_js__WEBPACK_IMPORTED_MODULE_53__);
/* harmony import */ var core_js_modules_web_dom_collections_for_each_js__WEBPACK_IMPORTED_MODULE_54__ = __webpack_require__(/*! core-js/modules/web.dom-collections.for-each.js */ "./node_modules/core-js/modules/web.dom-collections.for-each.js");
/* harmony import */ var core_js_modules_web_dom_collections_for_each_js__WEBPACK_IMPORTED_MODULE_54___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_web_dom_collections_for_each_js__WEBPACK_IMPORTED_MODULE_54__);
/* harmony import */ var core_js_modules_web_dom_collections_iterator_js__WEBPACK_IMPORTED_MODULE_55__ = __webpack_require__(/*! core-js/modules/web.dom-collections.iterator.js */ "./node_modules/core-js/modules/web.dom-collections.iterator.js");
/* harmony import */ var core_js_modules_web_dom_collections_iterator_js__WEBPACK_IMPORTED_MODULE_55___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_web_dom_collections_iterator_js__WEBPACK_IMPORTED_MODULE_55__);
/* harmony import */ var core_js_modules_web_timers_js__WEBPACK_IMPORTED_MODULE_56__ = __webpack_require__(/*! core-js/modules/web.timers.js */ "./node_modules/core-js/modules/web.timers.js");
/* harmony import */ var core_js_modules_web_timers_js__WEBPACK_IMPORTED_MODULE_56___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_web_timers_js__WEBPACK_IMPORTED_MODULE_56__);
/* harmony import */ var _hotwired_stimulus__WEBPACK_IMPORTED_MODULE_57__ = __webpack_require__(/*! @hotwired/stimulus */ "./node_modules/@hotwired/stimulus/dist/stimulus.js");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regeneratorValues(e) { if (null != e) { var t = e["function" == typeof Symbol && Symbol.iterator || "@@iterator"], r = 0; if (t) return t.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) return { next: function next() { return e && r >= e.length && (e = void 0), { value: e && e[r++], done: !e }; } }; } throw new TypeError(_typeof(e) + " is not iterable"); }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { if (r) i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n;else { var o = function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); }; o("next", 0), o("throw", 1), o("return", 2); } }, _regeneratorDefine2(e, r, n, t); }
function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t["return"] || t["return"](); } finally { if (u) throw o; } } }; }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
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

var _default = /*#__PURE__*/function (_Controller) {
  function _default() {
    _classCallCheck(this, _default);
    return _callSuper(this, _default, arguments);
  }
  _inherits(_default, _Controller);
  return _createClass(_default, [{
    key: "connect",
    value: function connect() {
      var _this = this,
        _document$fonts;
      this.request = null;
      this.playersHtml = null;
      this.setBusy(false);
      this.timer = window.setInterval(function () {
        return _this.refresh();
      }, 2000);
      this.resizeObserver = new ResizeObserver(function () {
        return _this.fitText();
      });
      this.resizeObserver.observe(this.element);
      this.fitText();
      (_document$fonts = document.fonts) === null || _document$fonts === void 0 || _document$fonts.ready.then(function () {
        if (_this.element.isConnected) _this.fitText();
      });
      this.refresh();
    }
  }, {
    key: "disconnect",
    value: function disconnect() {
      var _this$request;
      window.clearInterval(this.timer);
      this.resizeObserver.disconnect();
      (_this$request = this.request) === null || _this$request === void 0 || _this$request.abort();
      this.request = null;
    }
  }, {
    key: "refresh",
    value: function refresh() {
      if (!document.hidden && !this.request) return this.load(this.pollpathValue);
    }
  }, {
    key: "toggle",
    value: function toggle(event) {
      var _this$request2;
      if (this.busy) return;
      (_this$request2 = this.request) === null || _this$request2 === void 0 || _this$request2.abort();
      this.setBusy(true);
      return this.load(event.currentTarget.dataset.togglePath, 'POST');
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
          _iterator,
          _step,
          _loop,
          hasBingo,
          bingoText,
          _args2 = arguments,
          _t,
          _t2;
        return _regenerator().w(function (_context2) {
          while (1) switch (_context2.n) {
            case 0:
              method = _args2.length > 1 && _args2[1] !== undefined ? _args2[1] : 'GET';
              request = new AbortController();
              this.request = request;
              timeout = window.setTimeout(function () {
                return request.abort();
              }, 10000);
              _context2.p = 1;
              _context2.n = 2;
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
              response = _context2.v;
              if (!(!response.ok || response.redirected)) {
                _context2.n = 3;
                break;
              }
              throw new Error('Bingo request failed');
            case 3:
              _context2.n = 4;
              return response.json();
            case 4:
              data = _context2.v;
              if (!(!Array.isArray(data.options) || data.options.length !== this.squareTargets.length || !data.options.every(function (option) {
                return Number.isSafeInteger(option.id) && typeof option.text === 'string' && typeof option.crossedOff === 'boolean';
              }) || new Set(data.options.map(function (option) {
                return option.id;
              })).size !== this.squareTargets.length || !this.squareTargets.every(function (square) {
                return data.options.some(function (option) {
                  return option.id === Number(square.dataset.optionId);
                });
              }) || !Number.isSafeInteger(data.bingoCount) || data.bingoCount < 0 || data.bingoCount > 12 || !Number.isSafeInteger(data.distanceToBingo) || data.distanceToBingo < 0 || data.distanceToBingo > 5 || typeof data.playersHtml !== 'string')) {
                _context2.n = 5;
                break;
              }
              throw new Error('Invalid bingo response');
            case 5:
              if (!(this.request === request)) {
                _context2.n = 13;
                break;
              }
              _iterator = _createForOfIteratorHelper(this.squareTargets);
              _context2.p = 6;
              _loop = /*#__PURE__*/_regenerator().m(function _loop() {
                var square, option;
                return _regenerator().w(function (_context) {
                  while (1) switch (_context.n) {
                    case 0:
                      square = _step.value;
                      option = data.options.find(function (item) {
                        return item.id === Number(square.dataset.optionId);
                      });
                      square.setAttribute('aria-pressed', String(option.crossedOff));
                      square.title = option.text;
                      square.querySelector('[data-bingo-card-label]').textContent = option.text;
                    case 1:
                      return _context.a(2);
                  }
                }, _loop);
              });
              _iterator.s();
            case 7:
              if ((_step = _iterator.n()).done) {
                _context2.n = 9;
                break;
              }
              return _context2.d(_regeneratorValues(_loop()), 8);
            case 8:
              _context2.n = 7;
              break;
            case 9:
              _context2.n = 11;
              break;
            case 10:
              _context2.p = 10;
              _t = _context2.v;
              _iterator.e(_t);
            case 11:
              _context2.p = 11;
              _iterator.f();
              return _context2.f(11);
            case 12:
              hasBingo = data.bingoCount > 0;
              bingoText = hasBingo ? "BINGO".concat(data.bingoCount > 1 ? " x".concat(data.bingoCount) : '') : '';
              if (this.bingoTarget.textContent !== bingoText) this.bingoTarget.textContent = bingoText;
              this.bingoTarget.classList.toggle('hidden', !hasBingo);
              this.distanceTarget.textContent = "".concat(data.distanceToBingo, " tot Bingo");
              this.distanceTarget.classList.toggle('hidden', hasBingo);
              // This fragment is rendered by Twig, which escapes all player names.
              if (this.playersHtml !== data.playersHtml) {
                this.playersTarget.innerHTML = data.playersHtml;
                this.playersHtml = data.playersHtml;
              }
              this.fitText();
              this.errorTarget.textContent = '';
            case 13:
              _context2.n = 15;
              break;
            case 14:
              _context2.p = 14;
              _t2 = _context2.v;
              if (this.request === request) {
                this.errorTarget.textContent = method === 'POST' ? 'De wijziging kon niet worden bevestigd. De kaart wordt opnieuw opgehaald.' : 'De kaart kon niet worden opgehaald. We proberen het opnieuw.';
              }
            case 15:
              _context2.p = 15;
              window.clearTimeout(timeout);
              if (this.request === request) {
                this.request = null;
                this.setBusy(false);
              }
              return _context2.f(15);
            case 16:
              return _context2.a(2);
          }
        }, _callee, this, [[6, 10, 11, 12], [1, 14, 15, 16]]);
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
      this.squareTargets.forEach(function (square) {
        square.disabled = busy;
      });
    }
  }, {
    key: "fitText",
    value: function fitText() {
      var _iterator2 = _createForOfIteratorHelper(this.squareTargets),
        _step2;
      try {
        for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
          var square = _step2.value;
          var label = square.querySelector('[data-bingo-card-label]');
          if (!label.clientWidth || !label.clientHeight) continue;
          var size = Math.min(16, Math.max(10, square.clientWidth * 0.16));
          label.style.fontSize = "".concat(size, "px");
          while (size > 1 && (label.scrollHeight > label.clientHeight || label.scrollWidth > label.clientWidth)) {
            size -= 0.5;
            label.style.fontSize = "".concat(size, "px");
          }
        }
      } catch (err) {
        _iterator2.e(err);
      } finally {
        _iterator2.f();
      }
    }
  }]);
}(_hotwired_stimulus__WEBPACK_IMPORTED_MODULE_57__.Controller);
_defineProperty(_default, "values", {
  pollpath: String,
  csrf: String
});
_defineProperty(_default, "targets", ['square', 'error', 'bingo', 'distance', 'players']);


/***/ }),

/***/ "./node_modules/@symfony/stimulus-bridge/lazy-controller-loader.js!./assets/controllers/bingo_editor_controller.js":
/*!*************************************************************************************************************************!*\
  !*** ./node_modules/@symfony/stimulus-bridge/lazy-controller-loader.js!./assets/controllers/bingo_editor_controller.js ***!
  \*************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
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
/* harmony import */ var core_js_modules_es_array_at_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! core-js/modules/es.array.at.js */ "./node_modules/core-js/modules/es.array.at.js");
/* harmony import */ var core_js_modules_es_array_at_js__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_at_js__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var core_js_modules_es_array_concat_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! core-js/modules/es.array.concat.js */ "./node_modules/core-js/modules/es.array.concat.js");
/* harmony import */ var core_js_modules_es_array_concat_js__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_concat_js__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var core_js_modules_es_array_filter_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! core-js/modules/es.array.filter.js */ "./node_modules/core-js/modules/es.array.filter.js");
/* harmony import */ var core_js_modules_es_array_filter_js__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_filter_js__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var core_js_modules_es_array_from_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! core-js/modules/es.array.from.js */ "./node_modules/core-js/modules/es.array.from.js");
/* harmony import */ var core_js_modules_es_array_from_js__WEBPACK_IMPORTED_MODULE_9___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_from_js__WEBPACK_IMPORTED_MODULE_9__);
/* harmony import */ var core_js_modules_es_array_is_array_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! core-js/modules/es.array.is-array.js */ "./node_modules/core-js/modules/es.array.is-array.js");
/* harmony import */ var core_js_modules_es_array_is_array_js__WEBPACK_IMPORTED_MODULE_10___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_is_array_js__WEBPACK_IMPORTED_MODULE_10__);
/* harmony import */ var core_js_modules_es_array_iterator_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! core-js/modules/es.array.iterator.js */ "./node_modules/core-js/modules/es.array.iterator.js");
/* harmony import */ var core_js_modules_es_array_iterator_js__WEBPACK_IMPORTED_MODULE_11___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_iterator_js__WEBPACK_IMPORTED_MODULE_11__);
/* harmony import */ var core_js_modules_es_array_map_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! core-js/modules/es.array.map.js */ "./node_modules/core-js/modules/es.array.map.js");
/* harmony import */ var core_js_modules_es_array_map_js__WEBPACK_IMPORTED_MODULE_12___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_map_js__WEBPACK_IMPORTED_MODULE_12__);
/* harmony import */ var core_js_modules_es_array_slice_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! core-js/modules/es.array.slice.js */ "./node_modules/core-js/modules/es.array.slice.js");
/* harmony import */ var core_js_modules_es_array_slice_js__WEBPACK_IMPORTED_MODULE_13___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_slice_js__WEBPACK_IMPORTED_MODULE_13__);
/* harmony import */ var core_js_modules_es_date_to_primitive_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! core-js/modules/es.date.to-primitive.js */ "./node_modules/core-js/modules/es.date.to-primitive.js");
/* harmony import */ var core_js_modules_es_date_to_primitive_js__WEBPACK_IMPORTED_MODULE_14___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_date_to_primitive_js__WEBPACK_IMPORTED_MODULE_14__);
/* harmony import */ var core_js_modules_es_date_to_string_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! core-js/modules/es.date.to-string.js */ "./node_modules/core-js/modules/es.date.to-string.js");
/* harmony import */ var core_js_modules_es_date_to_string_js__WEBPACK_IMPORTED_MODULE_15___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_date_to_string_js__WEBPACK_IMPORTED_MODULE_15__);
/* harmony import */ var core_js_modules_es_function_bind_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! core-js/modules/es.function.bind.js */ "./node_modules/core-js/modules/es.function.bind.js");
/* harmony import */ var core_js_modules_es_function_bind_js__WEBPACK_IMPORTED_MODULE_16___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_function_bind_js__WEBPACK_IMPORTED_MODULE_16__);
/* harmony import */ var core_js_modules_es_function_name_js__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! core-js/modules/es.function.name.js */ "./node_modules/core-js/modules/es.function.name.js");
/* harmony import */ var core_js_modules_es_function_name_js__WEBPACK_IMPORTED_MODULE_17___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_function_name_js__WEBPACK_IMPORTED_MODULE_17__);
/* harmony import */ var core_js_modules_es_number_constructor_js__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! core-js/modules/es.number.constructor.js */ "./node_modules/core-js/modules/es.number.constructor.js");
/* harmony import */ var core_js_modules_es_number_constructor_js__WEBPACK_IMPORTED_MODULE_18___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_number_constructor_js__WEBPACK_IMPORTED_MODULE_18__);
/* harmony import */ var core_js_modules_es_object_create_js__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! core-js/modules/es.object.create.js */ "./node_modules/core-js/modules/es.object.create.js");
/* harmony import */ var core_js_modules_es_object_create_js__WEBPACK_IMPORTED_MODULE_19___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_create_js__WEBPACK_IMPORTED_MODULE_19__);
/* harmony import */ var core_js_modules_es_object_define_property_js__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! core-js/modules/es.object.define-property.js */ "./node_modules/core-js/modules/es.object.define-property.js");
/* harmony import */ var core_js_modules_es_object_define_property_js__WEBPACK_IMPORTED_MODULE_20___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_define_property_js__WEBPACK_IMPORTED_MODULE_20__);
/* harmony import */ var core_js_modules_es_object_get_prototype_of_js__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! core-js/modules/es.object.get-prototype-of.js */ "./node_modules/core-js/modules/es.object.get-prototype-of.js");
/* harmony import */ var core_js_modules_es_object_get_prototype_of_js__WEBPACK_IMPORTED_MODULE_21___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_get_prototype_of_js__WEBPACK_IMPORTED_MODULE_21__);
/* harmony import */ var core_js_modules_es_object_proto_js__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! core-js/modules/es.object.proto.js */ "./node_modules/core-js/modules/es.object.proto.js");
/* harmony import */ var core_js_modules_es_object_proto_js__WEBPACK_IMPORTED_MODULE_22___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_proto_js__WEBPACK_IMPORTED_MODULE_22__);
/* harmony import */ var core_js_modules_es_object_set_prototype_of_js__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! core-js/modules/es.object.set-prototype-of.js */ "./node_modules/core-js/modules/es.object.set-prototype-of.js");
/* harmony import */ var core_js_modules_es_object_set_prototype_of_js__WEBPACK_IMPORTED_MODULE_23___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_set_prototype_of_js__WEBPACK_IMPORTED_MODULE_23__);
/* harmony import */ var core_js_modules_es_object_to_string_js__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! core-js/modules/es.object.to-string.js */ "./node_modules/core-js/modules/es.object.to-string.js");
/* harmony import */ var core_js_modules_es_object_to_string_js__WEBPACK_IMPORTED_MODULE_24___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_to_string_js__WEBPACK_IMPORTED_MODULE_24__);
/* harmony import */ var core_js_modules_es_reflect_construct_js__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! core-js/modules/es.reflect.construct.js */ "./node_modules/core-js/modules/es.reflect.construct.js");
/* harmony import */ var core_js_modules_es_reflect_construct_js__WEBPACK_IMPORTED_MODULE_25___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_reflect_construct_js__WEBPACK_IMPORTED_MODULE_25__);
/* harmony import */ var core_js_modules_es_regexp_exec_js__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! core-js/modules/es.regexp.exec.js */ "./node_modules/core-js/modules/es.regexp.exec.js");
/* harmony import */ var core_js_modules_es_regexp_exec_js__WEBPACK_IMPORTED_MODULE_26___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_regexp_exec_js__WEBPACK_IMPORTED_MODULE_26__);
/* harmony import */ var core_js_modules_es_regexp_test_js__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! core-js/modules/es.regexp.test.js */ "./node_modules/core-js/modules/es.regexp.test.js");
/* harmony import */ var core_js_modules_es_regexp_test_js__WEBPACK_IMPORTED_MODULE_27___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_regexp_test_js__WEBPACK_IMPORTED_MODULE_27__);
/* harmony import */ var core_js_modules_es_regexp_to_string_js__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! core-js/modules/es.regexp.to-string.js */ "./node_modules/core-js/modules/es.regexp.to-string.js");
/* harmony import */ var core_js_modules_es_regexp_to_string_js__WEBPACK_IMPORTED_MODULE_28___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_regexp_to_string_js__WEBPACK_IMPORTED_MODULE_28__);
/* harmony import */ var core_js_modules_es_string_at_alternative_js__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! core-js/modules/es.string.at-alternative.js */ "./node_modules/core-js/modules/es.string.at-alternative.js");
/* harmony import */ var core_js_modules_es_string_at_alternative_js__WEBPACK_IMPORTED_MODULE_29___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_string_at_alternative_js__WEBPACK_IMPORTED_MODULE_29__);
/* harmony import */ var core_js_modules_es_string_iterator_js__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! core-js/modules/es.string.iterator.js */ "./node_modules/core-js/modules/es.string.iterator.js");
/* harmony import */ var core_js_modules_es_string_iterator_js__WEBPACK_IMPORTED_MODULE_30___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_string_iterator_js__WEBPACK_IMPORTED_MODULE_30__);
/* harmony import */ var core_js_modules_es_string_match_js__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! core-js/modules/es.string.match.js */ "./node_modules/core-js/modules/es.string.match.js");
/* harmony import */ var core_js_modules_es_string_match_js__WEBPACK_IMPORTED_MODULE_31___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_string_match_js__WEBPACK_IMPORTED_MODULE_31__);
/* harmony import */ var core_js_modules_es_string_replace_js__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(/*! core-js/modules/es.string.replace.js */ "./node_modules/core-js/modules/es.string.replace.js");
/* harmony import */ var core_js_modules_es_string_replace_js__WEBPACK_IMPORTED_MODULE_32___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_string_replace_js__WEBPACK_IMPORTED_MODULE_32__);
/* harmony import */ var core_js_modules_es_string_replace_all_js__WEBPACK_IMPORTED_MODULE_33__ = __webpack_require__(/*! core-js/modules/es.string.replace-all.js */ "./node_modules/core-js/modules/es.string.replace-all.js");
/* harmony import */ var core_js_modules_es_string_replace_all_js__WEBPACK_IMPORTED_MODULE_33___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_string_replace_all_js__WEBPACK_IMPORTED_MODULE_33__);
/* harmony import */ var core_js_modules_es_string_trim_js__WEBPACK_IMPORTED_MODULE_34__ = __webpack_require__(/*! core-js/modules/es.string.trim.js */ "./node_modules/core-js/modules/es.string.trim.js");
/* harmony import */ var core_js_modules_es_string_trim_js__WEBPACK_IMPORTED_MODULE_34___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_string_trim_js__WEBPACK_IMPORTED_MODULE_34__);
/* harmony import */ var core_js_modules_esnext_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_35__ = __webpack_require__(/*! core-js/modules/esnext.iterator.constructor.js */ "./node_modules/core-js/modules/esnext.iterator.constructor.js");
/* harmony import */ var core_js_modules_esnext_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_35___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_esnext_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_35__);
/* harmony import */ var core_js_modules_esnext_iterator_filter_js__WEBPACK_IMPORTED_MODULE_36__ = __webpack_require__(/*! core-js/modules/esnext.iterator.filter.js */ "./node_modules/core-js/modules/esnext.iterator.filter.js");
/* harmony import */ var core_js_modules_esnext_iterator_filter_js__WEBPACK_IMPORTED_MODULE_36___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_esnext_iterator_filter_js__WEBPACK_IMPORTED_MODULE_36__);
/* harmony import */ var core_js_modules_esnext_iterator_map_js__WEBPACK_IMPORTED_MODULE_37__ = __webpack_require__(/*! core-js/modules/esnext.iterator.map.js */ "./node_modules/core-js/modules/esnext.iterator.map.js");
/* harmony import */ var core_js_modules_esnext_iterator_map_js__WEBPACK_IMPORTED_MODULE_37___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_esnext_iterator_map_js__WEBPACK_IMPORTED_MODULE_37__);
/* harmony import */ var core_js_modules_web_dom_collections_iterator_js__WEBPACK_IMPORTED_MODULE_38__ = __webpack_require__(/*! core-js/modules/web.dom-collections.iterator.js */ "./node_modules/core-js/modules/web.dom-collections.iterator.js");
/* harmony import */ var core_js_modules_web_dom_collections_iterator_js__WEBPACK_IMPORTED_MODULE_38___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_web_dom_collections_iterator_js__WEBPACK_IMPORTED_MODULE_38__);
/* harmony import */ var _hotwired_stimulus__WEBPACK_IMPORTED_MODULE_39__ = __webpack_require__(/*! @hotwired/stimulus */ "./node_modules/@hotwired/stimulus/dist/stimulus.js");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }







































function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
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
      this.saving = false;
      // Never reuse an index after removing a row, including after validation errors.
      this.nextIndex = Math.max.apply(Math, [-1].concat(_toConsumableArray(Array.from(this.listTarget.querySelectorAll('textarea')).map(function (field) {
        var _field$name$match$, _field$name$match;
        return Number((_field$name$match$ = (_field$name$match = field.name.match(/\[options\]\[(\d+)\]/)) === null || _field$name$match === void 0 ? void 0 : _field$name$match[1]) !== null && _field$name$match$ !== void 0 ? _field$name$match$ : -1);
      })))) + 1;
      this.updateCount();
      this.blockUnload = function (event) {
        if (_this.saving) return;
        event.preventDefault();
        event.returnValue = '';
      };
      window.addEventListener('beforeunload', this.blockUnload);
      this.restore = function () {
        _this.saving = false;
      };
      window.addEventListener('pageshow', this.restore);
    }
  }, {
    key: "disconnect",
    value: function disconnect() {
      window.removeEventListener('beforeunload', this.blockUnload);
      window.removeEventListener('pageshow', this.restore);
    }
  }, {
    key: "add",
    value: function add() {
      var _this$rowTargets$at;
      var html = this.prototypeTarget.innerHTML.replaceAll('__name__', String(this.nextIndex++));
      this.listTarget.insertAdjacentHTML('beforeend', html);
      this.updateCount();
      (_this$rowTargets$at = this.rowTargets.at(-1)) === null || _this$rowTargets$at === void 0 || _this$rowTargets$at.querySelector('textarea').focus();
    }
  }, {
    key: "remove",
    value: function remove(event) {
      var _row$nextElementSibli;
      var row = event.currentTarget.closest('[data-bingo-editor-target="row"]');
      var next = (_row$nextElementSibli = row.nextElementSibling) !== null && _row$nextElementSibli !== void 0 ? _row$nextElementSibli : row.previousElementSibling;
      row.remove();
      this.updateCount();
      next === null || next === void 0 || next.querySelector('textarea').focus();
    }
  }, {
    key: "updateCount",
    value: function updateCount() {
      var filled = this.rowTargets.filter(function (row) {
        return row.querySelector('textarea').value.trim() !== '';
      }).length;
      this.countTarget.textContent = "".concat(filled, " / 25 \xB7 ").concat(filled < 25 ? 'Concept' : 'Speelbaar');
    }
  }, {
    key: "save",
    value: function save() {
      // Saving should leave without the unsaved-changes warning.
      this.saving = true;
    }
  }]);
}(_hotwired_stimulus__WEBPACK_IMPORTED_MODULE_39__.Controller);
_defineProperty(_default, "targets", ['list', 'row', 'prototype', 'count', 'notice']);


/***/ }),

/***/ "./node_modules/@symfony/stimulus-bridge/lazy-controller-loader.js!./assets/controllers/csrf_protection_controller.js":
/*!****************************************************************************************************************************!*\
  !*** ./node_modules/@symfony/stimulus-bridge/lazy-controller-loader.js!./assets/controllers/csrf_protection_controller.js ***!
  \****************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ controller)
/* harmony export */ });
/* harmony import */ var _hotwired_stimulus__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @hotwired/stimulus */ "./node_modules/@hotwired/stimulus/dist/stimulus.js");

const controller = class extends _hotwired_stimulus__WEBPACK_IMPORTED_MODULE_0__.Controller {
    constructor(context) {
        super(context);
        this.__stimulusLazyController = true;
    }
    initialize() {
        if (this.application.controllers.find((controller) => {
            return controller.identifier === this.identifier && controller.__stimulusLazyController;
        })) {
            return;
        }
        Promise.all(/*! import() */[__webpack_require__.e("vendors-node_modules_core-js_modules_es_array-buffer_constructor_js-node_modules_core-js_modu-97585a"), __webpack_require__.e("assets_controllers_csrf_protection_controller_js")]).then(__webpack_require__.bind(__webpack_require__, /*! ./assets/controllers/csrf_protection_controller.js */ "./assets/controllers/csrf_protection_controller.js")).then((controller) => {
            this.application.register(this.identifier, controller.default);
        });
    }
};


/***/ }),

/***/ "./node_modules/@symfony/stimulus-bridge/lazy-controller-loader.js!./assets/controllers/hello_controller.js":
/*!******************************************************************************************************************!*\
  !*** ./node_modules/@symfony/stimulus-bridge/lazy-controller-loader.js!./assets/controllers/hello_controller.js ***!
  \******************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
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
/* harmony import */ var core_js_modules_es_array_iterator_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! core-js/modules/es.array.iterator.js */ "./node_modules/core-js/modules/es.array.iterator.js");
/* harmony import */ var core_js_modules_es_array_iterator_js__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_iterator_js__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var core_js_modules_es_date_to_primitive_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! core-js/modules/es.date.to-primitive.js */ "./node_modules/core-js/modules/es.date.to-primitive.js");
/* harmony import */ var core_js_modules_es_date_to_primitive_js__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_date_to_primitive_js__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var core_js_modules_es_function_bind_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! core-js/modules/es.function.bind.js */ "./node_modules/core-js/modules/es.function.bind.js");
/* harmony import */ var core_js_modules_es_function_bind_js__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_function_bind_js__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var core_js_modules_es_number_constructor_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! core-js/modules/es.number.constructor.js */ "./node_modules/core-js/modules/es.number.constructor.js");
/* harmony import */ var core_js_modules_es_number_constructor_js__WEBPACK_IMPORTED_MODULE_9___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_number_constructor_js__WEBPACK_IMPORTED_MODULE_9__);
/* harmony import */ var core_js_modules_es_object_create_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! core-js/modules/es.object.create.js */ "./node_modules/core-js/modules/es.object.create.js");
/* harmony import */ var core_js_modules_es_object_create_js__WEBPACK_IMPORTED_MODULE_10___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_create_js__WEBPACK_IMPORTED_MODULE_10__);
/* harmony import */ var core_js_modules_es_object_define_property_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! core-js/modules/es.object.define-property.js */ "./node_modules/core-js/modules/es.object.define-property.js");
/* harmony import */ var core_js_modules_es_object_define_property_js__WEBPACK_IMPORTED_MODULE_11___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_define_property_js__WEBPACK_IMPORTED_MODULE_11__);
/* harmony import */ var core_js_modules_es_object_get_prototype_of_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! core-js/modules/es.object.get-prototype-of.js */ "./node_modules/core-js/modules/es.object.get-prototype-of.js");
/* harmony import */ var core_js_modules_es_object_get_prototype_of_js__WEBPACK_IMPORTED_MODULE_12___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_get_prototype_of_js__WEBPACK_IMPORTED_MODULE_12__);
/* harmony import */ var core_js_modules_es_object_proto_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! core-js/modules/es.object.proto.js */ "./node_modules/core-js/modules/es.object.proto.js");
/* harmony import */ var core_js_modules_es_object_proto_js__WEBPACK_IMPORTED_MODULE_13___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_proto_js__WEBPACK_IMPORTED_MODULE_13__);
/* harmony import */ var core_js_modules_es_object_set_prototype_of_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! core-js/modules/es.object.set-prototype-of.js */ "./node_modules/core-js/modules/es.object.set-prototype-of.js");
/* harmony import */ var core_js_modules_es_object_set_prototype_of_js__WEBPACK_IMPORTED_MODULE_14___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_set_prototype_of_js__WEBPACK_IMPORTED_MODULE_14__);
/* harmony import */ var core_js_modules_es_object_to_string_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! core-js/modules/es.object.to-string.js */ "./node_modules/core-js/modules/es.object.to-string.js");
/* harmony import */ var core_js_modules_es_object_to_string_js__WEBPACK_IMPORTED_MODULE_15___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_to_string_js__WEBPACK_IMPORTED_MODULE_15__);
/* harmony import */ var core_js_modules_es_reflect_construct_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! core-js/modules/es.reflect.construct.js */ "./node_modules/core-js/modules/es.reflect.construct.js");
/* harmony import */ var core_js_modules_es_reflect_construct_js__WEBPACK_IMPORTED_MODULE_16___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_reflect_construct_js__WEBPACK_IMPORTED_MODULE_16__);
/* harmony import */ var core_js_modules_es_string_iterator_js__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! core-js/modules/es.string.iterator.js */ "./node_modules/core-js/modules/es.string.iterator.js");
/* harmony import */ var core_js_modules_es_string_iterator_js__WEBPACK_IMPORTED_MODULE_17___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_string_iterator_js__WEBPACK_IMPORTED_MODULE_17__);
/* harmony import */ var core_js_modules_web_dom_collections_iterator_js__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! core-js/modules/web.dom-collections.iterator.js */ "./node_modules/core-js/modules/web.dom-collections.iterator.js");
/* harmony import */ var core_js_modules_web_dom_collections_iterator_js__WEBPACK_IMPORTED_MODULE_18___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_web_dom_collections_iterator_js__WEBPACK_IMPORTED_MODULE_18__);
/* harmony import */ var _hotwired_stimulus__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @hotwired/stimulus */ "./node_modules/@hotwired/stimulus/dist/stimulus.js");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }



















function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }


/*
 * This is an example Stimulus controller!
 *
 * Any element with a data-controller="hello" attribute will cause
 * this controller to be executed. The name "hello" comes from the filename:
 * hello_controller.js -> "hello"
 *
 * Delete this file or adapt it for your use!
 */
var _default = /*#__PURE__*/function (_Controller) {
  function _default() {
    _classCallCheck(this, _default);
    return _callSuper(this, _default, arguments);
  }
  _inherits(_default, _Controller);
  return _createClass(_default, [{
    key: "connect",
    value: function connect() {
      this.element.textContent = 'Hello Stimulus! Edit me in assets/controllers/hello_controller.js';
    }
  }]);
}(_hotwired_stimulus__WEBPACK_IMPORTED_MODULE_19__.Controller);


/***/ }),

/***/ "./node_modules/@symfony/stimulus-bridge/lazy-controller-loader.js!./assets/controllers/page_loading_controller.js":
/*!*************************************************************************************************************************!*\
  !*** ./node_modules/@symfony/stimulus-bridge/lazy-controller-loader.js!./assets/controllers/page_loading_controller.js ***!
  \*************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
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
/* harmony import */ var core_js_modules_es_array_iterator_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! core-js/modules/es.array.iterator.js */ "./node_modules/core-js/modules/es.array.iterator.js");
/* harmony import */ var core_js_modules_es_array_iterator_js__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_iterator_js__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var core_js_modules_es_date_to_primitive_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! core-js/modules/es.date.to-primitive.js */ "./node_modules/core-js/modules/es.date.to-primitive.js");
/* harmony import */ var core_js_modules_es_date_to_primitive_js__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_date_to_primitive_js__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var core_js_modules_es_function_bind_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! core-js/modules/es.function.bind.js */ "./node_modules/core-js/modules/es.function.bind.js");
/* harmony import */ var core_js_modules_es_function_bind_js__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_function_bind_js__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var core_js_modules_es_number_constructor_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! core-js/modules/es.number.constructor.js */ "./node_modules/core-js/modules/es.number.constructor.js");
/* harmony import */ var core_js_modules_es_number_constructor_js__WEBPACK_IMPORTED_MODULE_9___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_number_constructor_js__WEBPACK_IMPORTED_MODULE_9__);
/* harmony import */ var core_js_modules_es_object_create_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! core-js/modules/es.object.create.js */ "./node_modules/core-js/modules/es.object.create.js");
/* harmony import */ var core_js_modules_es_object_create_js__WEBPACK_IMPORTED_MODULE_10___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_create_js__WEBPACK_IMPORTED_MODULE_10__);
/* harmony import */ var core_js_modules_es_object_define_property_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! core-js/modules/es.object.define-property.js */ "./node_modules/core-js/modules/es.object.define-property.js");
/* harmony import */ var core_js_modules_es_object_define_property_js__WEBPACK_IMPORTED_MODULE_11___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_define_property_js__WEBPACK_IMPORTED_MODULE_11__);
/* harmony import */ var core_js_modules_es_object_get_prototype_of_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! core-js/modules/es.object.get-prototype-of.js */ "./node_modules/core-js/modules/es.object.get-prototype-of.js");
/* harmony import */ var core_js_modules_es_object_get_prototype_of_js__WEBPACK_IMPORTED_MODULE_12___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_get_prototype_of_js__WEBPACK_IMPORTED_MODULE_12__);
/* harmony import */ var core_js_modules_es_object_proto_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! core-js/modules/es.object.proto.js */ "./node_modules/core-js/modules/es.object.proto.js");
/* harmony import */ var core_js_modules_es_object_proto_js__WEBPACK_IMPORTED_MODULE_13___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_proto_js__WEBPACK_IMPORTED_MODULE_13__);
/* harmony import */ var core_js_modules_es_object_set_prototype_of_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! core-js/modules/es.object.set-prototype-of.js */ "./node_modules/core-js/modules/es.object.set-prototype-of.js");
/* harmony import */ var core_js_modules_es_object_set_prototype_of_js__WEBPACK_IMPORTED_MODULE_14___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_set_prototype_of_js__WEBPACK_IMPORTED_MODULE_14__);
/* harmony import */ var core_js_modules_es_object_to_string_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! core-js/modules/es.object.to-string.js */ "./node_modules/core-js/modules/es.object.to-string.js");
/* harmony import */ var core_js_modules_es_object_to_string_js__WEBPACK_IMPORTED_MODULE_15___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_to_string_js__WEBPACK_IMPORTED_MODULE_15__);
/* harmony import */ var core_js_modules_es_reflect_construct_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! core-js/modules/es.reflect.construct.js */ "./node_modules/core-js/modules/es.reflect.construct.js");
/* harmony import */ var core_js_modules_es_reflect_construct_js__WEBPACK_IMPORTED_MODULE_16___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_reflect_construct_js__WEBPACK_IMPORTED_MODULE_16__);
/* harmony import */ var core_js_modules_es_string_iterator_js__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! core-js/modules/es.string.iterator.js */ "./node_modules/core-js/modules/es.string.iterator.js");
/* harmony import */ var core_js_modules_es_string_iterator_js__WEBPACK_IMPORTED_MODULE_17___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_string_iterator_js__WEBPACK_IMPORTED_MODULE_17__);
/* harmony import */ var core_js_modules_web_dom_collections_iterator_js__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! core-js/modules/web.dom-collections.iterator.js */ "./node_modules/core-js/modules/web.dom-collections.iterator.js");
/* harmony import */ var core_js_modules_web_dom_collections_iterator_js__WEBPACK_IMPORTED_MODULE_18___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_web_dom_collections_iterator_js__WEBPACK_IMPORTED_MODULE_18__);
/* harmony import */ var _hotwired_stimulus__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @hotwired/stimulus */ "./node_modules/@hotwired/stimulus/dist/stimulus.js");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }



















function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }

var _default = /*#__PURE__*/function (_Controller) {
  function _default() {
    _classCallCheck(this, _default);
    return _callSuper(this, _default, arguments);
  }
  _inherits(_default, _Controller);
  return _createClass(_default, [{
    key: "show",
    value: function show() {
      this.element.classList.add('page-loading');
      this.element.setAttribute('aria-busy', 'true');
    }
  }, {
    key: "hide",
    value: function hide() {
      this.element.classList.remove('page-loading');
      this.element.removeAttribute('aria-busy');
    }
  }]);
}(_hotwired_stimulus__WEBPACK_IMPORTED_MODULE_19__.Controller);


/***/ }),

/***/ "./node_modules/@symfony/stimulus-bridge/lazy-controller-loader.js!./assets/controllers/profile_picture_controller.js":
/*!****************************************************************************************************************************!*\
  !*** ./node_modules/@symfony/stimulus-bridge/lazy-controller-loader.js!./assets/controllers/profile_picture_controller.js ***!
  \****************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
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
/* harmony import */ var core_js_modules_es_array_iterator_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! core-js/modules/es.array.iterator.js */ "./node_modules/core-js/modules/es.array.iterator.js");
/* harmony import */ var core_js_modules_es_array_iterator_js__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_iterator_js__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var core_js_modules_es_date_to_primitive_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! core-js/modules/es.date.to-primitive.js */ "./node_modules/core-js/modules/es.date.to-primitive.js");
/* harmony import */ var core_js_modules_es_date_to_primitive_js__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_date_to_primitive_js__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var core_js_modules_es_function_bind_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! core-js/modules/es.function.bind.js */ "./node_modules/core-js/modules/es.function.bind.js");
/* harmony import */ var core_js_modules_es_function_bind_js__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_function_bind_js__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var core_js_modules_es_number_constructor_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! core-js/modules/es.number.constructor.js */ "./node_modules/core-js/modules/es.number.constructor.js");
/* harmony import */ var core_js_modules_es_number_constructor_js__WEBPACK_IMPORTED_MODULE_9___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_number_constructor_js__WEBPACK_IMPORTED_MODULE_9__);
/* harmony import */ var core_js_modules_es_object_create_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! core-js/modules/es.object.create.js */ "./node_modules/core-js/modules/es.object.create.js");
/* harmony import */ var core_js_modules_es_object_create_js__WEBPACK_IMPORTED_MODULE_10___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_create_js__WEBPACK_IMPORTED_MODULE_10__);
/* harmony import */ var core_js_modules_es_object_define_property_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! core-js/modules/es.object.define-property.js */ "./node_modules/core-js/modules/es.object.define-property.js");
/* harmony import */ var core_js_modules_es_object_define_property_js__WEBPACK_IMPORTED_MODULE_11___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_define_property_js__WEBPACK_IMPORTED_MODULE_11__);
/* harmony import */ var core_js_modules_es_object_get_prototype_of_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! core-js/modules/es.object.get-prototype-of.js */ "./node_modules/core-js/modules/es.object.get-prototype-of.js");
/* harmony import */ var core_js_modules_es_object_get_prototype_of_js__WEBPACK_IMPORTED_MODULE_12___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_get_prototype_of_js__WEBPACK_IMPORTED_MODULE_12__);
/* harmony import */ var core_js_modules_es_object_proto_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! core-js/modules/es.object.proto.js */ "./node_modules/core-js/modules/es.object.proto.js");
/* harmony import */ var core_js_modules_es_object_proto_js__WEBPACK_IMPORTED_MODULE_13___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_proto_js__WEBPACK_IMPORTED_MODULE_13__);
/* harmony import */ var core_js_modules_es_object_set_prototype_of_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! core-js/modules/es.object.set-prototype-of.js */ "./node_modules/core-js/modules/es.object.set-prototype-of.js");
/* harmony import */ var core_js_modules_es_object_set_prototype_of_js__WEBPACK_IMPORTED_MODULE_14___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_set_prototype_of_js__WEBPACK_IMPORTED_MODULE_14__);
/* harmony import */ var core_js_modules_es_object_to_string_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! core-js/modules/es.object.to-string.js */ "./node_modules/core-js/modules/es.object.to-string.js");
/* harmony import */ var core_js_modules_es_object_to_string_js__WEBPACK_IMPORTED_MODULE_15___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_to_string_js__WEBPACK_IMPORTED_MODULE_15__);
/* harmony import */ var core_js_modules_es_reflect_construct_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! core-js/modules/es.reflect.construct.js */ "./node_modules/core-js/modules/es.reflect.construct.js");
/* harmony import */ var core_js_modules_es_reflect_construct_js__WEBPACK_IMPORTED_MODULE_16___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_reflect_construct_js__WEBPACK_IMPORTED_MODULE_16__);
/* harmony import */ var core_js_modules_es_string_iterator_js__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! core-js/modules/es.string.iterator.js */ "./node_modules/core-js/modules/es.string.iterator.js");
/* harmony import */ var core_js_modules_es_string_iterator_js__WEBPACK_IMPORTED_MODULE_17___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_string_iterator_js__WEBPACK_IMPORTED_MODULE_17__);
/* harmony import */ var core_js_modules_web_dom_collections_iterator_js__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! core-js/modules/web.dom-collections.iterator.js */ "./node_modules/core-js/modules/web.dom-collections.iterator.js");
/* harmony import */ var core_js_modules_web_dom_collections_iterator_js__WEBPACK_IMPORTED_MODULE_18___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_web_dom_collections_iterator_js__WEBPACK_IMPORTED_MODULE_18__);
/* harmony import */ var _hotwired_stimulus__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @hotwired/stimulus */ "./node_modules/@hotwired/stimulus/dist/stimulus.js");



















function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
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

var _default = /*#__PURE__*/function (_Controller) {
  function _default() {
    _classCallCheck(this, _default);
    return _callSuper(this, _default, arguments);
  }
  _inherits(_default, _Controller);
  return _createClass(_default, [{
    key: "connect",
    value: function connect() {
      var _this$originalSource;
      (_this$originalSource = this.originalSource) !== null && _this$originalSource !== void 0 ? _this$originalSource : this.originalSource = this.previewTarget.getAttribute('src');
      this.updatePreview();
    }
  }, {
    key: "disconnect",
    value: function disconnect() {
      this.cancelRead();
      this.restorePreview();
    }
  }, {
    key: "updatePreview",
    value: function updatePreview() {
      var _this = this;
      this.cancelRead();
      var file = this.inputTarget.files[0];
      if (!file) {
        this.restorePreview();
        return;
      }

      // Read the selected image even when the browser supplies no MIME type.
      // The form validates the actual image type and size on the server.
      var reader = new FileReader();
      this.reader = reader;
      reader.onload = function () {
        if (_this.reader !== reader) return;
        _this.previewTarget.src = reader.result;
        _this.reader = null;
      };
      reader.onerror = function () {
        if (_this.reader !== reader) return;
        _this.reader = null;
        _this.restorePreview();
      };
      reader.readAsDataURL(file);
    }
  }, {
    key: "reset",
    value: function reset() {
      this.inputTarget.value = '';
      this.cancelRead();
      this.restorePreview();
    }
  }, {
    key: "restorePreview",
    value: function restorePreview() {
      if (this.previewTarget.getAttribute('src') !== this.originalSource) {
        this.previewTarget.src = this.originalSource;
      }
    }
  }, {
    key: "cancelRead",
    value: function cancelRead() {
      var _this$reader;
      if (((_this$reader = this.reader) === null || _this$reader === void 0 ? void 0 : _this$reader.readyState) === FileReader.LOADING) {
        this.reader.abort();
      }
      this.reader = null;
    }
  }]);
}(_hotwired_stimulus__WEBPACK_IMPORTED_MODULE_19__.Controller);
_defineProperty(_default, "targets", ['input', 'preview']);


/***/ }),

/***/ "./node_modules/@symfony/stimulus-bridge/lazy-controller-loader.js!./assets/controllers/stat_controls_controller.js":
/*!**************************************************************************************************************************!*\
  !*** ./node_modules/@symfony/stimulus-bridge/lazy-controller-loader.js!./assets/controllers/stat_controls_controller.js ***!
  \**************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ controller)
/* harmony export */ });
/* harmony import */ var _hotwired_stimulus__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @hotwired/stimulus */ "./node_modules/@hotwired/stimulus/dist/stimulus.js");

const controller = class extends _hotwired_stimulus__WEBPACK_IMPORTED_MODULE_0__.Controller {
    constructor(context) {
        super(context);
        this.__stimulusLazyController = true;
    }
    initialize() {
        if (this.application.controllers.find((controller) => {
            return controller.identifier === this.identifier && controller.__stimulusLazyController;
        })) {
            return;
        }
        __webpack_require__.e(/*! import() */ "assets_controllers_stat_controls_controller_js").then(__webpack_require__.bind(__webpack_require__, /*! ./assets/controllers/stat_controls_controller.js */ "./assets/controllers/stat_controls_controller.js")).then((controller) => {
            this.application.register(this.identifier, controller.default);
        });
    }
};


/***/ }),

/***/ "./vendor/symfony/ux-turbo/assets/dist/turbo_controller.js":
/*!*****************************************************************!*\
  !*** ./vendor/symfony/ux-turbo/assets/dist/turbo_controller.js ***!
  \*****************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ turbo_controller)
/* harmony export */ });
/* harmony import */ var core_js_modules_es_symbol_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! core-js/modules/es.symbol.js */ "./node_modules/core-js/modules/es.symbol.js");
/* harmony import */ var core_js_modules_es_symbol_description_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! core-js/modules/es.symbol.description.js */ "./node_modules/core-js/modules/es.symbol.description.js");
/* harmony import */ var core_js_modules_es_symbol_iterator_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! core-js/modules/es.symbol.iterator.js */ "./node_modules/core-js/modules/es.symbol.iterator.js");
/* harmony import */ var core_js_modules_es_symbol_to_primitive_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! core-js/modules/es.symbol.to-primitive.js */ "./node_modules/core-js/modules/es.symbol.to-primitive.js");
/* harmony import */ var core_js_modules_es_error_cause_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! core-js/modules/es.error.cause.js */ "./node_modules/core-js/modules/es.error.cause.js");
/* harmony import */ var core_js_modules_es_error_to_string_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! core-js/modules/es.error.to-string.js */ "./node_modules/core-js/modules/es.error.to-string.js");
/* harmony import */ var core_js_modules_es_array_iterator_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! core-js/modules/es.array.iterator.js */ "./node_modules/core-js/modules/es.array.iterator.js");
/* harmony import */ var core_js_modules_es_date_to_primitive_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! core-js/modules/es.date.to-primitive.js */ "./node_modules/core-js/modules/es.date.to-primitive.js");
/* harmony import */ var core_js_modules_es_function_bind_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! core-js/modules/es.function.bind.js */ "./node_modules/core-js/modules/es.function.bind.js");
/* harmony import */ var core_js_modules_es_number_constructor_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! core-js/modules/es.number.constructor.js */ "./node_modules/core-js/modules/es.number.constructor.js");
/* harmony import */ var core_js_modules_es_object_create_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! core-js/modules/es.object.create.js */ "./node_modules/core-js/modules/es.object.create.js");
/* harmony import */ var core_js_modules_es_object_define_property_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! core-js/modules/es.object.define-property.js */ "./node_modules/core-js/modules/es.object.define-property.js");
/* harmony import */ var core_js_modules_es_object_get_prototype_of_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! core-js/modules/es.object.get-prototype-of.js */ "./node_modules/core-js/modules/es.object.get-prototype-of.js");
/* harmony import */ var core_js_modules_es_object_proto_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! core-js/modules/es.object.proto.js */ "./node_modules/core-js/modules/es.object.proto.js");
/* harmony import */ var core_js_modules_es_object_set_prototype_of_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! core-js/modules/es.object.set-prototype-of.js */ "./node_modules/core-js/modules/es.object.set-prototype-of.js");
/* harmony import */ var core_js_modules_es_object_to_string_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! core-js/modules/es.object.to-string.js */ "./node_modules/core-js/modules/es.object.to-string.js");
/* harmony import */ var core_js_modules_es_reflect_construct_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! core-js/modules/es.reflect.construct.js */ "./node_modules/core-js/modules/es.reflect.construct.js");
/* harmony import */ var core_js_modules_es_string_iterator_js__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! core-js/modules/es.string.iterator.js */ "./node_modules/core-js/modules/es.string.iterator.js");
/* harmony import */ var core_js_modules_web_dom_collections_iterator_js__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! core-js/modules/web.dom-collections.iterator.js */ "./node_modules/core-js/modules/web.dom-collections.iterator.js");
/* harmony import */ var _hotwired_stimulus__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @hotwired/stimulus */ "./node_modules/@hotwired/stimulus/dist/stimulus.js");
/* harmony import */ var _hotwired_turbo__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @hotwired/turbo */ "./node_modules/@hotwired/turbo/dist/turbo.es2017-esm.js");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }



















function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }


var turbo_controller = /*#__PURE__*/function (_Controller) {
  function turbo_controller() {
    _classCallCheck(this, turbo_controller);
    return _callSuper(this, turbo_controller, arguments);
  }
  _inherits(turbo_controller, _Controller);
  return _createClass(turbo_controller);
}(_hotwired_stimulus__WEBPACK_IMPORTED_MODULE_19__.Controller);


/***/ })

},
/******/ __webpack_require__ => { // webpackRuntimeModules
/******/ var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
/******/ __webpack_require__.O(0, ["vendors-node_modules_hotwired_turbo_dist_turbo_es2017-esm_js-node_modules_symfony_stimulus-br-8925d0"], () => (__webpack_exec__("./assets/app.js")));
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);
//# sourceMappingURL=data:application/json;charset=utf-8;base64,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aEQsSUFBSSxDQUFDVixNQUFNLENBQUMzSSxLQUFLLENBQUMsQ0FBQztNQUN2QjtNQUVBLElBQUksQ0FBQzJJLE1BQU0sR0FBRyxJQUFJO0lBQ3RCO0VBQUM7QUFBQSxFQTVEd0JwSywyREFBVTtBQUFBaEMsZUFBQSxDQUFBaUMsUUFBQSxhQUNsQixDQUFDLE9BQU8sRUFBRSxTQUFTLENBQUM7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDSE87QUFDaEQsaUNBQWlDLDBEQUFVO0FBQzNDO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsU0FBUztBQUNUO0FBQ0E7QUFDQSxRQUFRLHVQQUFzRjtBQUM5RjtBQUNBLFNBQVM7QUFDVDtBQUNBOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUNoQmdEO0FBQ3ZCO0FBQUEsSUFFbkI4SyxnQkFBZ0IsMEJBQUE3SyxXQUFBO0VBQUEsU0FBQTZLLGlCQUFBO0lBQUFyTSxlQUFBLE9BQUFxTSxnQkFBQTtJQUFBLE9BQUFoTSxVQUFBLE9BQUFnTSxnQkFBQSxFQUFBak4sU0FBQTtFQUFBO0VBQUE0QixTQUFBLENBQUFxTCxnQkFBQSxFQUFBN0ssV0FBQTtFQUFBLE9BQUFwQixZQUFBLENBQUFpTSxnQkFBQTtBQUFBLEVBQVMvSywyREFBVSIsInNvdXJjZXMiOlsid2VicGFjazovLy8uL2Fzc2V0cy9hcHAuanMiLCJ3ZWJwYWNrOi8vLy4vYXNzZXRzL2Jvb3RzdHJhcC5qcyIsIndlYnBhY2s6Ly8vIFxcLltqdF1zeCIsIndlYnBhY2s6Ly8vLi9hc3NldHMvc3R5bGVzL2FwcC5jc3M/NmJlNiIsIndlYnBhY2s6Ly8vLi9hc3NldHMvY29udHJvbGxlcnMuanNvbiIsIndlYnBhY2s6Ly8vLi9hc3NldHMvY29udHJvbGxlcnMvYmluZ29fY2FyZF9jb250cm9sbGVyLmpzIiwid2VicGFjazovLy8uL2Fzc2V0cy9jb250cm9sbGVycy9iaW5nb19lZGl0b3JfY29udHJvbGxlci5qcyIsIndlYnBhY2s6Ly8vLi9hc3NldHMvY29udHJvbGxlcnMvY3NyZl9wcm90ZWN0aW9uX2NvbnRyb2xsZXIuanM/NWIwMyIsIndlYnBhY2s6Ly8vLi9hc3NldHMvY29udHJvbGxlcnMvaGVsbG9fY29udHJvbGxlci5qcyIsIndlYnBhY2s6Ly8vLi9hc3NldHMvY29udHJvbGxlcnMvcGFnZV9sb2FkaW5nX2NvbnRyb2xsZXIuanMiLCJ3ZWJwYWNrOi8vLy4vYXNzZXRzL2NvbnRyb2xsZXJzL3Byb2ZpbGVfcGljdHVyZV9jb250cm9sbGVyLmpzIiwid2VicGFjazovLy8uL2Fzc2V0cy9jb250cm9sbGVycy9zdGF0X2NvbnRyb2xzX2NvbnRyb2xsZXIuanM/NDJkNiIsIndlYnBhY2s6Ly8vLi92ZW5kb3Ivc3ltZm9ueS91eC10dXJiby9hc3NldHMvZGlzdC90dXJib19jb250cm9sbGVyLmpzIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCAnLi9ib290c3RyYXAuanMnO1xyXG4vKlxyXG4gKiBXZWxjb21lIHRvIHlvdXIgYXBwJ3MgbWFpbiBKYXZhU2NyaXB0IGZpbGUhXHJcbiAqXHJcbiAqIFdlIHJlY29tbWVuZCBpbmNsdWRpbmcgdGhlIGJ1aWx0IHZlcnNpb24gb2YgdGhpcyBKYXZhU2NyaXB0IGZpbGVcclxuICogKGFuZCBpdHMgQ1NTIGZpbGUpIGluIHlvdXIgYmFzZSBsYXlvdXQgKGJhc2UuaHRtbC50d2lnKS5cclxuICovXHJcblxyXG4vLyBhbnkgQ1NTIHlvdSBpbXBvcnQgd2lsbCBvdXRwdXQgaW50byBhIHNpbmdsZSBjc3MgZmlsZSAoYXBwLmNzcyBpbiB0aGlzIGNhc2UpXHJcbmltcG9ydCAnLi9zdHlsZXMvYXBwLmNzcyc7XHJcbiIsImltcG9ydCB7IHN0YXJ0U3RpbXVsdXNBcHAgfSBmcm9tICdAc3ltZm9ueS9zdGltdWx1cy1icmlkZ2UnO1xyXG5cclxuLy8gUmVnaXN0ZXJzIFN0aW11bHVzIGNvbnRyb2xsZXJzIGZyb20gY29udHJvbGxlcnMuanNvbiBhbmQgaW4gdGhlIGNvbnRyb2xsZXJzLyBkaXJlY3RvcnlcclxuZXhwb3J0IGNvbnN0IGFwcCA9IHN0YXJ0U3RpbXVsdXNBcHAocmVxdWlyZS5jb250ZXh0KFxyXG4gICAgJ0BzeW1mb255L3N0aW11bHVzLWJyaWRnZS9sYXp5LWNvbnRyb2xsZXItbG9hZGVyIS4vY29udHJvbGxlcnMnLFxyXG4gICAgdHJ1ZSxcclxuICAgIC9cXC5banRdc3g/JC9cclxuKSk7XHJcbi8vIHJlZ2lzdGVyIGFueSBjdXN0b20sIDNyZCBwYXJ0eSBjb250cm9sbGVycyBoZXJlXHJcbi8vIGFwcC5yZWdpc3Rlcignc29tZV9jb250cm9sbGVyX25hbWUnLCBTb21lSW1wb3J0ZWRDb250cm9sbGVyKTtcclxuIiwidmFyIG1hcCA9IHtcblx0XCIuL2JpbmdvX2NhcmRfY29udHJvbGxlci5qc1wiOiBcIi4vbm9kZV9tb2R1bGVzL0BzeW1mb255L3N0aW11bHVzLWJyaWRnZS9sYXp5LWNvbnRyb2xsZXItbG9hZGVyLmpzIS4vYXNzZXRzL2NvbnRyb2xsZXJzL2JpbmdvX2NhcmRfY29udHJvbGxlci5qc1wiLFxuXHRcIi4vYmluZ29fZWRpdG9yX2NvbnRyb2xsZXIuanNcIjogXCIuL25vZGVfbW9kdWxlcy9Ac3ltZm9ueS9zdGltdWx1cy1icmlkZ2UvbGF6eS1jb250cm9sbGVyLWxvYWRlci5qcyEuL2Fzc2V0cy9jb250cm9sbGVycy9iaW5nb19lZGl0b3JfY29udHJvbGxlci5qc1wiLFxuXHRcIi4vY3NyZl9wcm90ZWN0aW9uX2NvbnRyb2xsZXIuanNcIjogXCIuL25vZGVfbW9kdWxlcy9Ac3ltZm9ueS9zdGltdWx1cy1icmlkZ2UvbGF6eS1jb250cm9sbGVyLWxvYWRlci5qcyEuL2Fzc2V0cy9jb250cm9sbGVycy9jc3JmX3Byb3RlY3Rpb25fY29udHJvbGxlci5qc1wiLFxuXHRcIi4vaGVsbG9fY29udHJvbGxlci5qc1wiOiBcIi4vbm9kZV9tb2R1bGVzL0BzeW1mb255L3N0aW11bHVzLWJyaWRnZS9sYXp5LWNvbnRyb2xsZXItbG9hZGVyLmpzIS4vYXNzZXRzL2NvbnRyb2xsZXJzL2hlbGxvX2NvbnRyb2xsZXIuanNcIixcblx0XCIuL3BhZ2VfbG9hZGluZ19jb250cm9sbGVyLmpzXCI6IFwiLi9ub2RlX21vZHVsZXMvQHN5bWZvbnkvc3RpbXVsdXMtYnJpZGdlL2xhenktY29udHJvbGxlci1sb2FkZXIuanMhLi9hc3NldHMvY29udHJvbGxlcnMvcGFnZV9sb2FkaW5nX2NvbnRyb2xsZXIuanNcIixcblx0XCIuL3Byb2ZpbGVfcGljdHVyZV9jb250cm9sbGVyLmpzXCI6IFwiLi9ub2RlX21vZHVsZXMvQHN5bWZvbnkvc3RpbXVsdXMtYnJpZGdlL2xhenktY29udHJvbGxlci1sb2FkZXIuanMhLi9hc3NldHMvY29udHJvbGxlcnMvcHJvZmlsZV9waWN0dXJlX2NvbnRyb2xsZXIuanNcIixcblx0XCIuL3N0YXRfY29udHJvbHNfY29udHJvbGxlci5qc1wiOiBcIi4vbm9kZV9tb2R1bGVzL0BzeW1mb255L3N0aW11bHVzLWJyaWRnZS9sYXp5LWNvbnRyb2xsZXItbG9hZGVyLmpzIS4vYXNzZXRzL2NvbnRyb2xsZXJzL3N0YXRfY29udHJvbHNfY29udHJvbGxlci5qc1wiXG59O1xuXG5cbmZ1bmN0aW9uIHdlYnBhY2tDb250ZXh0KHJlcSkge1xuXHR2YXIgaWQgPSB3ZWJwYWNrQ29udGV4dFJlc29sdmUocmVxKTtcblx0cmV0dXJuIF9fd2VicGFja19yZXF1aXJlX18oaWQpO1xufVxuZnVuY3Rpb24gd2VicGFja0NvbnRleHRSZXNvbHZlKHJlcSkge1xuXHRpZighX193ZWJwYWNrX3JlcXVpcmVfXy5vKG1hcCwgcmVxKSkge1xuXHRcdHZhciBlID0gbmV3IEVycm9yKFwiQ2Fubm90IGZpbmQgbW9kdWxlICdcIiArIHJlcSArIFwiJ1wiKTtcblx0XHRlLmNvZGUgPSAnTU9EVUxFX05PVF9GT1VORCc7XG5cdFx0dGhyb3cgZTtcblx0fVxuXHRyZXR1cm4gbWFwW3JlcV07XG59XG53ZWJwYWNrQ29udGV4dC5rZXlzID0gZnVuY3Rpb24gd2VicGFja0NvbnRleHRLZXlzKCkge1xuXHRyZXR1cm4gT2JqZWN0LmtleXMobWFwKTtcbn07XG53ZWJwYWNrQ29udGV4dC5yZXNvbHZlID0gd2VicGFja0NvbnRleHRSZXNvbHZlO1xubW9kdWxlLmV4cG9ydHMgPSB3ZWJwYWNrQ29udGV4dDtcbndlYnBhY2tDb250ZXh0LmlkID0gXCIuL2Fzc2V0cy9jb250cm9sbGVycyBzeW5jIHJlY3Vyc2l2ZSAuL25vZGVfbW9kdWxlcy9Ac3ltZm9ueS9zdGltdWx1cy1icmlkZ2UvbGF6eS1jb250cm9sbGVyLWxvYWRlci5qcyEgXFxcXC5banRdc3g/JFwiOyIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IHt9OyIsImltcG9ydCBjb250cm9sbGVyXzAgZnJvbSAnQHN5bWZvbnkvdXgtdHVyYm8vZGlzdC90dXJib19jb250cm9sbGVyLmpzJztcbmV4cG9ydCBkZWZhdWx0IHtcbiAgJ3N5bWZvbnktLXV4LXR1cmJvLS10dXJiby1jb3JlJzogY29udHJvbGxlcl8wLFxufTsiLCJpbXBvcnQgeyBDb250cm9sbGVyIH0gZnJvbSAnQGhvdHdpcmVkL3N0aW11bHVzJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgZXh0ZW5kcyBDb250cm9sbGVyIHtcbiAgICBzdGF0aWMgdmFsdWVzID0geyBwb2xscGF0aDogU3RyaW5nLCBjc3JmOiBTdHJpbmcgfTtcbiAgICBzdGF0aWMgdGFyZ2V0cyA9IFsnc3F1YXJlJywgJ2Vycm9yJywgJ2JpbmdvJywgJ2Rpc3RhbmNlJywgJ3BsYXllcnMnXTtcblxuICAgIGNvbm5lY3QoKSB7XG4gICAgICAgIHRoaXMucmVxdWVzdCA9IG51bGw7XG4gICAgICAgIHRoaXMucGxheWVyc0h0bWwgPSBudWxsO1xuICAgICAgICB0aGlzLnNldEJ1c3koZmFsc2UpO1xuICAgICAgICB0aGlzLnRpbWVyID0gd2luZG93LnNldEludGVydmFsKCgpID0+IHRoaXMucmVmcmVzaCgpLCAyMDAwKTtcbiAgICAgICAgdGhpcy5yZXNpemVPYnNlcnZlciA9IG5ldyBSZXNpemVPYnNlcnZlcigoKSA9PiB0aGlzLmZpdFRleHQoKSk7XG4gICAgICAgIHRoaXMucmVzaXplT2JzZXJ2ZXIub2JzZXJ2ZSh0aGlzLmVsZW1lbnQpO1xuICAgICAgICB0aGlzLmZpdFRleHQoKTtcbiAgICAgICAgZG9jdW1lbnQuZm9udHM/LnJlYWR5LnRoZW4oKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHRoaXMuZWxlbWVudC5pc0Nvbm5lY3RlZCkgdGhpcy5maXRUZXh0KCk7XG4gICAgICAgIH0pO1xuICAgICAgICB0aGlzLnJlZnJlc2goKTtcbiAgICB9XG5cbiAgICBkaXNjb25uZWN0KCkge1xuICAgICAgICB3aW5kb3cuY2xlYXJJbnRlcnZhbCh0aGlzLnRpbWVyKTtcbiAgICAgICAgdGhpcy5yZXNpemVPYnNlcnZlci5kaXNjb25uZWN0KCk7XG4gICAgICAgIHRoaXMucmVxdWVzdD8uYWJvcnQoKTtcbiAgICAgICAgdGhpcy5yZXF1ZXN0ID0gbnVsbDtcbiAgICB9XG5cbiAgICByZWZyZXNoKCkge1xuICAgICAgICBpZiAoIWRvY3VtZW50LmhpZGRlbiAmJiAhdGhpcy5yZXF1ZXN0KSByZXR1cm4gdGhpcy5sb2FkKHRoaXMucG9sbHBhdGhWYWx1ZSk7XG4gICAgfVxuXG4gICAgdG9nZ2xlKGV2ZW50KSB7XG4gICAgICAgIGlmICh0aGlzLmJ1c3kpIHJldHVybjtcbiAgICAgICAgdGhpcy5yZXF1ZXN0Py5hYm9ydCgpO1xuICAgICAgICB0aGlzLnNldEJ1c3kodHJ1ZSk7XG4gICAgICAgIHJldHVybiB0aGlzLmxvYWQoZXZlbnQuY3VycmVudFRhcmdldC5kYXRhc2V0LnRvZ2dsZVBhdGgsICdQT1NUJyk7XG4gICAgfVxuXG4gICAgYXN5bmMgbG9hZChwYXRoLCBtZXRob2QgPSAnR0VUJykge1xuICAgICAgICBjb25zdCByZXF1ZXN0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICAgICAgICB0aGlzLnJlcXVlc3QgPSByZXF1ZXN0O1xuICAgICAgICBjb25zdCB0aW1lb3V0ID0gd2luZG93LnNldFRpbWVvdXQoKCkgPT4gcmVxdWVzdC5hYm9ydCgpLCAxMDAwMCk7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgICBjb25zdCByZXNwb25zZSA9IGF3YWl0IGZldGNoKHBhdGgsIHtcbiAgICAgICAgICAgICAgICBtZXRob2QsXG4gICAgICAgICAgICAgICAgY2FjaGU6ICduby1zdG9yZScsXG4gICAgICAgICAgICAgICAgY3JlZGVudGlhbHM6ICdzYW1lLW9yaWdpbicsXG4gICAgICAgICAgICAgICAgc2lnbmFsOiByZXF1ZXN0LnNpZ25hbCxcbiAgICAgICAgICAgICAgICBoZWFkZXJzOiB7IEFjY2VwdDogJ2FwcGxpY2F0aW9uL2pzb24nLCAuLi4obWV0aG9kID09PSAnUE9TVCcgPyB7ICdYLUNTUkYtVG9rZW4nOiB0aGlzLmNzcmZWYWx1ZSB9IDoge30pIH0sXG4gICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIGlmICghcmVzcG9uc2Uub2sgfHwgcmVzcG9uc2UucmVkaXJlY3RlZCkgdGhyb3cgbmV3IEVycm9yKCdCaW5nbyByZXF1ZXN0IGZhaWxlZCcpO1xuICAgICAgICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IHJlc3BvbnNlLmpzb24oKTtcbiAgICAgICAgICAgIGlmICghQXJyYXkuaXNBcnJheShkYXRhLm9wdGlvbnMpIHx8IGRhdGEub3B0aW9ucy5sZW5ndGggIT09IHRoaXMuc3F1YXJlVGFyZ2V0cy5sZW5ndGhcbiAgICAgICAgICAgICAgICB8fCAhZGF0YS5vcHRpb25zLmV2ZXJ5KChvcHRpb24pID0+IE51bWJlci5pc1NhZmVJbnRlZ2VyKG9wdGlvbi5pZCkgJiYgdHlwZW9mIG9wdGlvbi50ZXh0ID09PSAnc3RyaW5nJyAmJiB0eXBlb2Ygb3B0aW9uLmNyb3NzZWRPZmYgPT09ICdib29sZWFuJylcbiAgICAgICAgICAgICAgICB8fCBuZXcgU2V0KGRhdGEub3B0aW9ucy5tYXAoKG9wdGlvbikgPT4gb3B0aW9uLmlkKSkuc2l6ZSAhPT0gdGhpcy5zcXVhcmVUYXJnZXRzLmxlbmd0aFxuICAgICAgICAgICAgICAgIHx8ICF0aGlzLnNxdWFyZVRhcmdldHMuZXZlcnkoKHNxdWFyZSkgPT4gZGF0YS5vcHRpb25zLnNvbWUoKG9wdGlvbikgPT4gb3B0aW9uLmlkID09PSBOdW1iZXIoc3F1YXJlLmRhdGFzZXQub3B0aW9uSWQpKSlcbiAgICAgICAgICAgICAgICB8fCAhTnVtYmVyLmlzU2FmZUludGVnZXIoZGF0YS5iaW5nb0NvdW50KSB8fCBkYXRhLmJpbmdvQ291bnQgPCAwIHx8IGRhdGEuYmluZ29Db3VudCA+IDEyXG4gICAgICAgICAgICAgICAgfHwgIU51bWJlci5pc1NhZmVJbnRlZ2VyKGRhdGEuZGlzdGFuY2VUb0JpbmdvKSB8fCBkYXRhLmRpc3RhbmNlVG9CaW5nbyA8IDAgfHwgZGF0YS5kaXN0YW5jZVRvQmluZ28gPiA1XG4gICAgICAgICAgICAgICAgfHwgdHlwZW9mIGRhdGEucGxheWVyc0h0bWwgIT09ICdzdHJpbmcnKSB7XG4gICAgICAgICAgICAgICAgdGhyb3cgbmV3IEVycm9yKCdJbnZhbGlkIGJpbmdvIHJlc3BvbnNlJyk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAodGhpcy5yZXF1ZXN0ID09PSByZXF1ZXN0KSB7XG4gICAgICAgICAgICAgICAgZm9yIChjb25zdCBzcXVhcmUgb2YgdGhpcy5zcXVhcmVUYXJnZXRzKSB7XG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IG9wdGlvbiA9IGRhdGEub3B0aW9ucy5maW5kKChpdGVtKSA9PiBpdGVtLmlkID09PSBOdW1iZXIoc3F1YXJlLmRhdGFzZXQub3B0aW9uSWQpKTtcbiAgICAgICAgICAgICAgICAgICAgc3F1YXJlLnNldEF0dHJpYnV0ZSgnYXJpYS1wcmVzc2VkJywgU3RyaW5nKG9wdGlvbi5jcm9zc2VkT2ZmKSk7XG4gICAgICAgICAgICAgICAgICAgIHNxdWFyZS50aXRsZSA9IG9wdGlvbi50ZXh0O1xuICAgICAgICAgICAgICAgICAgICBzcXVhcmUucXVlcnlTZWxlY3RvcignW2RhdGEtYmluZ28tY2FyZC1sYWJlbF0nKS50ZXh0Q29udGVudCA9IG9wdGlvbi50ZXh0O1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBjb25zdCBoYXNCaW5nbyA9IGRhdGEuYmluZ29Db3VudCA+IDA7XG4gICAgICAgICAgICAgICAgY29uc3QgYmluZ29UZXh0ID0gaGFzQmluZ28gPyBgQklOR08ke2RhdGEuYmluZ29Db3VudCA+IDEgPyBgIHgke2RhdGEuYmluZ29Db3VudH1gIDogJyd9YCA6ICcnO1xuICAgICAgICAgICAgICAgIGlmICh0aGlzLmJpbmdvVGFyZ2V0LnRleHRDb250ZW50ICE9PSBiaW5nb1RleHQpIHRoaXMuYmluZ29UYXJnZXQudGV4dENvbnRlbnQgPSBiaW5nb1RleHQ7XG4gICAgICAgICAgICAgICAgdGhpcy5iaW5nb1RhcmdldC5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhaGFzQmluZ28pO1xuICAgICAgICAgICAgICAgIHRoaXMuZGlzdGFuY2VUYXJnZXQudGV4dENvbnRlbnQgPSBgJHtkYXRhLmRpc3RhbmNlVG9CaW5nb30gdG90IEJpbmdvYDtcbiAgICAgICAgICAgICAgICB0aGlzLmRpc3RhbmNlVGFyZ2V0LmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIGhhc0JpbmdvKTtcbiAgICAgICAgICAgICAgICAvLyBUaGlzIGZyYWdtZW50IGlzIHJlbmRlcmVkIGJ5IFR3aWcsIHdoaWNoIGVzY2FwZXMgYWxsIHBsYXllciBuYW1lcy5cbiAgICAgICAgICAgICAgICBpZiAodGhpcy5wbGF5ZXJzSHRtbCAhPT0gZGF0YS5wbGF5ZXJzSHRtbCkge1xuICAgICAgICAgICAgICAgICAgICB0aGlzLnBsYXllcnNUYXJnZXQuaW5uZXJIVE1MID0gZGF0YS5wbGF5ZXJzSHRtbDtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5wbGF5ZXJzSHRtbCA9IGRhdGEucGxheWVyc0h0bWw7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIHRoaXMuZml0VGV4dCgpO1xuICAgICAgICAgICAgICAgIHRoaXMuZXJyb3JUYXJnZXQudGV4dENvbnRlbnQgPSAnJztcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICBpZiAodGhpcy5yZXF1ZXN0ID09PSByZXF1ZXN0KSB7XG4gICAgICAgICAgICAgICAgdGhpcy5lcnJvclRhcmdldC50ZXh0Q29udGVudCA9IG1ldGhvZCA9PT0gJ1BPU1QnXG4gICAgICAgICAgICAgICAgICAgID8gJ0RlIHdpanppZ2luZyBrb24gbmlldCB3b3JkZW4gYmV2ZXN0aWdkLiBEZSBrYWFydCB3b3JkdCBvcG5pZXV3IG9wZ2VoYWFsZC4nXG4gICAgICAgICAgICAgICAgICAgIDogJ0RlIGthYXJ0IGtvbiBuaWV0IHdvcmRlbiBvcGdlaGFhbGQuIFdlIHByb2JlcmVuIGhldCBvcG5pZXV3Lic7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0gZmluYWxseSB7XG4gICAgICAgICAgICB3aW5kb3cuY2xlYXJUaW1lb3V0KHRpbWVvdXQpO1xuICAgICAgICAgICAgaWYgKHRoaXMucmVxdWVzdCA9PT0gcmVxdWVzdCkge1xuICAgICAgICAgICAgICAgIHRoaXMucmVxdWVzdCA9IG51bGw7XG4gICAgICAgICAgICAgICAgdGhpcy5zZXRCdXN5KGZhbHNlKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH1cblxuICAgIHNldEJ1c3koYnVzeSkge1xuICAgICAgICB0aGlzLmJ1c3kgPSBidXN5O1xuICAgICAgICB0aGlzLmVsZW1lbnQuc2V0QXR0cmlidXRlKCdhcmlhLWJ1c3knLCBTdHJpbmcoYnVzeSkpO1xuICAgICAgICB0aGlzLnNxdWFyZVRhcmdldHMuZm9yRWFjaCgoc3F1YXJlKSA9PiB7IHNxdWFyZS5kaXNhYmxlZCA9IGJ1c3k7IH0pO1xuICAgIH1cblxuICAgIGZpdFRleHQoKSB7XG4gICAgICAgIGZvciAoY29uc3Qgc3F1YXJlIG9mIHRoaXMuc3F1YXJlVGFyZ2V0cykge1xuICAgICAgICAgICAgY29uc3QgbGFiZWwgPSBzcXVhcmUucXVlcnlTZWxlY3RvcignW2RhdGEtYmluZ28tY2FyZC1sYWJlbF0nKTtcbiAgICAgICAgICAgIGlmICghbGFiZWwuY2xpZW50V2lkdGggfHwgIWxhYmVsLmNsaWVudEhlaWdodCkgY29udGludWU7XG4gICAgICAgICAgICBsZXQgc2l6ZSA9IE1hdGgubWluKDE2LCBNYXRoLm1heCgxMCwgc3F1YXJlLmNsaWVudFdpZHRoICogMC4xNikpO1xuICAgICAgICAgICAgbGFiZWwuc3R5bGUuZm9udFNpemUgPSBgJHtzaXplfXB4YDtcbiAgICAgICAgICAgIHdoaWxlIChzaXplID4gMSAmJiAobGFiZWwuc2Nyb2xsSGVpZ2h0ID4gbGFiZWwuY2xpZW50SGVpZ2h0IHx8IGxhYmVsLnNjcm9sbFdpZHRoID4gbGFiZWwuY2xpZW50V2lkdGgpKSB7XG4gICAgICAgICAgICAgICAgc2l6ZSAtPSAwLjU7XG4gICAgICAgICAgICAgICAgbGFiZWwuc3R5bGUuZm9udFNpemUgPSBgJHtzaXplfXB4YDtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH1cbn1cbiIsImltcG9ydCB7IENvbnRyb2xsZXIgfSBmcm9tICdAaG90d2lyZWQvc3RpbXVsdXMnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBleHRlbmRzIENvbnRyb2xsZXIge1xuICAgIHN0YXRpYyB0YXJnZXRzID0gWydsaXN0JywgJ3JvdycsICdwcm90b3R5cGUnLCAnY291bnQnLCAnbm90aWNlJ107XG5cbiAgICBjb25uZWN0KCkge1xuICAgICAgICB0aGlzLnNhdmluZyA9IGZhbHNlO1xuICAgICAgICAvLyBOZXZlciByZXVzZSBhbiBpbmRleCBhZnRlciByZW1vdmluZyBhIHJvdywgaW5jbHVkaW5nIGFmdGVyIHZhbGlkYXRpb24gZXJyb3JzLlxuICAgICAgICB0aGlzLm5leHRJbmRleCA9IE1hdGgubWF4KC0xLCAuLi5BcnJheS5mcm9tKHRoaXMubGlzdFRhcmdldC5xdWVyeVNlbGVjdG9yQWxsKCd0ZXh0YXJlYScpKS5tYXAoKGZpZWxkKSA9PiB7XG4gICAgICAgICAgICByZXR1cm4gTnVtYmVyKGZpZWxkLm5hbWUubWF0Y2goL1xcW29wdGlvbnNcXF1cXFsoXFxkKylcXF0vKT8uWzFdID8/IC0xKTtcbiAgICAgICAgfSkpICsgMTtcbiAgICAgICAgdGhpcy51cGRhdGVDb3VudCgpO1xuICAgICAgICB0aGlzLmJsb2NrVW5sb2FkID0gKGV2ZW50KSA9PiB7XG4gICAgICAgICAgICBpZiAodGhpcy5zYXZpbmcpIHJldHVybjtcbiAgICAgICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgICAgICBldmVudC5yZXR1cm5WYWx1ZSA9ICcnO1xuICAgICAgICB9O1xuICAgICAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcignYmVmb3JldW5sb2FkJywgdGhpcy5ibG9ja1VubG9hZCk7XG4gICAgICAgIHRoaXMucmVzdG9yZSA9ICgpID0+IHsgdGhpcy5zYXZpbmcgPSBmYWxzZTsgfTtcbiAgICAgICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ3BhZ2VzaG93JywgdGhpcy5yZXN0b3JlKTtcbiAgICB9XG5cbiAgICBkaXNjb25uZWN0KCkge1xuICAgICAgICB3aW5kb3cucmVtb3ZlRXZlbnRMaXN0ZW5lcignYmVmb3JldW5sb2FkJywgdGhpcy5ibG9ja1VubG9hZCk7XG4gICAgICAgIHdpbmRvdy5yZW1vdmVFdmVudExpc3RlbmVyKCdwYWdlc2hvdycsIHRoaXMucmVzdG9yZSk7XG4gICAgfVxuXG4gICAgYWRkKCkge1xuICAgICAgICBjb25zdCBodG1sID0gdGhpcy5wcm90b3R5cGVUYXJnZXQuaW5uZXJIVE1MLnJlcGxhY2VBbGwoJ19fbmFtZV9fJywgU3RyaW5nKHRoaXMubmV4dEluZGV4KyspKTtcbiAgICAgICAgdGhpcy5saXN0VGFyZ2V0Lmluc2VydEFkamFjZW50SFRNTCgnYmVmb3JlZW5kJywgaHRtbCk7XG4gICAgICAgIHRoaXMudXBkYXRlQ291bnQoKTtcbiAgICAgICAgdGhpcy5yb3dUYXJnZXRzLmF0KC0xKT8ucXVlcnlTZWxlY3RvcigndGV4dGFyZWEnKS5mb2N1cygpO1xuICAgIH1cblxuICAgIHJlbW92ZShldmVudCkge1xuICAgICAgICBjb25zdCByb3cgPSBldmVudC5jdXJyZW50VGFyZ2V0LmNsb3Nlc3QoJ1tkYXRhLWJpbmdvLWVkaXRvci10YXJnZXQ9XCJyb3dcIl0nKTtcbiAgICAgICAgY29uc3QgbmV4dCA9IHJvdy5uZXh0RWxlbWVudFNpYmxpbmcgPz8gcm93LnByZXZpb3VzRWxlbWVudFNpYmxpbmc7XG4gICAgICAgIHJvdy5yZW1vdmUoKTtcbiAgICAgICAgdGhpcy51cGRhdGVDb3VudCgpO1xuICAgICAgICBuZXh0Py5xdWVyeVNlbGVjdG9yKCd0ZXh0YXJlYScpLmZvY3VzKCk7XG4gICAgfVxuXG4gICAgdXBkYXRlQ291bnQoKSB7XG4gICAgICAgIGNvbnN0IGZpbGxlZCA9IHRoaXMucm93VGFyZ2V0cy5maWx0ZXIoKHJvdykgPT4gcm93LnF1ZXJ5U2VsZWN0b3IoJ3RleHRhcmVhJykudmFsdWUudHJpbSgpICE9PSAnJykubGVuZ3RoO1xuICAgICAgICB0aGlzLmNvdW50VGFyZ2V0LnRleHRDb250ZW50ID0gYCR7ZmlsbGVkfSAvIDI1IMK3ICR7ZmlsbGVkIDwgMjUgPyAnQ29uY2VwdCcgOiAnU3BlZWxiYWFyJ31gO1xuICAgIH1cblxuICAgIHNhdmUoKSB7XG4gICAgICAgIC8vIFNhdmluZyBzaG91bGQgbGVhdmUgd2l0aG91dCB0aGUgdW5zYXZlZC1jaGFuZ2VzIHdhcm5pbmcuXG4gICAgICAgIHRoaXMuc2F2aW5nID0gdHJ1ZTtcbiAgICB9XG59XG4iLCJpbXBvcnQgeyBDb250cm9sbGVyIH0gZnJvbSAnQGhvdHdpcmVkL3N0aW11bHVzJztcbmNvbnN0IGNvbnRyb2xsZXIgPSBjbGFzcyBleHRlbmRzIENvbnRyb2xsZXIge1xuICAgIGNvbnN0cnVjdG9yKGNvbnRleHQpIHtcbiAgICAgICAgc3VwZXIoY29udGV4dCk7XG4gICAgICAgIHRoaXMuX19zdGltdWx1c0xhenlDb250cm9sbGVyID0gdHJ1ZTtcbiAgICB9XG4gICAgaW5pdGlhbGl6ZSgpIHtcbiAgICAgICAgaWYgKHRoaXMuYXBwbGljYXRpb24uY29udHJvbGxlcnMuZmluZCgoY29udHJvbGxlcikgPT4ge1xuICAgICAgICAgICAgcmV0dXJuIGNvbnRyb2xsZXIuaWRlbnRpZmllciA9PT0gdGhpcy5pZGVudGlmaWVyICYmIGNvbnRyb2xsZXIuX19zdGltdWx1c0xhenlDb250cm9sbGVyO1xuICAgICAgICB9KSkge1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGltcG9ydCgnQzpcXFxcZGV2XFxcXHBocFxcXFxjcmVtZWJydWxhcHBcXFxcYXNzZXRzXFxcXGNvbnRyb2xsZXJzXFxcXGNzcmZfcHJvdGVjdGlvbl9jb250cm9sbGVyLmpzJykudGhlbigoY29udHJvbGxlcikgPT4ge1xuICAgICAgICAgICAgdGhpcy5hcHBsaWNhdGlvbi5yZWdpc3Rlcih0aGlzLmlkZW50aWZpZXIsIGNvbnRyb2xsZXIuZGVmYXVsdCk7XG4gICAgICAgIH0pO1xuICAgIH1cbn07XG5leHBvcnQgeyBjb250cm9sbGVyIGFzIGRlZmF1bHQgfTsiLCJpbXBvcnQgeyBDb250cm9sbGVyIH0gZnJvbSAnQGhvdHdpcmVkL3N0aW11bHVzJztcclxuXHJcbi8qXHJcbiAqIFRoaXMgaXMgYW4gZXhhbXBsZSBTdGltdWx1cyBjb250cm9sbGVyIVxyXG4gKlxyXG4gKiBBbnkgZWxlbWVudCB3aXRoIGEgZGF0YS1jb250cm9sbGVyPVwiaGVsbG9cIiBhdHRyaWJ1dGUgd2lsbCBjYXVzZVxyXG4gKiB0aGlzIGNvbnRyb2xsZXIgdG8gYmUgZXhlY3V0ZWQuIFRoZSBuYW1lIFwiaGVsbG9cIiBjb21lcyBmcm9tIHRoZSBmaWxlbmFtZTpcclxuICogaGVsbG9fY29udHJvbGxlci5qcyAtPiBcImhlbGxvXCJcclxuICpcclxuICogRGVsZXRlIHRoaXMgZmlsZSBvciBhZGFwdCBpdCBmb3IgeW91ciB1c2UhXHJcbiAqL1xyXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBleHRlbmRzIENvbnRyb2xsZXIge1xyXG4gICAgY29ubmVjdCgpIHtcclxuICAgICAgICB0aGlzLmVsZW1lbnQudGV4dENvbnRlbnQgPSAnSGVsbG8gU3RpbXVsdXMhIEVkaXQgbWUgaW4gYXNzZXRzL2NvbnRyb2xsZXJzL2hlbGxvX2NvbnRyb2xsZXIuanMnO1xyXG4gICAgfVxyXG59XHJcbiIsImltcG9ydCB7IENvbnRyb2xsZXIgfSBmcm9tICdAaG90d2lyZWQvc3RpbXVsdXMnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBleHRlbmRzIENvbnRyb2xsZXIge1xuICAgIHNob3coKSB7XG4gICAgICAgIHRoaXMuZWxlbWVudC5jbGFzc0xpc3QuYWRkKCdwYWdlLWxvYWRpbmcnKTtcbiAgICAgICAgdGhpcy5lbGVtZW50LnNldEF0dHJpYnV0ZSgnYXJpYS1idXN5JywgJ3RydWUnKTtcbiAgICB9XG5cbiAgICBoaWRlKCkge1xuICAgICAgICB0aGlzLmVsZW1lbnQuY2xhc3NMaXN0LnJlbW92ZSgncGFnZS1sb2FkaW5nJyk7XG4gICAgICAgIHRoaXMuZWxlbWVudC5yZW1vdmVBdHRyaWJ1dGUoJ2FyaWEtYnVzeScpO1xuICAgIH1cbn1cbiIsImltcG9ydCB7IENvbnRyb2xsZXIgfSBmcm9tICdAaG90d2lyZWQvc3RpbXVsdXMnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBleHRlbmRzIENvbnRyb2xsZXIge1xuICAgIHN0YXRpYyB0YXJnZXRzID0gWydpbnB1dCcsICdwcmV2aWV3J107XG5cbiAgICBjb25uZWN0KCkge1xuICAgICAgICB0aGlzLm9yaWdpbmFsU291cmNlID8/PSB0aGlzLnByZXZpZXdUYXJnZXQuZ2V0QXR0cmlidXRlKCdzcmMnKTtcbiAgICAgICAgdGhpcy51cGRhdGVQcmV2aWV3KCk7XG4gICAgfVxuXG4gICAgZGlzY29ubmVjdCgpIHtcbiAgICAgICAgdGhpcy5jYW5jZWxSZWFkKCk7XG4gICAgICAgIHRoaXMucmVzdG9yZVByZXZpZXcoKTtcbiAgICB9XG5cbiAgICB1cGRhdGVQcmV2aWV3KCkge1xuICAgICAgICB0aGlzLmNhbmNlbFJlYWQoKTtcblxuICAgICAgICBjb25zdCBmaWxlID0gdGhpcy5pbnB1dFRhcmdldC5maWxlc1swXTtcblxuICAgICAgICBpZiAoIWZpbGUpIHtcbiAgICAgICAgICAgIHRoaXMucmVzdG9yZVByZXZpZXcoKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIFJlYWQgdGhlIHNlbGVjdGVkIGltYWdlIGV2ZW4gd2hlbiB0aGUgYnJvd3NlciBzdXBwbGllcyBubyBNSU1FIHR5cGUuXG4gICAgICAgIC8vIFRoZSBmb3JtIHZhbGlkYXRlcyB0aGUgYWN0dWFsIGltYWdlIHR5cGUgYW5kIHNpemUgb24gdGhlIHNlcnZlci5cbiAgICAgICAgY29uc3QgcmVhZGVyID0gbmV3IEZpbGVSZWFkZXIoKTtcbiAgICAgICAgdGhpcy5yZWFkZXIgPSByZWFkZXI7XG4gICAgICAgIHJlYWRlci5vbmxvYWQgPSAoKSA9PiB7XG4gICAgICAgICAgICBpZiAodGhpcy5yZWFkZXIgIT09IHJlYWRlcikgcmV0dXJuO1xuXG4gICAgICAgICAgICB0aGlzLnByZXZpZXdUYXJnZXQuc3JjID0gcmVhZGVyLnJlc3VsdDtcbiAgICAgICAgICAgIHRoaXMucmVhZGVyID0gbnVsbDtcbiAgICAgICAgfTtcbiAgICAgICAgcmVhZGVyLm9uZXJyb3IgPSAoKSA9PiB7XG4gICAgICAgICAgICBpZiAodGhpcy5yZWFkZXIgIT09IHJlYWRlcikgcmV0dXJuO1xuXG4gICAgICAgICAgICB0aGlzLnJlYWRlciA9IG51bGw7XG4gICAgICAgICAgICB0aGlzLnJlc3RvcmVQcmV2aWV3KCk7XG4gICAgICAgIH07XG4gICAgICAgIHJlYWRlci5yZWFkQXNEYXRhVVJMKGZpbGUpO1xuICAgIH1cblxuICAgIHJlc2V0KCkge1xuICAgICAgICB0aGlzLmlucHV0VGFyZ2V0LnZhbHVlID0gJyc7XG4gICAgICAgIHRoaXMuY2FuY2VsUmVhZCgpO1xuICAgICAgICB0aGlzLnJlc3RvcmVQcmV2aWV3KCk7XG4gICAgfVxuXG4gICAgcmVzdG9yZVByZXZpZXcoKSB7XG4gICAgICAgIGlmICh0aGlzLnByZXZpZXdUYXJnZXQuZ2V0QXR0cmlidXRlKCdzcmMnKSAhPT0gdGhpcy5vcmlnaW5hbFNvdXJjZSkge1xuICAgICAgICAgICAgdGhpcy5wcmV2aWV3VGFyZ2V0LnNyYyA9IHRoaXMub3JpZ2luYWxTb3VyY2U7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBjYW5jZWxSZWFkKCkge1xuICAgICAgICBpZiAodGhpcy5yZWFkZXI/LnJlYWR5U3RhdGUgPT09IEZpbGVSZWFkZXIuTE9BRElORykge1xuICAgICAgICAgICAgdGhpcy5yZWFkZXIuYWJvcnQoKTtcbiAgICAgICAgfVxuXG4gICAgICAgIHRoaXMucmVhZGVyID0gbnVsbDtcbiAgICB9XG59XG4iLCJpbXBvcnQgeyBDb250cm9sbGVyIH0gZnJvbSAnQGhvdHdpcmVkL3N0aW11bHVzJztcbmNvbnN0IGNvbnRyb2xsZXIgPSBjbGFzcyBleHRlbmRzIENvbnRyb2xsZXIge1xuICAgIGNvbnN0cnVjdG9yKGNvbnRleHQpIHtcbiAgICAgICAgc3VwZXIoY29udGV4dCk7XG4gICAgICAgIHRoaXMuX19zdGltdWx1c0xhenlDb250cm9sbGVyID0gdHJ1ZTtcbiAgICB9XG4gICAgaW5pdGlhbGl6ZSgpIHtcbiAgICAgICAgaWYgKHRoaXMuYXBwbGljYXRpb24uY29udHJvbGxlcnMuZmluZCgoY29udHJvbGxlcikgPT4ge1xuICAgICAgICAgICAgcmV0dXJuIGNvbnRyb2xsZXIuaWRlbnRpZmllciA9PT0gdGhpcy5pZGVudGlmaWVyICYmIGNvbnRyb2xsZXIuX19zdGltdWx1c0xhenlDb250cm9sbGVyO1xuICAgICAgICB9KSkge1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGltcG9ydCgnQzpcXFxcZGV2XFxcXHBocFxcXFxjcmVtZWJydWxhcHBcXFxcYXNzZXRzXFxcXGNvbnRyb2xsZXJzXFxcXHN0YXRfY29udHJvbHNfY29udHJvbGxlci5qcycpLnRoZW4oKGNvbnRyb2xsZXIpID0+IHtcbiAgICAgICAgICAgIHRoaXMuYXBwbGljYXRpb24ucmVnaXN0ZXIodGhpcy5pZGVudGlmaWVyLCBjb250cm9sbGVyLmRlZmF1bHQpO1xuICAgICAgICB9KTtcbiAgICB9XG59O1xuZXhwb3J0IHsgY29udHJvbGxlciBhcyBkZWZhdWx0IH07IiwiaW1wb3J0IHsgQ29udHJvbGxlciB9IGZyb20gJ0Bob3R3aXJlZC9zdGltdWx1cyc7XG5pbXBvcnQgJ0Bob3R3aXJlZC90dXJibyc7XG5cbmNsYXNzIHR1cmJvX2NvbnRyb2xsZXIgZXh0ZW5kcyBDb250cm9sbGVyIHtcbn1cblxuZXhwb3J0IHsgdHVyYm9fY29udHJvbGxlciBhcyBkZWZhdWx0IH07XG4iXSwibmFtZXMiOlsic3RhcnRTdGltdWx1c0FwcCIsImFwcCIsInJlcXVpcmUiLCJjb250ZXh0IiwiZSIsInQiLCJyIiwiU3ltYm9sIiwibiIsIml0ZXJhdG9yIiwibyIsInRvU3RyaW5nVGFnIiwiaSIsImMiLCJwcm90b3R5cGUiLCJHZW5lcmF0b3IiLCJ1IiwiT2JqZWN0IiwiY3JlYXRlIiwiX3JlZ2VuZXJhdG9yRGVmaW5lMiIsImYiLCJwIiwieSIsIkciLCJ2IiwiYSIsImQiLCJiaW5kIiwibGVuZ3RoIiwibCIsIlR5cGVFcnJvciIsImNhbGwiLCJkb25lIiwidmFsdWUiLCJHZW5lcmF0b3JGdW5jdGlvbiIsIkdlbmVyYXRvckZ1bmN0aW9uUHJvdG90eXBlIiwiZ2V0UHJvdG90eXBlT2YiLCJzZXRQcm90b3R5cGVPZiIsIl9fcHJvdG9fXyIsImRpc3BsYXlOYW1lIiwiX3JlZ2VuZXJhdG9yIiwidyIsIm0iLCJkZWZpbmVQcm9wZXJ0eSIsIl9yZWdlbmVyYXRvckRlZmluZSIsImVudW1lcmFibGUiLCJjb25maWd1cmFibGUiLCJ3cml0YWJsZSIsIl9pbnZva2UiLCJfY3JlYXRlRm9yT2ZJdGVyYXRvckhlbHBlciIsIkFycmF5IiwiaXNBcnJheSIsIl91bnN1cHBvcnRlZEl0ZXJhYmxlVG9BcnJheSIsIl9uIiwiRiIsInMiLCJuZXh0IiwiX2FycmF5TGlrZVRvQXJyYXkiLCJ0b1N0cmluZyIsInNsaWNlIiwiY29uc3RydWN0b3IiLCJuYW1lIiwiZnJvbSIsInRlc3QiLCJvd25LZXlzIiwia2V5cyIsImdldE93blByb3BlcnR5U3ltYm9scyIsImZpbHRlciIsImdldE93blByb3BlcnR5RGVzY3JpcHRvciIsInB1c2giLCJhcHBseSIsIl9vYmplY3RTcHJlYWQiLCJhcmd1bWVudHMiLCJmb3JFYWNoIiwiX2RlZmluZVByb3BlcnR5IiwiZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9ycyIsImRlZmluZVByb3BlcnRpZXMiLCJhc3luY0dlbmVyYXRvclN0ZXAiLCJQcm9taXNlIiwicmVzb2x2ZSIsInRoZW4iLCJfYXN5bmNUb0dlbmVyYXRvciIsIl9uZXh0IiwiX3Rocm93IiwiX2NsYXNzQ2FsbENoZWNrIiwiX2RlZmluZVByb3BlcnRpZXMiLCJfdG9Qcm9wZXJ0eUtleSIsImtleSIsIl9jcmVhdGVDbGFzcyIsIl9jYWxsU3VwZXIiLCJfZ2V0UHJvdG90eXBlT2YiLCJfcG9zc2libGVDb25zdHJ1Y3RvclJldHVybiIsIl9pc05hdGl2ZVJlZmxlY3RDb25zdHJ1Y3QiLCJSZWZsZWN0IiwiY29uc3RydWN0IiwiX3R5cGVvZiIsIl9hc3NlcnRUaGlzSW5pdGlhbGl6ZWQiLCJSZWZlcmVuY2VFcnJvciIsIkJvb2xlYW4iLCJ2YWx1ZU9mIiwiX2luaGVyaXRzIiwiX3NldFByb3RvdHlwZU9mIiwiX3RvUHJpbWl0aXZlIiwidG9QcmltaXRpdmUiLCJTdHJpbmciLCJOdW1iZXIiLCJDb250cm9sbGVyIiwiX2RlZmF1bHQiLCJfQ29udHJvbGxlciIsImNvbm5lY3QiLCJfdGhpcyIsIl9kb2N1bWVudCRmb250cyIsInJlcXVlc3QiLCJwbGF5ZXJzSHRtbCIsInNldEJ1c3kiLCJ0aW1lciIsIndpbmRvdyIsInNldEludGVydmFsIiwicmVmcmVzaCIsInJlc2l6ZU9ic2VydmVyIiwiUmVzaXplT2JzZXJ2ZXIiLCJmaXRUZXh0Iiwib2JzZXJ2ZSIsImVsZW1lbnQiLCJkb2N1bWVudCIsImZvbnRzIiwicmVhZHkiLCJpc0Nvbm5lY3RlZCIsImRpc2Nvbm5lY3QiLCJfdGhpcyRyZXF1ZXN0IiwiY2xlYXJJbnRlcnZhbCIsImFib3J0IiwiaGlkZGVuIiwibG9hZCIsInBvbGxwYXRoVmFsdWUiLCJ0b2dnbGUiLCJldmVudCIsIl90aGlzJHJlcXVlc3QyIiwiYnVzeSIsImN1cnJlbnRUYXJnZXQiLCJkYXRhc2V0IiwidG9nZ2xlUGF0aCIsIl9sb2FkIiwiX2NhbGxlZSIsInBhdGgiLCJtZXRob2QiLCJ0aW1lb3V0IiwicmVzcG9uc2UiLCJkYXRhIiwiX2l0ZXJhdG9yIiwiX3N0ZXAiLCJfbG9vcCIsImhhc0JpbmdvIiwiYmluZ29UZXh0IiwiX2FyZ3MyIiwiX3QiLCJfdDIiLCJfY29udGV4dDIiLCJ1bmRlZmluZWQiLCJBYm9ydENvbnRyb2xsZXIiLCJzZXRUaW1lb3V0IiwiZmV0Y2giLCJjYWNoZSIsImNyZWRlbnRpYWxzIiwic2lnbmFsIiwiaGVhZGVycyIsIkFjY2VwdCIsImNzcmZWYWx1ZSIsIm9rIiwicmVkaXJlY3RlZCIsIkVycm9yIiwianNvbiIsIm9wdGlvbnMiLCJzcXVhcmVUYXJnZXRzIiwiZXZlcnkiLCJvcHRpb24iLCJpc1NhZmVJbnRlZ2VyIiwiaWQiLCJ0ZXh0IiwiY3Jvc3NlZE9mZiIsIlNldCIsIm1hcCIsInNpemUiLCJzcXVhcmUiLCJzb21lIiwib3B0aW9uSWQiLCJiaW5nb0NvdW50IiwiZGlzdGFuY2VUb0JpbmdvIiwiX2NvbnRleHQiLCJmaW5kIiwiaXRlbSIsInNldEF0dHJpYnV0ZSIsInRpdGxlIiwicXVlcnlTZWxlY3RvciIsInRleHRDb250ZW50IiwiX3JlZ2VuZXJhdG9yVmFsdWVzIiwiY29uY2F0IiwiYmluZ29UYXJnZXQiLCJjbGFzc0xpc3QiLCJkaXN0YW5jZVRhcmdldCIsInBsYXllcnNUYXJnZXQiLCJpbm5lckhUTUwiLCJlcnJvclRhcmdldCIsImNsZWFyVGltZW91dCIsIl94IiwiZGlzYWJsZWQiLCJfaXRlcmF0b3IyIiwiX3N0ZXAyIiwibGFiZWwiLCJjbGllbnRXaWR0aCIsImNsaWVudEhlaWdodCIsIk1hdGgiLCJtaW4iLCJtYXgiLCJzdHlsZSIsImZvbnRTaXplIiwic2Nyb2xsSGVpZ2h0Iiwic2Nyb2xsV2lkdGgiLCJlcnIiLCJwb2xscGF0aCIsImNzcmYiLCJkZWZhdWx0Iiwic2F2aW5nIiwibmV4dEluZGV4IiwiX3RvQ29uc3VtYWJsZUFycmF5IiwibGlzdFRhcmdldCIsInF1ZXJ5U2VsZWN0b3JBbGwiLCJmaWVsZCIsIl9maWVsZCRuYW1lJG1hdGNoJCIsIl9maWVsZCRuYW1lJG1hdGNoIiwibWF0Y2giLCJ1cGRhdGVDb3VudCIsImJsb2NrVW5sb2FkIiwicHJldmVudERlZmF1bHQiLCJyZXR1cm5WYWx1ZSIsImFkZEV2ZW50TGlzdGVuZXIiLCJyZXN0b3JlIiwicmVtb3ZlRXZlbnRMaXN0ZW5lciIsImFkZCIsIl90aGlzJHJvd1RhcmdldHMkYXQiLCJodG1sIiwicHJvdG90eXBlVGFyZ2V0IiwicmVwbGFjZUFsbCIsImluc2VydEFkamFjZW50SFRNTCIsInJvd1RhcmdldHMiLCJhdCIsImZvY3VzIiwicmVtb3ZlIiwiX3JvdyRuZXh0RWxlbWVudFNpYmxpIiwicm93IiwiY2xvc2VzdCIsIm5leHRFbGVtZW50U2libGluZyIsInByZXZpb3VzRWxlbWVudFNpYmxpbmciLCJmaWxsZWQiLCJ0cmltIiwiY291bnRUYXJnZXQiLCJzYXZlIiwic2hvdyIsImhpZGUiLCJyZW1vdmVBdHRyaWJ1dGUiLCJfdGhpcyRvcmlnaW5hbFNvdXJjZSIsIm9yaWdpbmFsU291cmNlIiwicHJldmlld1RhcmdldCIsImdldEF0dHJpYnV0ZSIsInVwZGF0ZVByZXZpZXciLCJjYW5jZWxSZWFkIiwicmVzdG9yZVByZXZpZXciLCJmaWxlIiwiaW5wdXRUYXJnZXQiLCJmaWxlcyIsInJlYWRlciIsIkZpbGVSZWFkZXIiLCJvbmxvYWQiLCJzcmMiLCJyZXN1bHQiLCJvbmVycm9yIiwicmVhZEFzRGF0YVVSTCIsInJlc2V0IiwiX3RoaXMkcmVhZGVyIiwicmVhZHlTdGF0ZSIsIkxPQURJTkciLCJ0dXJib19jb250cm9sbGVyIl0sInNvdXJjZVJvb3QiOiIifQ==