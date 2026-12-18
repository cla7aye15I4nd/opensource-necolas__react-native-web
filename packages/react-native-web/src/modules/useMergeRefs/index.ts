/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { type Ref, useMemo } from 'react';

import type { Nullable } from '../../types';
import mergeRefs from '../mergeRefs';

export default function useMergeRefs<T = HTMLElement>(
  ...refs: ReadonlyArray<Nullable<Ref<T>>>
): Ref<T> {
  return useMemo(() => {
    let singleRef: Ref<T> = null;

    for (const ref of refs) {
      if (ref != null) {
        if (singleRef != null) {
          return mergeRefs(...refs);
        }

        singleRef = ref;
      }
    }

    return singleRef;
    // oxlint-disable-next-line react/exhaustive-deps, react/use-memo
  }, refs);
}
