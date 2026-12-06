import React from 'react';
import { hydrateRoot } from 'react-dom/client';
import LocalizedPackages from '../../src/components/serviceComponent/LocalizedPackages';

const props = JSON.parse(document.getElementById('pricing-props')!.textContent!);
hydrateRoot(document.getElementById('root')!, <LocalizedPackages {...props} />);
