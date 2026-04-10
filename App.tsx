import { StatusBar } from 'expo-status-bar';
import { useMemo, useState } from 'react';
import {
  Alert,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

type Temperament = 'Сангвінік' | 'Меланхолік' | 'Холерик' | 'Флегматик';

type AnswerOption = {
  text: string;
  temperament: Temperament;
};

type Question = {
  title: string;
  options: AnswerOption[];
};

const QUESTIONS: Question[] = [
  {
    title: 'Як ви поводитеся у новій компанії?',
    options: [
      { text: 'Швидко знаходжу спільну мову з усіма', temperament: 'Сангвінік' },
      { text: 'Трохи хвилююся і тримаюся осторонь', temperament: 'Меланхолік' },
      { text: 'Одразу беру ініціативу у свої руки', temperament: 'Холерик' },
      { text: 'Спокійно спостерігаю і поступово вливаюся', temperament: 'Флегматик' },
    ],
  },
  {
    title: 'Що найбільше описує вашу реакцію на проблеми?',
    options: [
      { text: 'Швидко перемикаюся і шукаю новий вихід', temperament: 'Сангвінік' },
      { text: 'Довго переживаю і близько беру до серця', temperament: 'Меланхолік' },
      { text: 'Можу різко відреагувати і діяти імпульсивно', temperament: 'Холерик' },
      { text: 'Зберігаю спокій і розбираюся без поспіху', temperament: 'Флегматик' },
    ],
  },
  {
    title: 'Який ваш звичайний темп роботи?',
    options: [
      { text: 'Активний, люблю швидко включатися в нове', temperament: 'Сангвінік' },
      { text: 'Працюю уважно, але часто сумніваюся', temperament: 'Меланхолік' },
      { text: 'Дію швидко, наполегливо і напружено', temperament: 'Холерик' },
      { text: 'Роблю все рівно, стабільно і послідовно', temperament: 'Флегматик' },
    ],
  },
  {
    title: 'Як ви зазвичай реагуєте на критику?',
    options: [
      { text: 'Сприймаю легко і швидко відходжу', temperament: 'Сангвінік' },
      { text: 'Довго думаю про це і засмучуюся', temperament: 'Меланхолік' },
      { text: 'Можу емоційно сперечатися у відповідь', temperament: 'Холерик' },
      { text: 'Спокійно вислуховую і роблю висновки', temperament: 'Флегматик' },
    ],
  },
  {
    title: 'Що вам ближче у спілкуванні з людьми?',
    options: [
      { text: 'Легкість, жвавість і багато емоцій', temperament: 'Сангвінік' },
      { text: 'Глибина, чутливість і обережність', temperament: 'Меланхолік' },
      { text: 'Прямолінійність, енергія і напір', temperament: 'Холерик' },
      { text: 'Стриманість, терпіння і врівноваженість', temperament: 'Флегматик' },
    ],
  },
  {
    title: 'Як ви приймаєте рішення?',
    options: [
      { text: 'Швидко і без зайвих сумнівів', temperament: 'Сангвінік' },
      { text: 'Довго зважую всі ризики', temperament: 'Меланхолік' },
      { text: 'Рішуче і напористо', temperament: 'Холерик' },
      { text: 'Повільно, але дуже обдумано', temperament: 'Флегматик' },
    ],
  },
  {
    title: 'Як ви відпочиваєте найчастіше?',
    options: [
      { text: 'Активно, у компанії або в русі', temperament: 'Сангвінік' },
      { text: 'Наодинці, у спокійній атмосфері', temperament: 'Меланхолік' },
      { text: 'Так, щоб було яскраво та насичено', temperament: 'Холерик' },
      { text: 'Розмірено, без шуму і поспіху', temperament: 'Флегматик' },
    ],
  },
  {
    title: 'Як ви поводитеся в конфлікті?',
    options: [
      { text: 'Стараюся швидко все владнати', temperament: 'Сангвінік' },
      { text: 'Переживаю і довго пам’ятаю образу', temperament: 'Меланхолік' },
      { text: 'Можу різко вибухнути емоціями', temperament: 'Холерик' },
      { text: 'Частіше зберігаю холодний розум', temperament: 'Флегматик' },
    ],
  },
];

const EMPTY_SCORES: Record<Temperament, number> = {
  Сангвінік: 0,
  Меланхолік: 0,
  Холерик: 0,
  Флегматик: 0,
};

const temperamentDescriptions: Record<Temperament, string> = {
  Сангвінік: 'товариський, життєрадісний, швидко адаптується до нових умов.',
  Меланхолік: 'чутливий, уважний до деталей, глибоко переживає події.',
  Холерик: 'енергійний, рішучий, емоційний та схильний до швидких дій.',
  Флегматик: 'спокійний, врівноважений, послідовний і терплячий.',
};

export default function App() {
  const [isStarted, setIsStarted] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [scores, setScores] = useState<Record<Temperament, number>>(EMPTY_SCORES);
  const [result, setResult] = useState<Temperament | null>(null);

  const progressLabel = useMemo(() => {
    if (!isStarted) {
      return 'Натисніть "Старт", щоб пройти тест.';
    }

    if (isFinished && result) {
      return `Ваш результат: ${result}`;
    }

    return `Поточне питання: ${currentIndex + 1} з ${QUESTIONS.length}`;
  }, [currentIndex, isFinished, isStarted, result]);

  const restartQuiz = () => {
    setIsStarted(false);
    setIsFinished(false);
    setCurrentIndex(0);
    setScores(EMPTY_SCORES);
    setResult(null);
  };

  const getResult = (nextScores: Record<Temperament, number>): Temperament => {
    const sorted = (Object.entries(nextScores) as [Temperament, number][])
      .sort((first, second) => second[1] - first[1]);

    return sorted[0][0];
  };

  const askQuestion = (questionIndex: number, currentScores: Record<Temperament, number>) => {
    const question = QUESTIONS[questionIndex];

    Alert.alert(
      `Питання ${questionIndex + 1}`,
      question.title,
      question.options.map((option) => ({
        text: option.text,
        onPress: () => {
          const updatedScores = {
            ...currentScores,
            [option.temperament]: currentScores[option.temperament] + 1,
          };

          setScores(updatedScores);

          const nextIndex = questionIndex + 1;

          if (nextIndex < QUESTIONS.length) {
            setCurrentIndex(nextIndex);
            askQuestion(nextIndex, updatedScores);
            return;
          }

          const finalResult = getResult(updatedScores);
          setResult(finalResult);
          setIsFinished(true);

          Alert.alert(
            'Тест завершено',
            `Ваш тип темпераменту: ${finalResult}.\n\n${finalResult} зазвичай ${temperamentDescriptions[finalResult]}`,
            [{ text: 'OK' }],
          );
        },
      })),
      { cancelable: false },
    );
  };

  const startQuiz = () => {
    const resetScores = { ...EMPTY_SCORES };
    setIsStarted(true);
    setIsFinished(false);
    setCurrentIndex(0);
    setScores(resetScores);
    setResult(null);
    askQuestion(0, resetScores);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.title}>Тест на темперамент</Text>
          <Text style={styles.subtitle}>
            Визначення типу особистості: сангвінік, меланхолік, холерик або флегматик.
          </Text>

          <View style={styles.infoBox}>
            <Text style={styles.infoText}>{progressLabel}</Text>
          </View>

          {result && (
            <View style={styles.resultBox}>
              <Text style={styles.resultTitle}>Результат</Text>
              <Text style={styles.resultValue}>{result}</Text>
              <Text style={styles.resultDescription}>{temperamentDescriptions[result]}</Text>
            </View>
          )}

          <Pressable style={styles.primaryButton} onPress={startQuiz}>
            <Text style={styles.primaryButtonText}>
              {isFinished || !isStarted ? 'Старт' : 'Пройти ще раз'}
            </Text>
          </Pressable>

          <Pressable style={styles.secondaryButton} onPress={restartQuiz}>
            <Text style={styles.secondaryButtonText}>Скинути результат</Text>
          </Pressable>

          <Text style={styles.note}>
            Питання показуються по черзі через Alert, як і вимагалося в завданні.
          </Text>
        </View>

        <View style={styles.scoreBoard}>
          <Text style={styles.scoreTitle}>Поточні бали</Text>
          <Text style={styles.scoreItem}>Сангвінік: {scores['Сангвінік']}</Text>
          <Text style={styles.scoreItem}>Меланхолік: {scores['Меланхолік']}</Text>
          <Text style={styles.scoreItem}>Холерик: {scores['Холерик']}</Text>
          <Text style={styles.scoreItem}>Флегматик: {scores['Флегматик']}</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f4efe6',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingVertical: 24,
  },
  card: {
    backgroundColor: '#fffdf9',
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: '#dccfbf',
    shadowColor: '#5a4a3a',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 6,
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    color: '#2d2620',
    textAlign: 'center',
  },
  subtitle: {
    marginTop: 12,
    fontSize: 16,
    lineHeight: 24,
    color: '#5f5549',
    textAlign: 'center',
  },
  infoBox: {
    marginTop: 24,
    padding: 16,
    borderRadius: 18,
    backgroundColor: '#efe4d2',
  },
  infoText: {
    fontSize: 16,
    lineHeight: 23,
    color: '#3f362d',
    textAlign: 'center',
    fontWeight: '600',
  },
  resultBox: {
    marginTop: 18,
    padding: 18,
    borderRadius: 18,
    backgroundColor: '#dff3e7',
  },
  resultTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#24513b',
    textAlign: 'center',
  },
  resultValue: {
    marginTop: 8,
    fontSize: 28,
    fontWeight: '800',
    color: '#163727',
    textAlign: 'center',
  },
  resultDescription: {
    marginTop: 8,
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
    color: '#2c5a43',
  },
  primaryButton: {
    marginTop: 22,
    backgroundColor: '#b85c38',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#fffaf4',
    fontSize: 18,
    fontWeight: '800',
  },
  secondaryButton: {
    marginTop: 12,
    borderRadius: 16,
    paddingVertical: 15,
    alignItems: 'center',
    backgroundColor: '#2f4858',
  },
  secondaryButtonText: {
    color: '#f5f1ea',
    fontSize: 16,
    fontWeight: '700',
  },
  note: {
    marginTop: 16,
    textAlign: 'center',
    fontSize: 14,
    lineHeight: 20,
    color: '#736759',
  },
  scoreBoard: {
    marginTop: 20,
    padding: 18,
    borderRadius: 20,
    backgroundColor: '#fffdf9',
    borderWidth: 1,
    borderColor: '#dccfbf',
  },
  scoreTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#2d2620',
    marginBottom: 10,
  },
  scoreItem: {
    fontSize: 15,
    lineHeight: 24,
    color: '#52483e',
  },
});
