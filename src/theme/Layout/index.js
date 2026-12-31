import React from 'react';
import OriginalLayout from '@theme-original/Layout';
import {useLocation} from '@docusaurus/router';
import ShareBar, {shouldShowShare} from '@site/src/components/ShareBar';

export default function Layout(props) {
  const {pathname, search} = useLocation();
  return (
    <OriginalLayout {...props}>
      {props.children}
      {shouldShowShare(pathname, search) ? <ShareBar /> : null}
    </OriginalLayout>
  );
}
