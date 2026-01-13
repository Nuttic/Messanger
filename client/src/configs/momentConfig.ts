
import moment from 'moment-timezone';
// import 'moment/locale/ru';

// Настройка moment один раз при загрузке приложения
moment.locale('ru');
moment.tz.setDefault('Europe/Moscow');

export default moment;