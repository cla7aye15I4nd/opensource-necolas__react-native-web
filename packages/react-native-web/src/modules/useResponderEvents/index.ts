/**
 * Copyright (c) Nicolas Gallagher
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

/**
 * Hook for integrating the Responder System into React
 *
 *   function SomeComponent({ onStartShouldSetResponder }) {
 *     const ref = useRef(null);
 *     useResponderEvents(ref, { onStartShouldSetResponder });
 *     return <div ref={ref} />
 *   }
 */

import { useDebugValue, useEffect, useRef } from 'react';

import type { Nullable } from '../../types';
import type { ResponderConfig } from './ResponderSystem';
import * as ResponderSystem from './ResponderSystem';
import type { ResponderNode } from './utils';

const emptyObject: ResponderConfig = {};
let idCounter = 0;

export default function useResponderEvents(
  hostRef: { readonly current: Nullable<ResponderNode> },
  config: ResponderConfig = emptyObject
) {
  const idRef = useRef<number | null>(null);

  const {
    onMoveShouldSetResponder,
    onMoveShouldSetResponderCapture,
    onScrollShouldSetResponder,
    onScrollShouldSetResponderCapture,
    onSelectionChangeShouldSetResponder,
    onSelectionChangeShouldSetResponderCapture,
    onStartShouldSetResponder,
    onStartShouldSetResponderCapture
  } = config;

  const requiresResponderSystem =
    onMoveShouldSetResponder != null ||
    onMoveShouldSetResponderCapture != null ||
    onScrollShouldSetResponder != null ||
    onScrollShouldSetResponderCapture != null ||
    onSelectionChangeShouldSetResponder != null ||
    onSelectionChangeShouldSetResponderCapture != null ||
    onStartShouldSetResponder != null ||
    onStartShouldSetResponderCapture != null;

  const responderConfig = requiresResponderSystem ? config : null;

  // Track pointer starts even if a move handler is added mid-gesture.
  useEffect(() => {
    ResponderSystem.attachListeners();
    return () => {
      if (idRef.current != null) {
        ResponderSystem.removeNode(idRef.current);
        idRef.current = null;
      }
    };
  }, []);

  // Keep the registration alive across callback changes during a gesture.
  useEffect(() => {
    if (responderConfig != null) {
      idRef.current ??= idCounter++;
      ResponderSystem.addNode(idRef.current, hostRef.current, responderConfig);
    } else if (idRef.current != null) {
      ResponderSystem.removeNode(idRef.current);
      idRef.current = null;
    }
  }, [responderConfig, hostRef]);

  useDebugValue({
    isResponder: hostRef.current === ResponderSystem.getResponderNode()
  });
}
