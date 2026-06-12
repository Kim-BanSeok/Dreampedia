import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { useTheme } from "@/hooks/useTheme";
import { dreams } from "@/data/dreams";
import { todayDateString } from "@/lib/dreamDiary";
import { searchDreams } from "@/lib/searchDreams";
import { ThemeColors } from "@/constants/theme";
import { DreamDiaryEntry } from "@/types/diary";
import { Dream } from "@/types/dream";

interface DiaryFormProps {
  initial?: DreamDiaryEntry;
  closeOnSave?: boolean;
  onSave: (input: {
    dreamDate: string;
    title: string;
    content: string;
    linkedDreamSlug?: string;
  }) => Promise<void>;
  onDelete?: () => Promise<void>;
}

export function DiaryForm({ initial, closeOnSave = true, onSave, onDelete }: DiaryFormProps) {
  const router = useRouter();
  const { colors, borderRadius, spacing, shadow } = useTheme();
  const styles = useMemo(
    () => createStyles(colors, borderRadius, spacing, shadow),
    [colors, borderRadius, spacing, shadow]
  );

  const [dreamDate, setDreamDate] = useState(initial?.dreamDate ?? todayDateString());
  const [title, setTitle] = useState(initial?.title ?? "");
  const [content, setContent] = useState(initial?.content ?? "");
  const [linkedDreamSlug, setLinkedDreamSlug] = useState(initial?.linkedDreamSlug);
  const [linkQuery, setLinkQuery] = useState("");
  const [saving, setSaving] = useState(false);

  const linkResults = useMemo(() => {
    const q = linkQuery.trim();
    if (q.length < 2) return [];
    return searchDreams(q, dreams).slice(0, 5);
  }, [linkQuery]);

  const linkedDream = linkedDreamSlug
    ? dreams.find((dream) => dream.slug === linkedDreamSlug)
    : undefined;

  const handleSave = async () => {
    const trimmed = content.trim();
    if (!trimmed) {
      Alert.alert("내용을 입력해 주세요", "꾼 꿈 내용을 적어 주세요.");
      return;
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dreamDate.trim())) {
      Alert.alert("날짜 형식 확인", "날짜는 YYYY-MM-DD 형식으로 입력해 주세요.");
      return;
    }

    setSaving(true);
    try {
      await onSave({
        dreamDate: dreamDate.trim(),
        title,
        content: trimmed,
        linkedDreamSlug,
      });
      if (closeOnSave) {
        router.back();
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = () => {
    if (!onDelete) return;
    Alert.alert("일기 삭제", "이 꿈 일기를 삭제할까요?", [
      { text: "취소", style: "cancel" },
      {
        text: "삭제",
        style: "destructive",
        onPress: async () => {
          await onDelete();
          router.back();
        },
      },
    ]);
  };

  const selectDream = (dream: Dream) => {
    setLinkedDreamSlug(dream.slug);
    setLinkQuery("");
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.label}>꾼 날짜</Text>
        <TextInput
          style={styles.input}
          value={dreamDate}
          onChangeText={setDreamDate}
          placeholder="YYYY-MM-DD"
          placeholderTextColor={colors.textTertiary}
          keyboardType="numbers-and-punctuation"
        />

        <Text style={styles.label}>제목 (선택)</Text>
        <TextInput
          style={styles.input}
          value={title}
          onChangeText={setTitle}
          placeholder="예: 돼지가 나오는 꿈"
          placeholderTextColor={colors.textTertiary}
          maxLength={80}
        />

        <Text style={styles.label}>꿈 내용</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          value={content}
          onChangeText={setContent}
          placeholder="어떤 꿈을 꾸셨나요? 자유롭게 적어 보세요."
          placeholderTextColor={colors.textTertiary}
          multiline
          textAlignVertical="top"
          maxLength={2000}
        />

        <Text style={styles.label}>해몽 연결 (선택)</Text>
        {linkedDream ? (
          <View style={styles.linkedRow}>
            <Text style={styles.linkedText} numberOfLines={1}>
              📖 {linkedDream.title}
            </Text>
            <Pressable
              onPress={() => setLinkedDreamSlug(undefined)}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel="해몽 연결 해제"
            >
              <Text style={styles.unlink}>×</Text>
            </Pressable>
          </View>
        ) : (
          <>
            <TextInput
              style={styles.input}
              value={linkQuery}
              onChangeText={setLinkQuery}
              placeholder="키워드로 해몽 검색"
              placeholderTextColor={colors.textTertiary}
            />
            {linkResults.map((dream) => (
              <Pressable
                key={dream.id}
                style={({ pressed }) => [styles.resultRow, pressed && styles.resultPressed]}
                onPress={() => selectDream(dream)}
                accessibilityRole="button"
                accessibilityLabel={`${dream.title} 연결`}
              >
                <Text style={styles.resultTitle} numberOfLines={1}>
                  {dream.title}
                </Text>
                <Text style={styles.resultSummary} numberOfLines={1}>
                  {dream.summary}
                </Text>
              </Pressable>
            ))}
          </>
        )}

        <Pressable
          style={[styles.saveBtn, saving && styles.saveBtnDisabled]}
          onPress={handleSave}
          disabled={saving}
          accessibilityRole="button"
          accessibilityLabel="저장"
        >
          <Text style={styles.saveBtnText}>{saving ? "저장 중…" : "저장"}</Text>
        </Pressable>

        {onDelete ? (
          <Pressable
            style={styles.deleteBtn}
            onPress={handleDelete}
            accessibilityRole="button"
            accessibilityLabel="삭제"
          >
            <Text style={styles.deleteBtnText}>삭제</Text>
          </Pressable>
        ) : null}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function createStyles(
  colors: ThemeColors,
  borderRadius: { md: number; lg: number },
  spacing: { lg: number; md: number; sm: number; xs: number },
  shadow: { card?: object }
) {
  return StyleSheet.create({
    flex: {
      flex: 1,
    },
    content: {
      padding: spacing.lg,
      paddingBottom: spacing.lg * 2,
    },
    label: {
      color: colors.text,
      fontSize: 14,
      fontWeight: "700",
      marginBottom: spacing.xs,
      marginTop: spacing.md,
    },
    input: {
      backgroundColor: colors.card,
      borderColor: colors.border,
      borderRadius: borderRadius.md,
      borderWidth: 1,
      color: colors.text,
      fontSize: 15,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm + 4,
      ...shadow.card,
    },
    textArea: {
      minHeight: 160,
      paddingTop: spacing.sm + 4,
    },
    linkedRow: {
      alignItems: "center",
      backgroundColor: colors.primaryMuted,
      borderRadius: borderRadius.md,
      flexDirection: "row",
      justifyContent: "space-between",
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm + 2,
    },
    linkedText: {
      color: colors.primaryDark,
      flex: 1,
      fontSize: 14,
      fontWeight: "600",
    },
    unlink: {
      color: colors.textTertiary,
      fontSize: 22,
      paddingLeft: spacing.sm,
    },
    resultRow: {
      backgroundColor: colors.card,
      borderColor: colors.borderLight,
      borderRadius: borderRadius.md,
      borderWidth: 1,
      marginTop: spacing.xs,
      padding: spacing.sm + 4,
    },
    resultPressed: {
      backgroundColor: colors.primaryMuted,
    },
    resultTitle: {
      color: colors.text,
      fontSize: 14,
      fontWeight: "700",
      marginBottom: 2,
    },
    resultSummary: {
      color: colors.textSecondary,
      fontSize: 12,
    },
    saveBtn: {
      alignItems: "center",
      backgroundColor: colors.primary,
      borderRadius: borderRadius.md,
      marginTop: spacing.lg,
      paddingVertical: spacing.sm + 6,
    },
    saveBtnDisabled: {
      opacity: 0.6,
    },
    saveBtnText: {
      color: colors.white,
      fontSize: 16,
      fontWeight: "700",
    },
    deleteBtn: {
      alignItems: "center",
      marginTop: spacing.md,
      paddingVertical: spacing.sm,
    },
    deleteBtnText: {
      color: colors.bad,
      fontSize: 14,
      fontWeight: "600",
    },
  });
}
