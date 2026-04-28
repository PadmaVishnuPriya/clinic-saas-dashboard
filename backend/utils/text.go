package utils

import (
	"strconv"
	"strings"
	"unicode"
)

func GenerateSlug(value string) string {
	value = strings.ToLower(strings.TrimSpace(value))

	var builder strings.Builder
	lastDash := false

	for _, char := range value {
		switch {
		case unicode.IsLetter(char) || unicode.IsDigit(char):
			builder.WriteRune(char)
			lastDash = false
		case !lastDash:
			builder.WriteRune('-')
			lastDash = true
		}
	}

	slug := strings.Trim(builder.String(), "-")
	if slug == "" {
		return "clinic"
	}

	return slug
}

func Itoa(value int) string {
	return strconv.Itoa(value)
}

func TitleCase(value string) string {
	value = strings.TrimSpace(strings.ToLower(value))
	if value == "" {
		return ""
	}

	return strings.ToUpper(value[:1]) + value[1:]
}
