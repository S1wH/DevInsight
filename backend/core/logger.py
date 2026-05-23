"""
Модуль для настройки логирования в проекте.
Предоставляет единый интерфейс для получения логгеров с правильной конфигурацией.
"""
import os
import sys
import logging
import colorama
from typing import Optional
from logging.handlers import RotatingFileHandler


colorama.init(autoreset=True)


class LoggerSetup:
    """ Класс для настройки логирования в приложении.
    Позволяет единообразно настроить логирование для всех модулей,
    с поддержкой цветного вывода в консоль и ротации файлов.
    """  
    _initialized = False
    _log_levels = {
        'debug': logging.DEBUG,
        'info': logging.INFO,
        'warning': logging.WARNING,
        'error': logging.ERROR,
        'critical': logging.CRITICAL
    }
    
    def __init__(self) -> None:
        raise RuntimeError('LoggerSetup is a static class. Use setup() method.')
    
    @classmethod
    def setup(cls, level: str, log_to_file: bool, log_file: str, max_bytes: int, 
              backup_count: int, format_string: Optional[str] = None
    ) -> None:
        """ Настройка корневого логгера приложения.
        :param level: Уровень логирования ('debug', 'info', 'warning', 'error', 'critical')
        :param log_to_file: Включить запись в файл
        :param log_file: Путь к файлу лога
        :param max_bytes: Максимальный размер файла лога до ротации
        :param backup_count: Количество сохраняемых старых файлов
        :param format_string: Строка формата лога (если None, используется стандартный)
        """
        os.makedirs('logs', exist_ok=True)
        
        if cls._initialized:
            return
        
        # Определяем уровень логирования
        log_level = cls._log_levels.get(level.lower(), logging.INFO)
        
        # Создаем корневой логгер
        root_logger = logging.getLogger()
        root_logger.setLevel(log_level)
        
        # Убираем существующие обработчики
        root_logger.handlers.clear()
        
        # Формат лога
        if format_string is None:
            format_string = '%(levelname)s: %(message)s - %(asctime)s'
        
        formatter = logging.Formatter(format_string)

        # Форматтер для консоли (раскрашивает всю строку в цвет уровня)
        console_formatter = ColorFormatter(format_string)
        
        # Консольный обработчик
        console_handler = cls._create_console_handler(log_level, console_formatter)
        root_logger.addHandler(console_handler)
        
        # Файловый обработчик
        if log_to_file:
            file_handler = cls._create_file_handler(
                log_file, max_bytes, backup_count, log_level, formatter
            )
            root_logger.addHandler(file_handler)
        
        cls._initialized = True
    
    @classmethod
    def _create_console_handler(cls, level: int, formatter: logging.Formatter) -> logging.Handler:
        """ Создать обработчик для вывода в консоль с цветами.
        :param level: Уровень логирования
        :param formatter: Форматтер логов
        :return: Настроенный обработчик
        """
        console_handler = logging.StreamHandler(sys.stdout)
        console_handler.setLevel(level)
        console_handler.setFormatter(formatter)
        
        # Добавляем цвета для разных уровней
        console_handler.addFilter(ColorFilter())
        
        return console_handler
    
    @classmethod
    def _create_file_handler(cls, log_file: str, max_bytes: int, backup_count: int,
        level: int, formatter: logging.Formatter
    ) -> logging.Handler:
        """ Создать обработчик для записи в файл с ротацией.
        :param log_file: Путь к файлу лога
        :param max_bytes: Максимальный размер файла
        :param backup_count: Количество бэкапов
        :param level: Уровень логирования
        :param formatter: Форматтер логов
        :return: Настроенный обработчик
        """
        # Создаем директорию для логов, если её нет
        log_dir = os.path.dirname(log_file)
        if log_dir:
            os.makedirs(log_dir, exist_ok=True)
        
        file_handler = RotatingFileHandler(
            log_file,
            maxBytes=max_bytes,
            backupCount=backup_count,
            encoding='utf-8'
        )
        file_handler.setLevel(level)
        file_handler.setFormatter(formatter)
        
        return file_handler
    
    @classmethod
    def get_logger(cls, name: str) -> logging.Logger:
        """ Получить логгер для конкретного модуля.
        :param name: Имя логгера
        :return: Настроенный логгер
        """
        if not cls._initialized:
            cls.setup(
                level=str(logging.INFO),
                log_to_file=True,
                log_file=os.path.join('logs', 'totem.log'),
                max_bytes=10_485_760,
                backup_count=5
            )
        
        return logging.getLogger(name)


class ColorFilter(logging.Filter):
    """ Фильтр для добавления цветов в консольный вывод.
    Работает только если вывод идёт в терминал.
    """ 
    COLORS = {
        'DEBUG': '\033[36m',      # Голубой
        'INFO': '\033[32m',       # Зеленый
        'WARNING': '\033[33m',    # Желтый
        'ERROR': '\033[31m',      # Красный
        'CRITICAL': '\033[35m',   # Пурпурный
        'RESET': '\033[0m'        # Сброс
    }
    
    def filter(self, record: logging.LogRecord) -> bool:
        """Добавляет цветной уровень для консольного вывода и пропускает запись.
        :param record: Запись в логгере
        :return: True — запись проходит фильтр
        """
        # Подготовка для возможной вставки уровня в форматтере
        if hasattr(record, 'levelname'):
            color = self.COLORS.get(record.levelname, self.COLORS['RESET'])
            record.levelname_colored = f"{color}{record.levelname}{self.COLORS['RESET']}"
        else:
            record.levelname_colored = getattr(record, 'levelname', '')

        return True


class ColorFormatter(logging.Formatter):
    """Форматтер, который оборачивает всю строку в цвет уровня."""

    def format(self, record: logging.LogRecord) -> str:
        formatted = super().format(record)
        color = ColorFilter.COLORS.get(record.levelname, ColorFilter.COLORS['RESET'])
        return f"{color}{formatted}{ColorFilter.COLORS['RESET']}"


def get_logger(name: str) -> logging.Logger:
    """ Функция-флиас для логгера.
    :return: Настроенный логгер
    """
    return LoggerSetup.get_logger(name)
