import { Component } from 'react';

class ClinicClock extends Component {
  constructor(props) {
    super(props);

    this.state = {
      currentTime: new Date()
    };
  }

  componentDidMount() {
    console.log('ClinicClock monté');

    this.timerId = setInterval(() => {
      this.setState({
        currentTime: new Date()
      });
    }, 1000);
  }

  componentDidUpdate(prevProps) {
    if (prevProps.isNightShift !== this.props.isNightShift) {
      document.title = this.props.isNightShift
        ? 'TMedicare — Garde de Nuit'
        : 'TMedicare — Mode Jour';
    }
  }

  componentWillUnmount() {
    clearInterval(this.timerId);
    console.log('ClinicClock démonté');
  }

  render() {
    return (
      <div className="tm-clock-widget">
        <span className="tm-live-dot"></span>

        <div className="tm-clock-info">
          <strong>
            {this.state.currentTime.toLocaleTimeString()}
          </strong>

          <small>
            {this.state.currentTime.toLocaleDateString()}
          </small>

          <span
            className={
              this.props.isNightShift
                ? 'tm-night-mode'
                : 'tm-day-mode'
            }
          >
            {this.props.isNightShift
              ? 'Garde de Nuit'
              : 'Mode Jour'}
          </span>
        </div>
      </div>
    );
  }
}

export default ClinicClock;