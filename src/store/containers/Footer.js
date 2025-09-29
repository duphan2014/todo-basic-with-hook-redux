import { connect } from 'react-redux';
import { saveTheme } from '../../store/actions/changeThemeAction';
import Footer from '../../components/layout/Footer';

// container không hiểu thị giao diện, 
// chỉ dùng để lấy dữ liệu từ Redux và truyền vào component qua props, 
// hoặc gửi action lên Redux


const mapDispatchToProps = dispatch => ({
    mapDispatchToProps: mapDispatchToProps,
    dispatch,
    saveColorTheme: color => dispatch(saveTheme(color)),
});

//lấy dữ liệu từ redux và truyền vào component qua props
function mapStateToProps(state){
    return {
        themeColor: state.color
    };
};

//return a React Component that wrapped the provided component aka Footer
export default connect(
    mapStateToProps,
    mapDispatchToProps
)(Footer);