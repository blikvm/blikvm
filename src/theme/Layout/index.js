import React from 'react';
import OriginalLayout from '@theme-original/Layout';
import {useLocation} from '@docusaurus/router';
import {PageMetadata} from '@docusaurus/theme-common';
import ShareBar, {shouldShowShare} from '@site/src/components/ShareBar';

export default function Layout(props) {
  const {pathname, search} = useLocation();
  return (
    <OriginalLayout {...props}>
      {props.image ? <PageMetadata image={props.image} /> : null}
      {props.children}
      {shouldShowShare(pathname, search) ? <ShareBar /> : null}
    </OriginalLayout>
  );
}
