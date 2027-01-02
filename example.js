"use strict";
(() => {
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };

  // lib/eventTypes.js
  var require_eventTypes = __commonJS({
    "lib/eventTypes.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "HASHCHANGE_EVENT_TYPE", {
        enumerable: true,
        get: function() {
          return HASHCHANGE_EVENT_TYPE;
        }
      });
      var HASHCHANGE_EVENT_TYPE = "hashchange";
    }
  });

  // lib/constants.js
  var require_constants = __commonJS({
    "lib/constants.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get EMPTY_STRING() {
          return EMPTY_STRING;
        },
        get FRAGMENT() {
          return FRAGMENT;
        },
        get HASH() {
          return HASH;
        }
      });
      var HASH = "#";
      var FRAGMENT = "fragment";
      var EMPTY_STRING = "";
    }
  });

  // lib/fragmented.js
  var require_fragmented = __commonJS({
    "lib/fragmented.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get getFragment() {
          return getFragment;
        },
        get offFragmentChange() {
          return offFragmentChange;
        },
        get onFragmentChange() {
          return onFragmentChange;
        },
        get resetFragment() {
          return resetFragment;
        },
        get setFragment() {
          return setFragment;
        }
      });
      var _eventTypes = require_eventTypes();
      var _constants = require_constants();
      function getFragment() {
        const hash = getHash(), fragment2 = new String(hash);
        Object.assign(fragment2, {
          getFragment,
          setFragment,
          resetFragment,
          onFragmentChange,
          offFragmentChange
        });
        return fragment2;
      }
      function setFragment(fragment2, silently = true) {
        if (silently) {
          window.removeEventListener(eventType, hashChangeListener);
        }
        const hash = fragment2;
        window.location.hash = hash;
        if (silently) {
          defer(() => {
            window.addEventListener(eventType, hashChangeListener);
          });
        }
      }
      function resetFragment(silently = true) {
        const fragment2 = _constants.EMPTY_STRING;
        setFragment(fragment2, silently);
        let { href } = location;
        const index = href.indexOf(_constants.HASH);
        if (index !== -1) {
          const start = 0, end = index;
          href = href.substring(start, end);
          history.replaceState({}, _constants.EMPTY_STRING, href);
        }
      }
      function onFragmentChange(fragmentChangeHandler) {
        addFragmentChangeEventListener(fragmentChangeHandler);
      }
      function offFragmentChange(fragmentChangeHandler) {
        removeFragmentChangeEventListener(fragmentChangeHandler);
      }
      Object.defineProperty(globalThis, _constants.FRAGMENT, {
        get: function() {
          const fragment2 = getFragment();
          return fragment2;
        },
        set: function(fragment2) {
          const silently = false;
          setFragment(fragment2, silently);
        }
      });
      var eventType = _eventTypes.HASHCHANGE_EVENT_TYPE;
      var fragmentChangeHandlers = [];
      window.addEventListener(eventType, hashChangeListener);
      function getHash() {
        const { location: location1 } = window;
        let { hash } = location1;
        const start = 1;
        hash = hash.substring(start);
        return hash;
      }
      function hashChangeListener(event) {
        const hash = getHash(), element = window, fragment2 = hash;
        callFragmentChangeHandlers(event, element, fragment2);
      }
      function callFragmentChangeHandlers(event, element, fragment2) {
        fragmentChangeHandlers.forEach((fragmentChangeHandler) => {
          fragmentChangeHandler(event, element, fragment2);
        });
      }
      function addFragmentChangeEventListener(fragmentChangeHandler) {
        fragmentChangeHandlers.push(fragmentChangeHandler);
        return fragmentChangeHandler;
      }
      function removeFragmentChangeEventListener(fragmentChangeHandler) {
        const index = fragmentChangeHandlers.indexOf(fragmentChangeHandler), start = index, deleteCount = 1;
        fragmentChangeHandlers.splice(start, deleteCount);
        return fragmentChangeHandler;
      }
      function defer(func) {
        setTimeout(func, 0);
      }
    }
  });

  // lib/index.js
  var require_index = __commonJS({
    "lib/index.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get getFragment() {
          return _fragmented.getFragment;
        },
        get offFragmentChange() {
          return _fragmented.offFragmentChange;
        },
        get onFragmentChange() {
          return _fragmented.onFragmentChange;
        },
        get resetFragment() {
          return _fragmented.resetFragment;
        },
        get setFragment() {
          return _fragmented.setFragment;
        }
      });
      var _fragmented = require_fragmented();
    }
  });

  // lib/example.js
  var require_example = __commonJS({
    "lib/example.js"(exports) {
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      require_index();
      var { resetFragment, onFragmentChange } = fragment;
      onFragmentChange(fragmentChangeHandler);
      console.log(`Initially: '${fragment}'.`);
      fragment = "test";
      function fragmentChangeHandler() {
        console.log(`Changed to '${fragment}'.`);
      }
      window.addEventListener("click", () => {
        const silently = false;
        resetFragment(silently);
      });
    }
  });
  require_example();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsic3JjL2V2ZW50VHlwZXMuanMiLCAic3JjL2NvbnN0YW50cy5qcyIsICJzcmMvZnJhZ21lbnRlZC5qcyIsICJzcmMvaW5kZXguanMiLCAic3JjL2V4YW1wbGUuanMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIlwidXNlIHN0cmljdFwiO1xuXG5leHBvcnQgY29uc3QgSEFTSENIQU5HRV9FVkVOVF9UWVBFID0gXCJoYXNoY2hhbmdlXCI7XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmV4cG9ydCBjb25zdCBIQVNIID0gXCIjXCI7XG5leHBvcnQgY29uc3QgRlJBR01FTlQgPSBcImZyYWdtZW50XCI7XG5leHBvcnQgY29uc3QgRU1QVFlfU1RSSU5HID0gXCJcIjsiLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmltcG9ydCB7IEhBU0hDSEFOR0VfRVZFTlRfVFlQRSB9IGZyb20gXCIuL2V2ZW50VHlwZXNcIjtcbmltcG9ydCB7IEhBU0gsIEZSQUdNRU5ULCBFTVBUWV9TVFJJTkcgfSBmcm9tIFwiLi9jb25zdGFudHNcIjtcblxuZXhwb3J0IGZ1bmN0aW9uIGdldEZyYWdtZW50KCkge1xuICBjb25zdCBoYXNoID0gZ2V0SGFzaCgpLFxuICAgICAgICBmcmFnbWVudCA9IG5ldyBTdHJpbmcoaGFzaCk7ICAvLy9cblxuICBPYmplY3QuYXNzaWduKGZyYWdtZW50LCB7XG4gICAgZ2V0RnJhZ21lbnQsXG4gICAgc2V0RnJhZ21lbnQsXG4gICAgcmVzZXRGcmFnbWVudCxcbiAgICBvbkZyYWdtZW50Q2hhbmdlLFxuICAgIG9mZkZyYWdtZW50Q2hhbmdlXG4gIH0pO1xuXG4gIHJldHVybiBmcmFnbWVudDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNldEZyYWdtZW50KGZyYWdtZW50LCBzaWxlbnRseSA9IHRydWUpIHtcbiAgaWYgKHNpbGVudGx5KSB7XG4gICAgd2luZG93LnJlbW92ZUV2ZW50TGlzdGVuZXIoZXZlbnRUeXBlLCBoYXNoQ2hhbmdlTGlzdGVuZXIpO1xuICB9XG5cbiAgY29uc3QgaGFzaCA9IGZyYWdtZW50OyAgLy8vXG5cbiAgd2luZG93LmxvY2F0aW9uLmhhc2ggPSBoYXNoO1xuXG4gIGlmIChzaWxlbnRseSkge1xuICAgIGRlZmVyKCgpID0+IHtcbiAgICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKGV2ZW50VHlwZSwgaGFzaENoYW5nZUxpc3RlbmVyKTtcbiAgICB9KTtcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gcmVzZXRGcmFnbWVudChzaWxlbnRseSA9IHRydWUpIHtcbiAgY29uc3QgZnJhZ21lbnQgPSBFTVBUWV9TVFJJTkc7XG5cbiAgc2V0RnJhZ21lbnQoZnJhZ21lbnQsIHNpbGVudGx5KTtcblxuICBsZXQgeyBocmVmIH0gPSBsb2NhdGlvbjtcblxuICBjb25zdCBpbmRleCA9IGhyZWYuaW5kZXhPZihIQVNIKTtcblxuICBpZiAoaW5kZXggIT09IC0xKSB7XG4gICAgY29uc3Qgc3RhcnQgPSAwLFxuICAgICAgICAgIGVuZCA9IGluZGV4OyAgLy8vXG5cbiAgICBocmVmID0gaHJlZi5zdWJzdHJpbmcoc3RhcnQsIGVuZCk7IC8vL1xuXG4gICAgaGlzdG9yeS5yZXBsYWNlU3RhdGUoe30sIEVNUFRZX1NUUklORywgaHJlZik7XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIG9uRnJhZ21lbnRDaGFuZ2UoZnJhZ21lbnRDaGFuZ2VIYW5kbGVyKSB7XG4gIGFkZEZyYWdtZW50Q2hhbmdlRXZlbnRMaXN0ZW5lcihmcmFnbWVudENoYW5nZUhhbmRsZXIpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gb2ZmRnJhZ21lbnRDaGFuZ2UoZnJhZ21lbnRDaGFuZ2VIYW5kbGVyKSB7XG4gIHJlbW92ZUZyYWdtZW50Q2hhbmdlRXZlbnRMaXN0ZW5lcihmcmFnbWVudENoYW5nZUhhbmRsZXIpO1xufVxuXG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZ2xvYmFsVGhpcywgRlJBR01FTlQsIHtcbiAgZ2V0OiBmdW5jdGlvbigpIHtcbiAgICBjb25zdCBmcmFnbWVudCA9IGdldEZyYWdtZW50KCk7XG5cbiAgICByZXR1cm4gZnJhZ21lbnQ7XG4gIH0sXG5cbiAgc2V0OiBmdW5jdGlvbihmcmFnbWVudCkge1xuICAgIGNvbnN0IHNpbGVudGx5ID0gZmFsc2U7XG5cbiAgICBzZXRGcmFnbWVudChmcmFnbWVudCwgc2lsZW50bHkpO1xuICB9XG59KTtcblxuY29uc3QgZXZlbnRUeXBlID0gSEFTSENIQU5HRV9FVkVOVF9UWVBFLFxuICAgICAgZnJhZ21lbnRDaGFuZ2VIYW5kbGVycyA9IFtdO1xuXG53aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcihldmVudFR5cGUsIGhhc2hDaGFuZ2VMaXN0ZW5lcik7XG5cbmZ1bmN0aW9uIGdldEhhc2goKSB7XG4gIGNvbnN0IHsgbG9jYXRpb24gfSA9IHdpbmRvdztcblxuICBsZXQgeyBoYXNoIH0gPSBsb2NhdGlvbjtcblxuICBjb25zdCBzdGFydCA9IDE7XG5cbiAgaGFzaCA9IGhhc2guc3Vic3RyaW5nKHN0YXJ0KTtcblxuICByZXR1cm4gaGFzaDtcbn1cblxuZnVuY3Rpb24gaGFzaENoYW5nZUxpc3RlbmVyKGV2ZW50KSB7XG4gIGNvbnN0IGhhc2ggPSBnZXRIYXNoKCksXG4gICAgICAgIGVsZW1lbnQgPSB3aW5kb3csIC8vL1xuICAgICAgICBmcmFnbWVudCA9IGhhc2g7ICAvLy9cblxuICBjYWxsRnJhZ21lbnRDaGFuZ2VIYW5kbGVycyhldmVudCwgZWxlbWVudCwgZnJhZ21lbnQpO1xufVxuXG5mdW5jdGlvbiBjYWxsRnJhZ21lbnRDaGFuZ2VIYW5kbGVycyhldmVudCwgZWxlbWVudCwgZnJhZ21lbnQpIHtcbiAgZnJhZ21lbnRDaGFuZ2VIYW5kbGVycy5mb3JFYWNoKChmcmFnbWVudENoYW5nZUhhbmRsZXIpID0+IHtcbiAgICBmcmFnbWVudENoYW5nZUhhbmRsZXIoZXZlbnQsIGVsZW1lbnQsIGZyYWdtZW50KTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIGFkZEZyYWdtZW50Q2hhbmdlRXZlbnRMaXN0ZW5lcihmcmFnbWVudENoYW5nZUhhbmRsZXIpIHtcbiAgZnJhZ21lbnRDaGFuZ2VIYW5kbGVycy5wdXNoKGZyYWdtZW50Q2hhbmdlSGFuZGxlcik7XG5cbiAgcmV0dXJuIGZyYWdtZW50Q2hhbmdlSGFuZGxlcjtcbn1cblxuZnVuY3Rpb24gcmVtb3ZlRnJhZ21lbnRDaGFuZ2VFdmVudExpc3RlbmVyKGZyYWdtZW50Q2hhbmdlSGFuZGxlcikge1xuICBjb25zdCBpbmRleCA9IGZyYWdtZW50Q2hhbmdlSGFuZGxlcnMuaW5kZXhPZihmcmFnbWVudENoYW5nZUhhbmRsZXIpLFxuICAgICAgICBzdGFydCA9IGluZGV4LCAgLy8vXG4gICAgICAgIGRlbGV0ZUNvdW50ID0gMTtcblxuICBmcmFnbWVudENoYW5nZUhhbmRsZXJzLnNwbGljZShzdGFydCwgZGVsZXRlQ291bnQpO1xuXG4gIHJldHVybiBmcmFnbWVudENoYW5nZUhhbmRsZXI7XG59XG5cbmZ1bmN0aW9uIGRlZmVyKGZ1bmMpIHtcbiAgc2V0VGltZW91dChmdW5jLCAwKTtcbn1cbiIsICJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IFwiLi9mcmFnbWVudGVkXCI7XG5cbmV4cG9ydCB7IGdldEZyYWdtZW50LCBzZXRGcmFnbWVudCwgcmVzZXRGcmFnbWVudCwgb25GcmFnbWVudENoYW5nZSwgb2ZmRnJhZ21lbnRDaGFuZ2UgfSBmcm9tIFwiLi9mcmFnbWVudGVkXCI7XG5cbiIsICJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IFwiLi9pbmRleFwiOyAvLy9cblxuY29uc3QgeyByZXNldEZyYWdtZW50LCBvbkZyYWdtZW50Q2hhbmdlIH0gPSBmcmFnbWVudDtcblxub25GcmFnbWVudENoYW5nZShmcmFnbWVudENoYW5nZUhhbmRsZXIpO1xuXG5jb25zb2xlLmxvZyhgSW5pdGlhbGx5OiAnJHtmcmFnbWVudH0nLmApXG5cbmZyYWdtZW50ID0gXCJ0ZXN0XCI7XG5cbmZ1bmN0aW9uIGZyYWdtZW50Q2hhbmdlSGFuZGxlcigpIHtcbiAgY29uc29sZS5sb2coYENoYW5nZWQgdG8gJyR7ZnJhZ21lbnR9Jy5gKVxufVxuXG53aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsICgpID0+IHtcbiAgY29uc3Qgc2lsZW50bHkgPSBmYWxzZTtcblxuICByZXNldEZyYWdtZW50KHNpbGVudGx5KTtcbn0pOyJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7O0FBQUE7Ozs7OztxQ0FFYUEseUJBQUFBOzs7aUJBQUFBOzs7QUFBTixVQUFNQSx3QkFBd0I7Ozs7O0FDRnJDOzs7Ozs7Ozs7Ozs7O1lBSWFDLGVBQUFBO2lCQUFBQTs7WUFEQUMsV0FBQUE7aUJBQUFBOztZQURBQyxPQUFBQTtpQkFBQUE7OztBQUFOLFVBQU1BLE9BQU87QUFDYixVQUFNRCxXQUFXO0FBQ2pCLFVBQU1ELGVBQWU7Ozs7O0FDSjVCOzs7Ozs7Ozs7Ozs7O1lBS2dCRyxjQUFBQTtpQkFBQUE7O1lBc0RBQyxvQkFBQUE7aUJBQUFBOztZQUpBQyxtQkFBQUE7aUJBQUFBOztZQW5CQUMsZ0JBQUFBO2lCQUFBQTs7WUFoQkFDLGNBQUFBO2lCQUFBQTs7Ozs7QUFmVCxlQUFTSixjQUFBQTtBQUNkLGNBQU1LLE9BQU9DLFFBQUFBLEdBQ1BDLFlBQVcsSUFBSUMsT0FBT0gsSUFBQUE7QUFFNUJJLGVBQU9DLE9BQU9ILFdBQVU7VUFDdEJQO1VBQ0FJO1VBQ0FEO1VBQ0FEO1VBQ0FEO1FBQ0YsQ0FBQTtBQUVBLGVBQU9NO01BQ1Q7QUFFTyxlQUFTSCxZQUFZRyxXQUFVSSxXQUFXLE1BQUk7QUFDbkQsWUFBSUEsVUFBVTtBQUNaQyxpQkFBT0Msb0JBQW9CQyxXQUFXQyxrQkFBQUE7UUFDeEM7QUFFQSxjQUFNVixPQUFPRTtBQUViSyxlQUFPSSxTQUFTWCxPQUFPQTtBQUV2QixZQUFJTSxVQUFVO0FBQ1pNLGdCQUFNLE1BQUE7QUFDSkwsbUJBQU9NLGlCQUFpQkosV0FBV0Msa0JBQUFBO1VBQ3JDLENBQUE7UUFDRjtNQUNGO0FBRU8sZUFBU1osY0FBY1EsV0FBVyxNQUFJO0FBQzNDLGNBQU1KLFlBQVdZLFdBQUFBO0FBRWpCZixvQkFBWUcsV0FBVUksUUFBQUE7QUFFdEIsWUFBSSxFQUFFUyxLQUFJLElBQUtKO0FBRWYsY0FBTUssUUFBUUQsS0FBS0UsUUFBUUMsV0FBQUEsSUFBSTtBQUUvQixZQUFJRixVQUFVLElBQUk7QUFDaEIsZ0JBQU1HLFFBQVEsR0FDUkMsTUFBTUo7QUFFWkQsaUJBQU9BLEtBQUtNLFVBQVVGLE9BQU9DLEdBQUFBO0FBRTdCRSxrQkFBUUMsYUFBYSxDQUFDLEdBQUdULFdBQUFBLGNBQWNDLElBQUFBO1FBQ3pDO01BQ0Y7QUFFTyxlQUFTbEIsaUJBQWlCMkIsdUJBQXFCO0FBQ3BEQyx1Q0FBK0JELHFCQUFBQTtNQUNqQztBQUVPLGVBQVM1QixrQkFBa0I0Qix1QkFBcUI7QUFDckRFLDBDQUFrQ0YscUJBQUFBO01BQ3BDO0FBRUFwQixhQUFPdUIsZUFBZUMsWUFBWUMsV0FBQUEsVUFBVTtRQUMxQ0MsS0FBSyxXQUFBO0FBQ0gsZ0JBQU01QixZQUFXUCxZQUFBQTtBQUVqQixpQkFBT087UUFDVDtRQUVBNkIsS0FBSyxTQUFTN0IsV0FBUTtBQUNwQixnQkFBTUksV0FBVztBQUVqQlAsc0JBQVlHLFdBQVVJLFFBQUFBO1FBQ3hCO01BQ0YsQ0FBQTtBQUVBLFVBQU1HLFlBQVl1QixZQUFBQTtBQUFsQixVQUNNQyx5QkFBeUIsQ0FBQTtBQUUvQjFCLGFBQU9NLGlCQUFpQkosV0FBV0Msa0JBQUFBO0FBRW5DLGVBQVNULFVBQUFBO0FBQ1AsY0FBTSxFQUFFVSxVQUFBQSxVQUFRLElBQUtKO0FBRXJCLFlBQUksRUFBRVAsS0FBSSxJQUFLVztBQUVmLGNBQU1RLFFBQVE7QUFFZG5CLGVBQU9BLEtBQUtxQixVQUFVRixLQUFBQTtBQUV0QixlQUFPbkI7TUFDVDtBQUVBLGVBQVNVLG1CQUFtQndCLE9BQUs7QUFDL0IsY0FBTWxDLE9BQU9DLFFBQUFBLEdBQ1BrQyxVQUFVNUIsUUFDVkwsWUFBV0Y7QUFFakJvQyxtQ0FBMkJGLE9BQU9DLFNBQVNqQyxTQUFBQTtNQUM3QztBQUVBLGVBQVNrQywyQkFBMkJGLE9BQU9DLFNBQVNqQyxXQUFRO0FBQzFEK0IsK0JBQXVCSSxRQUFRLENBQUNiLDBCQUFBQTtBQUM5QkEsZ0NBQXNCVSxPQUFPQyxTQUFTakMsU0FBQUE7UUFDeEMsQ0FBQTtNQUNGO0FBRUEsZUFBU3VCLCtCQUErQkQsdUJBQXFCO0FBQzNEUywrQkFBdUJLLEtBQUtkLHFCQUFBQTtBQUU1QixlQUFPQTtNQUNUO0FBRUEsZUFBU0Usa0NBQWtDRix1QkFBcUI7QUFDOUQsY0FBTVIsUUFBUWlCLHVCQUF1QmhCLFFBQVFPLHFCQUFBQSxHQUN2Q0wsUUFBUUgsT0FDUnVCLGNBQWM7QUFFcEJOLCtCQUF1Qk8sT0FBT3JCLE9BQU9vQixXQUFBQTtBQUVyQyxlQUFPZjtNQUNUO0FBRUEsZUFBU1osTUFBTTZCLE1BQUk7QUFDakJDLG1CQUFXRCxNQUFNLENBQUE7TUFDbkI7Ozs7O0FDOUhBOzs7Ozs7Ozs7Ozs7O1lBSVNFLGNBQUFBO2lCQUFBQSxZQUFBQTs7WUFBMkRDLG9CQUFBQTtpQkFBQUEsWUFBQUE7O1lBQWxCQyxtQkFBQUE7aUJBQUFBLFlBQUFBOztZQUFmQyxnQkFBQUE7aUJBQUFBLFlBQUFBOztZQUFiQyxjQUFBQTtpQkFBQUEsWUFBQUE7Ozs7Ozs7O0FDSnRCOzs7Ozs7QUFJQSxVQUFNLEVBQUVDLGVBQWVDLGlCQUFnQixJQUFLQztBQUU1Q0QsdUJBQWlCRSxxQkFBQUE7QUFFakJDLGNBQVFDLElBQUksZUFBZUgsUUFBQUEsSUFBWTtBQUV2Q0EsaUJBQVc7QUFFWCxlQUFTQyx3QkFBQUE7QUFDUEMsZ0JBQVFDLElBQUksZUFBZUgsUUFBQUEsSUFBWTtNQUN6QztBQUVBSSxhQUFPQyxpQkFBaUIsU0FBUyxNQUFBO0FBQy9CLGNBQU1DLFdBQVc7QUFFakJSLHNCQUFjUSxRQUFBQTtNQUNoQixDQUFBOzs7IiwKICAibmFtZXMiOiBbIkhBU0hDSEFOR0VfRVZFTlRfVFlQRSIsICJFTVBUWV9TVFJJTkciLCAiRlJBR01FTlQiLCAiSEFTSCIsICJnZXRGcmFnbWVudCIsICJvZmZGcmFnbWVudENoYW5nZSIsICJvbkZyYWdtZW50Q2hhbmdlIiwgInJlc2V0RnJhZ21lbnQiLCAic2V0RnJhZ21lbnQiLCAiaGFzaCIsICJnZXRIYXNoIiwgImZyYWdtZW50IiwgIlN0cmluZyIsICJPYmplY3QiLCAiYXNzaWduIiwgInNpbGVudGx5IiwgIndpbmRvdyIsICJyZW1vdmVFdmVudExpc3RlbmVyIiwgImV2ZW50VHlwZSIsICJoYXNoQ2hhbmdlTGlzdGVuZXIiLCAibG9jYXRpb24iLCAiZGVmZXIiLCAiYWRkRXZlbnRMaXN0ZW5lciIsICJFTVBUWV9TVFJJTkciLCAiaHJlZiIsICJpbmRleCIsICJpbmRleE9mIiwgIkhBU0giLCAic3RhcnQiLCAiZW5kIiwgInN1YnN0cmluZyIsICJoaXN0b3J5IiwgInJlcGxhY2VTdGF0ZSIsICJmcmFnbWVudENoYW5nZUhhbmRsZXIiLCAiYWRkRnJhZ21lbnRDaGFuZ2VFdmVudExpc3RlbmVyIiwgInJlbW92ZUZyYWdtZW50Q2hhbmdlRXZlbnRMaXN0ZW5lciIsICJkZWZpbmVQcm9wZXJ0eSIsICJnbG9iYWxUaGlzIiwgIkZSQUdNRU5UIiwgImdldCIsICJzZXQiLCAiSEFTSENIQU5HRV9FVkVOVF9UWVBFIiwgImZyYWdtZW50Q2hhbmdlSGFuZGxlcnMiLCAiZXZlbnQiLCAiZWxlbWVudCIsICJjYWxsRnJhZ21lbnRDaGFuZ2VIYW5kbGVycyIsICJmb3JFYWNoIiwgInB1c2giLCAiZGVsZXRlQ291bnQiLCAic3BsaWNlIiwgImZ1bmMiLCAic2V0VGltZW91dCIsICJnZXRGcmFnbWVudCIsICJvZmZGcmFnbWVudENoYW5nZSIsICJvbkZyYWdtZW50Q2hhbmdlIiwgInJlc2V0RnJhZ21lbnQiLCAic2V0RnJhZ21lbnQiLCAicmVzZXRGcmFnbWVudCIsICJvbkZyYWdtZW50Q2hhbmdlIiwgImZyYWdtZW50IiwgImZyYWdtZW50Q2hhbmdlSGFuZGxlciIsICJjb25zb2xlIiwgImxvZyIsICJ3aW5kb3ciLCAiYWRkRXZlbnRMaXN0ZW5lciIsICJzaWxlbnRseSJdCn0K
