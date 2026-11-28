import { render } from '@testing-library/react';

import ReactMonorepoAppSharedUi from './shared-ui';

describe('ReactMonorepoAppSharedUi', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ReactMonorepoAppSharedUi />);
    expect(baseElement).toBeTruthy();
  });
});
