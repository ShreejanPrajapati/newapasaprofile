"use client";

import React from "react";
import type { StringInputProps } from "sanity";
import { Badge, Flex, Stack, Text } from "@sanity/ui";
import {
  COLLABORATION_DESCRIPTION_MAX_LENGTH,
  validateCollaborationDescription,
} from "@/lib/collaborations";

export function CollaborationDescriptionInput(props: StringInputProps) {
  const value = typeof props.value === "string" ? props.value : "";
  const { valid, length, message } = validateCollaborationDescription(value);
  const isOverLimit = length > COLLABORATION_DESCRIPTION_MAX_LENGTH;
  const isNearLimit =
    length >= COLLABORATION_DESCRIPTION_MAX_LENGTH - 50 && !isOverLimit;

  const badgeTone = isOverLimit
    ? "critical"
    : isNearLimit
      ? "caution"
      : length > 0
        ? "positive"
        : "default";

  return (
    <Stack space={2}>
      {props.renderDefault(props)}

      <Flex align="center" justify="space-between" gap={3} wrap="wrap">
        <Text size={1} muted>
          {isOverLimit && message ? (
            <span style={{ color: "var(--card-badge-critical-fg-color, #b91c1c)", fontWeight: 500 }}>
              {message}
            </span>
          ) : !valid && length === 0 ? (
            `Maximum ${COLLABORATION_DESCRIPTION_MAX_LENGTH} characters.`
          ) : (
            `Keep descriptions concise (max ${COLLABORATION_DESCRIPTION_MAX_LENGTH} characters).`
          )}
        </Text>

        <Badge tone={badgeTone} fontSize={1} padding={2}>
          {length}/{COLLABORATION_DESCRIPTION_MAX_LENGTH}
        </Badge>
      </Flex>
    </Stack>
  );
}
