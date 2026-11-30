import React from 'react';
import { Composition } from 'remotion';
import { loadFonts } from './kit';
import * as Demo from './videos/Demo';

loadFonts();

// Each video file exports `Video` and `config` (size, frame rate, length). The key is the id to render.
const videos = { Demo };

export const Root: React.FC = () => (
  <>
    {Object.entries(videos).map(([id, v]) => (
      <Composition key={id} id={id} component={v.Video} {...v.config} />
    ))}
  </>
);
