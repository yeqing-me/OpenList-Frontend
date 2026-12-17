import {
  Button,
  HStack,
  Heading,
  Icon,
  Image,
  Text,
  VStack,
} from "@hope-ui/solid"
import { useCopyLink, useT } from "~/hooks"
import { getMainColor, objStore } from "~/store"
import { formatDate, getFileSize } from "~/utils"
import { getIconByObj } from "~/utils/icon"

const File = () => {
  const t = useT()
  const { copyCurrentRawLink } = useCopyLink()
  return (
    <VStack class="fileinfo" py="$6" spacing="$6" w="$full">
      <Image
        boxSize="$20"
        fallback={
          <Icon
            color={getMainColor()}
            boxSize="$20"
            as={getIconByObj(objStore.obj)}
          />
        }
        src={objStore.obj.thumb}
      />
      <VStack spacing="$2">
        <Heading
          size="lg"
          css={{
            wordBreak: "break-all",
          }}
        >
          {objStore.obj.name}
        </Heading>
        <Text color="$neutral10" size="sm">
          {[
            getFileSize(objStore.obj.size),
            formatDate(objStore.obj.modified),
            t(`drivers.drivers.${objStore.provider}`),
          ].join("  ·  ")}
        </Text>
      </VStack>
      <HStack spacing="$2">
        <Button onClick={() => copyCurrentRawLink(true)}>
          {t("home.toolbar.copy_link")}
        </Button>
        <Button as="a" href={objStore.raw_url} target="_blank">
          {t("home.toolbar.download")}
        </Button>
      </HStack>
    </VStack>
  )
}

export default File
