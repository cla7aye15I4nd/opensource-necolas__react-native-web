/**
 * Copyright (c) Nicolas Gallagher.
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

'use client';

import AnimatedImplementation from './AnimatedImplementation';
import AnimatedMock from './AnimatedMock';
import FlatList from './components/AnimatedFlatList';
import Image from './components/AnimatedImage';
import ScrollView from './components/AnimatedScrollView';
import SectionList from './components/AnimatedSectionList';
import Text from './components/AnimatedText';
import View from './components/AnimatedView';

// TODO(0.23): export a namespace (`export * as default`), so that bundlers can
// remove the unused members (lists, Image, ScrollView...). Breaking: read-only.
const Animated =
  process.env.NODE_ENV === 'test' ? AnimatedMock : AnimatedImplementation;

export default {
  FlatList,
  Image,
  ScrollView,
  SectionList,
  Text,
  View,
  ...Animated
};
