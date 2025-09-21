import { connect } from 'react-redux';
import { MenuItems } from '../components/MenuItems';
import { fromPairs } from 'lodash';

const mapStateProps = (state) => {
  return {
    items: state.items
  }
}

export const MenuItemsContainer = connect(mapStateProps)(MenuItems);