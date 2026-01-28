import {
  MenuButtonAddTable,
  MenuButtonBold,
  MenuButtonBulletedList,
  MenuButtonEditLink,
  MenuButtonHorizontalRule,
  MenuButtonImageUpload,
  MenuButtonItalic,
  MenuButtonOrderedList,
  MenuButtonRemoveFormatting,
  MenuButtonStrikethrough,
  MenuButtonTextColor,
  MenuButtonUnderline,
  MenuControlsContainer,
  MenuDivider,
  MenuSelectFontFamily,
  MenuSelectFontSize,
  MenuSelectHeading,
  MenuSelectTextAlign,
} from "mui-tiptap";
import api from "../utils/api";
import { useSnackbar } from "../context/Snackbar";
import type { AxiosError } from "axios";

export default function EditorMenuControls() {
  const { showSnackbar } = useSnackbar();

  return (
    <MenuControlsContainer>
      <MenuSelectFontFamily
        options={[
          { label: "Comic Sans", value: "Comic Sans MS, Comic Sans" },
          { label: "Cursive", value: "cursive" },
          { label: "Monospace", value: "monospace" },
          { label: "Serif", value: "serif" },
        ]}
      />

      <MenuDivider />
      <MenuSelectHeading />

      <MenuDivider />
      <MenuSelectFontSize />

      <MenuDivider />
      <MenuButtonBold />
      <MenuButtonItalic />
      <MenuButtonUnderline />
      <MenuButtonStrikethrough />

      <MenuDivider />
      <MenuButtonTextColor
        defaultTextColor="black"
        swatchColors={[
          { value: "#000000", label: "Black" },
          { value: "#ffffff", label: "White" },
          { value: "#888888", label: "Grey" },
          { value: "#ff0000", label: "Red" },
          { value: "#ff9900", label: "Orange" },
          { value: "#ffff00", label: "Yellow" },
          { value: "#00d000", label: "Green" },
          { value: "#0000ff", label: "Blue" },
        ]}
      />

      <MenuDivider />
      <MenuButtonEditLink />

      <MenuDivider />
      <MenuSelectTextAlign />

      <MenuDivider />
      <MenuButtonOrderedList />
      <MenuButtonBulletedList />

      <MenuDivider />
      <MenuButtonImageUpload
        onUploadFiles={async (files) => {
          try {
            const results = await Promise.all(
              files.map(async (file) => {
                const formData = new FormData();
                formData.append("image", file);

                const res = await api.post("/upload/editor-image", formData, {
                  headers: { "Content-Type": "multipart/form-data" },
                });

                return {
                  src: res.data.url,
                  alt: file.name,
                };
              }),
            );

            return results;
          } catch (error) {
            const err = error as AxiosError<{ message: string }>;
            showSnackbar(err.response?.data.message || err.message, "error");
            return [];
          }
        }}
      />

      <MenuDivider />
      <MenuButtonHorizontalRule />
      <MenuButtonAddTable />

      <MenuDivider />
      <MenuButtonRemoveFormatting />
    </MenuControlsContainer>
  );
}
