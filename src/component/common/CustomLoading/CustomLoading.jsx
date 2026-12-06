
import "./CustomLoading.scss";

const CustomLoading = () => {
  return (
    <>
      <div className="main_loading_section"></div>
      <div className="loading_image" role="status" aria-label="Loading">
        <span className="wbt_loader_halo" aria-hidden="true" />
        <img src="/Images/wbt-loader-shield.png" alt="" />
      </div>
    </>
  );
};

export default CustomLoading;
