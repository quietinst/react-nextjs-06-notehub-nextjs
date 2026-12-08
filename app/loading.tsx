import styles from './loading.module.css';

const Loading = () => {
  return (
    <div className={styles.loaderWrapper}>
      <div className={styles.loader}></div>
      <p>Loading, please wait...</p>
    </div>
  );
};

export default Loading;
