import os
import sys
import face_recognition


def get_first_encoding(image_path):
    if not os.path.exists(image_path):
        raise FileNotFoundError(f"Image not found: {image_path}")
    image = face_recognition.load_image_file(image_path)
    encodings = face_recognition.face_encodings(image)
    if not encodings:
        return None
    return encodings[0]


def main():
    known_path = os.path.join("face_data", "adil.jpg")
    try:
        known_encoding = get_first_encoding(known_path)
        if known_encoding is None:
            print(f"No faces found in known image: {known_path}")
            sys.exit(1)
    except Exception as e:
        print(f"Error loading known image: {e}")
        sys.exit(1)

    unknown_path = "test.jpg"
    try:
        unknown_encoding = get_first_encoding(unknown_path)
        if unknown_encoding is None:
            print(f"No faces found in unknown image: {unknown_path}")
            sys.exit(1)
    except Exception as e:
        print(f"Error loading unknown image: {e}")
        sys.exit(1)

    results = face_recognition.compare_faces([known_encoding], unknown_encoding)
    print(results)


if __name__ == "__main__":
    main()
    