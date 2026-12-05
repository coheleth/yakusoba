import Button from "@/components/Button/Button";
import styles from "./Dashboard.module.scss";

interface DashboardProps {
  onClose?: Function;
}

function Dashboard({ onClose }: DashboardProps) {
  const handleClose = () => {
    onClose?.();
  };

  return (
    <div className={styles.dashboard}>
      <div className={styles.topBar}>
        dashboard
        <div className={styles.closeButton}>
          <Button primary onClick={handleClose}>
            Back to Game
          </Button>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
